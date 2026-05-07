import NextAuth from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import prisma from '@/lib/prisma';

/* ── Default role given to new Google sign-ins (Owner or Tenant resolved at callback) ── */
const DEFAULT_GOOGLE_ROLE = 'Tenant';

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId:     process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],

  callbacks: {
    /* ── Find or create user in DB when Google auth succeeds ── */
    async signIn({ user, account }) {
      if (account?.provider !== 'google') return true;
      try {
        const existing = await prisma.users.findUnique({
          where:   { email: user.email },
          include: { roles: true },
        });

        if (existing) {
          user.dbId      = existing.id;
          user.dbRole    = existing.roles?.name ?? DEFAULT_GOOGLE_ROLE;
          user.dbFirstName = existing.first_name;
          user.dbLastName  = existing.last_name;
          user.is_active = existing.is_active;
          user.isNewUser = false;
          if (!existing.is_active) return false;
          return true;
        }

        /* New user — create with default Tenant role; portal-specific role is
           applied afterwards in /auth/google-callback based on the portal param */
        const role = await prisma.roles.findFirst({
          where: { name: DEFAULT_GOOGLE_ROLE },
        });

        const nameParts = (user.name || '').split(' ');
        const created = await prisma.users.create({
          data: {
            email:         user.email,
            first_name:    nameParts[0] || '',
            last_name:     nameParts.slice(1).join(' ') || '',
            password_hash: '',
            role_id:       role?.id ?? null,
            is_active:     true,
          },
        });

        user.dbId        = created.id;
        user.dbRole      = DEFAULT_GOOGLE_ROLE;
        user.dbFirstName = created.first_name;
        user.dbLastName  = created.last_name;
        user.is_active   = true;
        user.isNewUser   = true;
        return true;
      } catch (err) {
        console.error('[google-signin]', err);
        return false;
      }
    },

    /* ── Persist DB fields in JWT ── */
    async jwt({ token, user }) {
      if (user) {
        token.dbId      = user.dbId;
        token.dbRole    = user.dbRole;
        token.isNewUser = user.isNewUser ?? false;
        /* Use DB names — fall back to Google display name only if DB names missing */
        token.firstName = user.dbFirstName || user.name?.split(' ')[0] || '';
        token.lastName  = user.dbLastName  || user.name?.split(' ').slice(1).join(' ') || '';
      }
      return token;
    },

    async session({ session, token }) {
      session.user.dbId      = token.dbId;
      session.user.dbRole    = token.dbRole;
      session.user.isNewUser = token.isNewUser;
      session.user.firstName = token.firstName;
      session.user.lastName  = token.lastName;
      return session;
    },
  },

  pages: {
    signIn:  '/auth/login',
    error:   '/auth/login',
  },

  secret: process.env.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };

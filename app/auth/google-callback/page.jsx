'use client';

import { useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { setSession, ROLE_REDIRECTS } from '@/lib/session';
import { Suspense } from 'react';

function GoogleCallbackContent() {
  const { data: session, status } = useSession();
  const router       = useRouter();
  const searchParams = useSearchParams();
  const portal       = searchParams.get('portal') || 'tenant';
  const redirectTo   = searchParams.get('redirect') || null;

  useEffect(() => {
    if (status === 'loading') return;

    if (status === 'unauthenticated') {
      router.replace('/auth/login');
      return;
    }

    if (session?.user) {
      async function finish() {
        const u = session.user;
        let role = u.dbRole ?? 'Tenant';

        const PORTAL_ROLE = { owner: 'Owner', tenant: 'Tenant' };
        const isUserPortal = portal === 'user';

        const STAFF_ROLES = ['Admin', 'Owner', 'Tenant'];

        if (isUserPortal && !u.isNewUser && STAFF_ROLES.includes(role)) {
          /* Block staff-portal accounts from the public sign-in page */
          const portalKey = role === 'Owner' ? 'owner' : role === 'Tenant' ? 'tenant' : 'admin';
          const msg = encodeURIComponent(
            `You already have a ${role} account. Please sign in at the ${role} portal.`
          );
          router.replace(`/auth/login?portal=${portalKey}&error=${msg}`);
          return;
        }

        if (isUserPortal && u.isNewUser) {
          /* New user from public /signin — must have User role, not Tenant (matching user-register rule) */
          try {
            const res = await fetch('/api/auth/update-google-role', {
              method:  'POST',
              headers: { 'Content-Type': 'application/json' },
              body:    JSON.stringify({ email: u.email, portal: 'user' }),
            });
            if (res.ok) {
              const updated = await res.json();
              role = updated.role ?? role;
            }
          } catch { /* keep existing role on failure */ }
        }

        if (!isUserPortal) {
          const expectedRole = PORTAL_ROLE[portal] ?? 'Tenant';

          if (u.isNewUser) {
            /* Brand-new user — assign role matching the portal */
            if (role !== expectedRole) {
              try {
                const res = await fetch('/api/auth/update-google-role', {
                  method:  'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body:    JSON.stringify({ email: u.email, portal }),
                });
                if (res.ok) {
                  const updated = await res.json();
                  role = updated.role ?? role;
                }
              } catch { /* keep default on failure */ }
            }
          } else {
            /* Existing staff-portal user — block wrong portal */
            if (role !== expectedRole) {
              const msg = encodeURIComponent(
                `This account is registered as ${role}. Please use the ${role} portal to sign in.`
              );
              router.replace(`/auth/login?portal=${portal}&error=${msg}`);
              return;
            }
          }
        }

        setSession({
          id:           u.dbId,
          email:        u.email,
          first_name:   u.firstName || '',
          last_name:    u.lastName  || '',
          role,
          is_active:    true,
          phone_number: null,
          avatar:       u.image ?? null,
        });

        /* For the public user portal, honour the redirect param; otherwise use role-based redirect */
        router.replace(isUserPortal ? (redirectTo ?? '/properties') : (ROLE_REDIRECTS[role] ?? '/'));
      }
      finish();
    }
  }, [session, status, router, portal]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-gray-50 dark:bg-gray-950">
      <div className="h-10 w-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
      <p className="text-gray-500 dark:text-gray-400 text-sm">Completing sign-in…</p>
    </div>
  );
}

export default function GoogleCallbackPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="h-8 w-8 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
      </div>
    }>
      <GoogleCallbackContent />
    </Suspense>
  );
}

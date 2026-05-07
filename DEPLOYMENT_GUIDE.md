# Netlify Deployment Guide for REMS

## Prerequisites
- Netlify account (free tier is sufficient)
- Production MySQL database (e.g., PlanetScale, AWS RDS, DigitalOcean)
- Google OAuth credentials (for Google login)
- SMTP credentials (for email functionality)

## Step 1: Set Up Production Database

### Option A: PlanetScale (Recommended for Netlify)
1. Go to [PlanetScale](https://planetscale.com/) and sign up
2. Create a new database
3. Get the connection string from the database dashboard
4. Format: `mysql://USER:PASSWORD@HOST/DATABASE`

### Option B: Other MySQL Providers
- AWS RDS
- DigitalOcean Managed Database
- Azure Database for MySQL
- Any MySQL-compatible database

## Step 2: Configure Environment Variables in Netlify

1. Log in to your Netlify dashboard
2. Go to your site settings → Environment variables
3. Add the following environment variables:

```
DATABASE_URL=mysql://username:password@host:port/database_name
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@example.com
SMTP_PASS=your-app-password
SMTP_FROM=EstateFlow <your-email@example.com>
ADMIN_SECRET=generate-a-random-secret-here
NEXTAUTH_SECRET=generate-a-random-secret-here
NEXTAUTH_URL=https://your-site-name.netlify.app
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

### How to Generate Secrets
- For NEXTAUTH_SECRET: Run `openssl rand -base64 32` in your terminal
- For ADMIN_SECRET: Use a strong random string

## Step 3: Deploy to Netlify

### Method A: Connect GitHub Repository (Recommended)

1. Push your code to GitHub
2. In Netlify, click "Add new site" → "Import an existing project"
3. Select your GitHub repository
4. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
5. Click "Deploy site"

### Method B: Drag and Drop

1. Run `npm run build` locally
2. Zip the `.next` folder
3. In Netlify, click "Add new site" → "Deploy manually"
4. Drag and drop the zip file

### Method C: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize the site
netlify init

# Deploy
netlify deploy --prod
```

## Step 4: Run Database Migrations

After deployment, you need to set up your database schema:

1. SSH into your production database or use your provider's web interface
2. Run the SQL commands from `database_creation.sql`

Or if using Prisma:

```bash
# Set the production DATABASE_URL
npx prisma db push
```

## Step 5: Update Google OAuth Callback URL

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Navigate to your OAuth 2.0 credentials
3. Update the Authorized redirect URIs to include:
   - `https://your-site-name.netlify.app/api/auth/callback/google`

## Step 6: Test the Deployment

1. Visit your Netlify site URL
2. Test user registration and login
3. Test property listing creation
4. Test payment workflows
5. Check all API endpoints

## Important Notes

### Database Connection
- Netlify functions are serverless, so database connections should be short-lived
- Consider using connection pooling for high-traffic scenarios
- PlanetScale provides excellent serverless compatibility

### Environment Variables
- Never commit `.env` or `.env.local` files
- Use `.env.example` as a template for team members
- Rotate secrets periodically

### Performance
- The build output is optimized for static generation
- Dynamic routes are server-rendered on demand
- Consider enabling Netlify's Edge Functions for better performance

### Troubleshooting

#### Build Fails
- Check that all dependencies are in package.json
- Ensure Node.js version is compatible (specified in netlify.toml)

#### Database Connection Errors
- Verify DATABASE_URL is correct
- Check if your database allows connections from Netlify's IP ranges
- Ensure SSL is enabled for the connection

#### Authentication Issues
- Verify NEXTAUTH_SECRET is set
- Check NEXTAUTH_URL matches your Netlify domain
- Ensure Google OAuth redirect URIs are correct

## File Structure for Deployment

Ensure these files are in your repository:
- `netlify.toml` (created)
- `package.json`
- `next.config.js` (if exists)
- `.env.example` (created)
- `database_creation.sql` (for schema setup)

## Continuous Deployment

With GitHub connected to Netlify:
- Every push to main branch triggers automatic deployment
- Pull requests create preview deployments
- Build logs are available in Netlify dashboard

## Support

For issues:
- Netlify documentation: https://docs.netlify.com/
- Next.js deployment: https://nextjs.org/docs/deployment
- PlanetScale docs: https://docs.planetscale.com/

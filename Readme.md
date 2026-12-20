# Zicky Media Website

A premium Next.js marketing website and CMS foundation for Zicky Media.

## Technology

- Next.js App Router and TypeScript
- Tailwind CSS-compatible global design system
- Lucide icons
- Zod contact validation
- Prisma and PostgreSQL schema
- XML sitemap and robots configuration
- Responsive public and admin layouts

## Run locally

```powershell
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:3000`.

## Database

Set `DATABASE_URL` in `.env`, then generate the Prisma client and apply the existing schema:

```powershell
npx prisma generate
npx prisma migrate dev --name init
```

The schema is in `prisma/schema.prisma`. It includes the user/session and contact enquiry tables used by admin sign-in and enquiry management.

Copy `.env.example` to `.env`, set `DATABASE_URL`, `ADMIN_EMAIL`, and a unique `ADMIN_PASSWORD` of at least 12 characters, then create the initial super-admin account after the database migration:

```powershell
Copy-Item .env.example .env
# Edit .env and set ADMIN_EMAIL and ADMIN_PASSWORD before continuing.
    npm run admin:create
```

The command creates a new account and will not overwrite an existing user.

## Main routes

- `/` - Home
- `/about` - About
- `/why-choose-us` - Why choose us
- `/blog` - Blog
- `/contact` - Contact
- `/admin/login` - Admin sign-in
- `/admin` - Protected dashboard with enquiry summary
- `/admin/content` - Protected editors for public page content, SEO, navigation, footer, and articles
- `/admin/leads` - Protected enquiry search, status updates, and deletion

## Managing website content

Sign in at `/admin/login`, open **Content** or **Blog**, edit the page/article fields, then save and publish. The Home editor controls the featured blog section; Blog controls the article list and article pages. Changes are stored in the existing `WebsiteSettings` table and appear on the public site immediately. Editors can update copy, links, SEO metadata, navigation/footer items, and blog articles. Image fields accept a URL; file uploads are not configured.

## Production

Set `NEXT_PUBLIC_SITE_URL` and `DATABASE_URL` in the Vercel Project Settings environment variables for each target environment. After saving the values, redeploy the project. Apply database changes with `npx prisma migrate deploy` before accepting submissions. Do not commit `.env`, `.env.local`, or any credentials.

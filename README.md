# TechByHit Web Platform

Production Next.js (App Router), React, TypeScript, and Tailwind CSS platform for [TechByHit](https://techbyhit.com) — an Indian web development and digital marketing agency.

## Stack

- **Framework:** Next.js App Router (React Server Components by default)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS + CSS design tokens (`src/styles/tokens.css`)
- **Validation & API:** Zod + Next.js Node.js Route Handlers (`/api/contact`)
- **Email Delivery:** Nodemailer (SMTP)
- **Quality & Testing:** ESLint, Prettier, TypeScript (`tsc --noEmit`), Playwright E2E

## Getting Started

1. Copy `.env.example` to `.env.local` and configure your SMTP, GA4, and Search Console variables:

```bash
cp .env.example .env.local
```

2. Install dependencies:

```bash
npm install
```

3. Run development server:

```bash
npm run dev
```

4. Run verification checks:

```bash
npm run typecheck
npm run lint
npm run build
npm run test:e2e
```

## Security & SEO Notes

- Legacy admin routes (`/admin`, `/admin-login.html`, `/admin-dashboard.html`) return `410 Gone` via `src/middleware.ts`.
- Legacy `.html` public routes permanently redirect (`301`) to their clean Next.js App Router equivalents in `next.config.mjs`.
- Security headers (CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy) are configured in `next.config.mjs`.

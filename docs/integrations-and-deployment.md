# TechByHit 2.0: Architecture, Integrations, SEO & Deployment Guide

## 1. Environment Variables & Integrations

Copy `.env.example` to `.env.local` (or configure in your hosting control panel). Never commit `.env` or secret tokens to Git.

| Variable | Purpose | Required for Production |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical hostname (`https://techbyhit.com`) | Yes |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Google Analytics 4 (`G-XXXXXXXXXX`) with anonymized IP | Recommended |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Google Search Console HTML meta verification token | Recommended |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` | Nodemailer SMTP credentials for `/api/contact` | Yes |
| `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` | Sender and recipient (`contact@techbyhit.com`) | Yes |
| `CONTACT_RATE_LIMIT_MAX`, `CONTACT_RATE_LIMIT_WINDOW_MS` | Per-IP rate limit controls (`5` requests / `600000` ms) | Optional |

### Optional Analytics, Ad Tracking & Monitoring Integrations

- **Google Tag Manager & Google Ads Conversion Tracking:** Trigger conversion tags only when `/api/contact` returns HTTP `200 OK` (`contact_form_success` GA4 event in `src/lib/analytics/events.ts`), plus `whatsapp_click` and `phone_click`.
- **Meta Pixel & Conversions API (CAPI):** Configure server-side CAPI events with event deduplication (`event_id`) and explicit user consent before firing marketing cookies.
- **Website & Application Monitoring:** Connect production uptime probes to `https://techbyhit.com/` and `https://techbyhit.com/api/contact` (syntax/health) plus Sentry or OpenTelemetry on server errors. Never expose private client monitoring telemetry publicly.

---

## 2. India Keyword-to-Page Mapping

| Primary Search Intent (India) | Target URL |
| --- | --- |
| Technology & digital growth agency in India | `/` |
| Full service catalogue | `/services` |
| Website development company in India | `/services/website-development` |
| Next.js & React development company India | `/services/nextjs-development` |
| Mobile app development company India | `/services/mobile-app-development` |
| Custom software & SaaS development India | `/services/software-development` |
| Backend & API development India | `/services/backend-api-development` |
| E-commerce website development India | `/services/ecommerce-development` |
| UI/UX & product design company India | `/services/ui-ux-design` |
| SEO services & company India | `/services/search-engine-optimization` |
| Local SEO for Indian businesses | `/services/local-seo` |
| Technical SEO audit India | `/services/technical-seo` |
| Google Ads agency India | `/services/google-ads` |
| Meta Ads (Facebook & Instagram) agency India | `/services/meta-ads` |
| PPC & performance marketing agency India | `/services/ppc-performance-marketing` |
| Website development & marketing cost in India (INR) | `/pricing` & `/estimator` |
| Monitoring & intelligence systems | `/services/monitoring-intelligence` |
| AI solutions & workflow automation India | `/services/ai-solutions` & `/services/business-automation` |

---

## 3. Legacy URL Redirect & De-indexing Map

| Legacy Path | HTTP Status | Destination / Action |
| --- | --- | --- |
| `/index.html` | `301` | `/` |
| `/about.html` | `301` | `/about` |
| `/services.html` | `301` | `/services` |
| `/portfolio.html`, `/portfolio` | `301` | `/work` |
| `/case-studies.html` | `301` | `/case-studies` |
| `/blog.html`, `/blog` | `301` | `/insights` |
| `/contact.html` | `301` | `/contact` |
| `/privacy.html` | `301` | `/privacy-policy` |
| `/terms.html` | `301` | `/terms-of-service` |
| `/sitemap.html` | `301` | `/sitemap.xml` |
| `/admin`, `/admin/*`, `/admin-login.html`, `/admin-dashboard.html` | `410 Gone` | Permanently retired via `src/proxy.ts` with `X-Robots-Tag: noindex, nofollow` |

---

## 4. Deployment & Post-Launch SEO Checklist

1. Provision a Node.js LTS host (Vercel or Node 22/24 VPS behind Nginx/TLS). Do not deploy as static-only HTML if you need `/api/contact` and `src/proxy.ts`.
2. Set `NEXT_PUBLIC_SITE_URL=https://techbyhit.com` and SMTP credentials before running `npm run build`.
3. Enforce a single canonical hostname (`techbyhit.com` with `www` redirecting `301` to apex, or vice versa) at your DNS/edge layer.
4. Submit `https://techbyhit.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
5. Verify `/admin-login.html` and `/admin-dashboard.html` return `410` and request removal of legacy admin URLs in Google Search Console.
6. Test `/contact` end-to-end in production to confirm live SMTP delivery before announcing launch.

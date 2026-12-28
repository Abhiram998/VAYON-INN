# VAYON INN — By Nine9 Hotels

Official web application for **VAYON INN — By Nine9 Hotels**, a boutique 8-room hotel in Vennala, Kochi, Kerala (`682028`), marketed near Palarivattom, Kochi.

- **Official domain (planned cutover):** `https://nine9hotels.com`
- **Current Vercel production:** `https://web-app-dun-one.vercel.app`
- **Status:** Pre-launch (search indexing strictly disabled; online payment/Aiosell integration pending).

## Technology Stack

- **Framework:** Next.js `16.5.3` (App Router, Turbopack, `src/proxy.ts`)
- **UI:** React `19.2.8`, TypeScript `5`, Tailwind CSS `4`
- **Fonts:** Playfair Display & Montserrat via `next/font/google` (self-hosted at build time)
- **Icons:** Zero-dependency inline SVG component (`src/components/ui/Icon.tsx`)
- **Validation:** Zod `4.6.6`
- **Testing:** Node.js `24` built-in `node:test` + `node:assert/strict` (zero extra test dependencies)
- **Hosting:** Vercel (Git integration on `main`)

## Architecture (Five Logical Layers)

1. **Presentation / UI (`src/app/**`, `src/components/**`)** — Server-first pages, interactive client islands (`TopNavBar`, `DiscoverTabs`, `InquiryForm`, `CarouselScrollWrapper`), luxury ivory/champagne/gold design system. Never imports secrets or talks directly to external email providers.
2. **API / Interface (`src/app/api/**`, `src/proxy.ts`)** — Validates input shape, enforces same-origin checks, request size caps, rate limiting, `Cache-Control: no-store`, and hostname-aware `X-Robots-Tag` headers.
3. **Business Logic / Domain (`src/services/**`, `src/lib/booking/**`, `src/lib/validation/**`)** — Room catalog rules, Zod enquiry validation, WhatsApp/email enquiry URL builders.
4. **Data Access / Repositories (`src/repositories/**`, `src/data/**`)** — Single-source typed catalogs (`hotel.ts`, `rooms.ts`, `discover.ts`) behind repository interfaces. No database is required before Aiosell integration.
5. **Infrastructure (`src/infrastructure/config/**`, `src/lib/email/**`, `src/lib/logging/**`, `next.config.ts`)** — Environment validation, provider-independent Resend email adapter, privacy-safe structured security logger, CSP & security headers.

## Folder Structure

```text
├── .github/
│   ├── workflows/ci.yml        # Reproducible CI pipeline (lint, tsc, test, audit, build)
│   └── dependabot.yml          # Weekly npm & GitHub Actions update PRs
├── public/images/
│   ├── brand/                  # Approved Option 1 Nine9 Hotels logos (light & dark PNG)
│   └── discover/               # 26 self-hosted licensed Wikimedia WebP destination photos
├── src/
│   ├── app/                    # App Router pages, sitemap, robots, and /api routes
│   ├── components/             # Layout, UI, Discover, Contact, and SEO components
│   ├── data/                   # Canonical hotel, room, and Discover data modules
│   ├── infrastructure/config/  # Zod-validated server env loader
│   ├── lib/                    # Booking, email adapter, validation, JSON-LD, logging
│   ├── repositories/           # Data access abstraction
│   ├── services/               # Domain services
│   ├── types/                  # Shared TypeScript interfaces
│   └── proxy.ts                # Hostname-aware X-Robots-Tag enforcement
├── tests/
│   ├── register-alias.mjs      # Zero-dep @/* alias hook for Node 24 test runner
│   └── unit/                   # Automated unit & API route handler tests
├── .env.example                # Documented env var names only (no secrets)
└── next.config.ts              # Security headers, CSP, AVIF/WebP image optimization
```

## Local Development

Requires **Node.js 24+** and `npm`.

```bash
npm ci
cp .env.example .env.local   # Optional; safe defaults keep indexing & online email disabled
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

See `.env.example` for the complete list. Key variables:

| Variable | Scope | Purpose |
|---|---|---|
| `ALLOW_INDEXING` | Server | Must equal `"true"` **and** request host must strictly equal `nine9hotels.com` on `VERCEL_ENV=production` to permit indexing. Keep `"false"`/unset until owner launch approval. |
| `NEXT_PUBLIC_BOOKING_MODE` | Public | `"inquiry"` (default) until Aiosell onboarding completes. |
| `INQUIRY_EMAIL_PROVIDER` | Server | `"resend"` (default). |
| `RESEND_API_KEY` | Server | Transactional email API key (never expose via `NEXT_PUBLIC_`). |
| `INQUIRY_FROM_EMAIL` | Server | Verified sender address (e.g., `enquiries@nine9hotels.com`). |
| `INQUIRY_TO_EMAIL` | Server | Destination hotel inbox (`nine9hotels@gmail.com`). |
| `UPSTASH_REDIS_REST_URL` / `TOKEN` | Server | Serverless-safe rate limiting for `POST /api/inquiry`. |
| `TURNSTILE_SECRET_KEY` | Server | Optional Cloudflare Turnstile bot verification secret. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Public | Public site key for Turnstile widget. |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Public | Optional GA4 ID (inactive until authorized). |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Public | Optional Google Search Console verification meta value. |

Online enquiry submission (`POST /api/inquiry`) remains **disabled (`503`)** unless **both** email provider credentials **and** at least one serverless abuse-protection control (Upstash Redis or Turnstile) are configured.

## Scripts & Testing

```bash
npm run lint          # ESLint (0 errors, 0 warnings)
npx tsc --noEmit      # Strict TypeScript check
npm test              # Automated unit & integration tests (node:test)
npm run build         # Production Next.js build (40 static/SSG + dynamic routes)
npm run start         # Serve production build locally
npm audit --omit=dev  # Production dependency vulnerability scan
```

## Deployment & Domain Responsibilities

- **Git → Vercel:** Pushing to `main` triggers an automatic production build and deployment on Vercel.
- **Rollback:** In Vercel Dashboard → *Deployments* → select the previous `READY` deployment → **Promote to Production** (instant atomic rollback).
- **Custom Domain (`nine9hotels.com`):** Managed in GoDaddy DNS. Do not overwrite existing email `MX` or `TXT` records. Copy exact `A`/`CNAME` values shown in Vercel Project Settings → *Domains*.
- **Indexing Safety:** `src/proxy.ts` sets `X-Robots-Tag: noindex, nofollow, noarchive` and `src/app/robots.ts` serves `Disallow: /` whenever `ALLOW_INDEXING !== "true"`, `VERCEL_ENV !== "production"`, `Host` and `X-Forwarded-Host` conflict, or the hostname is not strictly `nine9hotels.com`.

## Security Practices

- Zero secrets in source control, `NEXT_PUBLIC_*`, API responses, or structured logs.
- Strict CSP (`default-src 'self'`, no `'unsafe-eval'` in prod, no unused external font origins), `HSTS`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `poweredByHeader: false`.
- `serializeJsonLd()` escapes `<`, `>`, `&`, `\u2028`, and `\u2029` in all inline JSON-LD scripts.
- Email header injection sanitization (`sanitizeHeaderLine`) strips CR/LF/control chars.
- Same-origin (`Origin` / `Sec-Fetch-Site`) check + `16 KB` body cap + Zod validation + honeypot on `POST /api/inquiry`.
- No custom authentication, passwords, or database exist in the current scope; do not store card details or government ID numbers in enquiry forms.

## Known Limitations & External Dependencies

- **Authentic photography:** Property and room photos are pending client delivery; honest `"Photography Pending"` placeholders are displayed.
- **Aiosell integration:** Live rates, availability, and direct reservations are pending client subscription and onboarding specs.
- **Legal copy:** Cancellation/refund, privacy, and terms & conditions are pending owner approval.
- **Online email delivery:** Disabled until Resend sender verification and Upstash/Turnstile keys are provided.
- **Discover destination photos:** Self-hosted Wikimedia Commons assets carry visible author, licence link, and resize attribution on every page where they appear.

## Maintenance

- **Monthly:** Review Dependabot PRs, run `npm audit`, inspect Vercel Runtime Logs for HTTP `5xx` spikes, and verify HTTPS/SSL status.
- **Quarterly:** Spot-check Discover Kochi destination hours/entry fees and external official URLs.
- **Credential rotation:** Rotate keys in the provider dashboard first, update Vercel Production env vars, redeploy, verify, then revoke old keys.

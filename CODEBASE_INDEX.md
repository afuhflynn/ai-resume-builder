# Codebase Index – ai-resume-builder (Resumi)

> **Last Indexed:** 2026-05-13 00:00 UTC  
> **Commit:** (see git HEAD)  
> **Project Root:** `/home/afuhflynn/Projects/FlynnSphere/ai-resume-builder`  
> **Mode:** full-index  
> **Depth:** inspect for core, catalog for ui/docs, scan for configs, skip for node_modules/.next

---

### 1. Project Identity Card

| Field | Detail | Evidence |
|---|---|---|
| **Project name** | `resumi` (AI Resume Builder SaaS) | `package.json:2`, `README.md:1` |
| **Primary language** | TypeScript (React 19.2, Next.js 16 App Router) | `package.json:99-100`, `tsconfig.json:2-8` |
| **Framework(s)** | Next.js 16.0.3, Tailwind v4, shadcn/ui new-york, Better-Auth 1.3.34, Prisma 7.0.1, Framer Motion, TanStack Query 5.90, Zustand 5.0.8, Vercel AI SDK 5.0 | `package.json:18-116`, `next.config.ts:5-6` |
| **Build system** | Next.js `next build`, pnpm scripts, Prisma generate | `package.json:5-22` |
| **Package manager** | pnpm (lock + workspace) | `pnpm-lock.yaml`, `pnpm-workspace.yaml:1-16` |
| **Repo structure** | Single package (workspace file only for allowBuilds, not monorepo) | `package.json` no workspaces, `pnpm-workspace.yaml:1` |
| **Line count** | 28,512 LOC TS/JS excl node_modules/.next | `bash: find … wc -l` total |
| **File count** | ~250 files excl node_modules/.next/.git/uploads | `bash: find … wc -l` second count |

**Summary:** AI-powered Resume + Cover Letter SaaS with billing, auth, referral monetization, template gallery, versioning, ATS optimization. Project identity confirmed from README product description and package name. (source: `README.md:1-8`)

**Files examined:** `package.json:1-138`, `README.md:1-305`, `next.config.ts:1-24`, `tsconfig.json:1-35`, `pnpm-workspace.yaml:1-16`

**Depth:** inspect

---

### 2. Top-Level Directory Map

```
project-root/
├── .agent/               # AI agent refactor notes (7 md) – catalog
├── .nvii/                # nvii project tracking json – scan
│   └── nvii.json         # projectId, branch
├── app/                  # Next.js App Router – inspect
│   ├── (admin)/          # admin dashboard, coupons, referrals, health
│   ├── (auth)/           # login, signup, verify-email
│   ├── (dashboard)/      # dashboard shell + resumes, cover-letter, billing, settings, referrals, payment verify
│   ├── (marketing)/      # landing duplicate, privacy, terms
│   ├── api/              # 41 route handlers
│   ├── editor/[id]/      # resume builder editor
│   ├── globals.css       # Tailwind globals
│   ├── layout.tsx        # root layout providers
│   ├── page.tsx          # primary landing + session redirect
│   └── favicon.ico
├── components/           # 101 files – catalog/inspect
│   ├── admin/            # CouponManagement.tsx, ReferralManagement.tsx, SystemHealth.tsx
│   ├── billing/          # FlutterwaveButton.tsx
│   ├── dashboard/        # sidebar.tsx, sidebar-footer.tsx, dashboard-header.tsx, CreditDisplay.tsx
│   ├── landing/          # Hero, Trust, Features, HowItWorks, Testimonials, Pricing, FAQ, CTA
│   ├── layout/           # Navbar.tsx, Footer.tsx
│   ├── loading/          # dashboard-resumes-loading.tsx, resumes-loading.tsx
│   ├── mvp-blocks/       # cta, faqs, footer, pricing, testimonials (alternative)
│   ├── provider/         # theme-provider.tsx, quer-provider.tsx (QueryClient)
│   ├── resume/           # ResumeBuilder.tsx(446L), ResumeEditor.tsx, ResumePreview.tsx, AIEnhancer.tsx, ATSOptimizer.tsx, CoverLetterChat.tsx, VersionHistory.tsx, asset-generation-status.tsx + templates/
│   │   └── templates/    # Modern, Professional, Minimalist, Executive, Creative, Glass, Technical, Academic, TemplateSelector.tsx, ColorPicker.tsx (10 files)
│   └── ui/               # 54 shadcn/ui primitives (accordion, alert-dialog, badge, button, card, dialog, etc)
├── config/               # axios.config.ts, nodemailer.config.ts, email.sender.setup.ts – inspect
├── constants/            # resume.ts 16 industries + 8 regional, index.ts API_BASE – inspect
├── hooks/                # use-mobile.ts, index.ts TanStack query hooks – inspect
├── lib/                  # 23 files core – inspect
│   ├── email/            # sender.ts, templates.ts
│   ├── store/            # resume-store.ts Zustand 423L
│   ├── admin.ts, ai.ts, api-client.ts, arcjet.ts, auth.ts, auth-client.ts, credits.ts, file-upload-service.ts, flutterwave.ts, kora-pay.ts, minio.ts, parser.ts, prisma.ts, resume-formatting.ts, resume-pdf-generator.tsx 1338L, resume-service.ts, stripe.ts, thumbnail.ts, thumbnail-generator.ts, utils.ts, versioning.ts
├── prisma/               # schema.prisma 373L, prisma.config.ts, migrations/ – inspect
├── providers/            # BetterAuthProvider.tsx 108L, PostHogProvider.tsx 60L – inspect
├── public/               # vercel.svg, place-holder.png, ResumeGlass PDF ref, uploads/ (gitignored) – scan
├── scripts/              # migrate.sh, seed.ts 206L – catalog
├── types/                # index.d.ts 180L domain types – inspect
├── zod/                  # index.ts 82L resumeSchema + optimizeForATSSchema – inspect
├── nuqs/                 # index.tsx 35L searchParamsSchema – inspect
├── .env, .env.example    # env templates 39 vars – inspect
├── Dockerfile 95L, docker-compose.yml 84L, puppeteer.config.cjs 6L – inspect
├── components.json       # shadcn config new-york – scan
├── eslint.config.mjs, postcss.config.mjs, next.config.ts, tsconfig.json – scan
├── instrumentation-client.ts 11L, proxy.ts 68L – inspect
├── dummy_resume.txt 18L – catalog
└── *.md docs             # API_DOCUMENTATION 155L, IMPLEMENTATION 170L, RESUME_TEMPLATE_SYSTEM 263L, THUMBNAIL_SYSTEM 355L, CONTRIBUTING 105L, tasks.md 542L, LICENSE.md – catalog
```

**Files examined:** directory listings from `Read` of root `app`, `lib`, `components`, `config`, `prisma`, plus glob for `**/*` under app (75 entries).

**Depth:** inspect for `app/`, `lib/`, `prisma/`, `config/`, `constants/`, `hooks/`, `providers/`, `types/`, `zod/`, `nuqs/`; catalog for `components/` and docs; skip for `node_modules/`, `.next/`, `public/uploads/`.

---

### 3. Entry Points

#### 3.1 Build / CLI

- `package.json:6` `dev` → `next dev` – local dev :3000 (source: `package.json:5-8`)
- `package.json:7` `build` → `pnpm db:generate && next build` (source: `package.json:7`)
- `package.json:8` `start` → `next start`
- `package.json:9-22` DB scripts: `db:auth-template` → `npx @better-auth/cli generate`, `db:push`, `db:studio`, `db:migrate`, `db:up/down`, `db:seed` → `tsx scripts/seed.ts`
- `scripts/migrate.sh:1-4` → `prisma generate && migrate deploy` – CI/deployment entry
- `Dockerfile:95` CMD `pnpm start` – production entry, EXPOSE 3000
- `docker-compose.yml:2-39` services `db` postgres:15-alpine 8003:5432 and `minio` 8004:9000 8005:9001

**Depth:** inspect

#### 3.2 Web Pages (Next.js App Router)

- **Root:** `app/layout.tsx:1-35` metadata `Resumi - AI Resume Builder`, providers `AnalyticsProvider(PostHog)`, `NuqsAdapter`, `QueryProvider`, `ThemeProvider`, `Toaster`, imports `globals.css`.
- **Landing primary:** `app/page.tsx` async Server Component, `SessionRedirect` via `auth.api.getSession`, composes `landing/` sections + `layout/Navbar/Footer`.
- **Marketing group duplicate:** `app/(marketing)/page.tsx` – Hero, Trust, Features, HowItWorks, Testimonials, Pricing, FAQ, CTA. No session redirect. Conflict: both `/` routes exist, `app/page.tsx` takes precedence.
- **Legal:** `app/(marketing)/privacy/page.tsx` metadata `Privacy Policy - Resumi`; `terms/page.tsx` Terms of Service. Static pages.
- **Auth group:** `app/(auth)/login/page.tsx` LoginContent client, `signIn.email` from `lib/auth-client.ts:14`, OAuth buttons, callbackUrl via `nuqs`. `signup/page.tsx` name/email/password → push `/login?callbackUrl`. `verify-email/page.tsx` uses `useBetterAuth`.
- **Dashboard layout:** `app/(dashboard)/layout.tsx` SidebarProvider, DashboardSidebar, DashboardHeader, Suspense loader, metadata `Resumi - Dashboard…`.
- **Dashboard sub-routes:**
  - `dashboard/page.tsx` client, `useResumes(page,limit)`, `useSession`, `CreditDisplay`, stats Total Resumes/Credits/Cover Letters, recent grid completeness bar.
  - `resumes/page.tsx` list search pagination via `nuqs/index.tsx:3-9` page/limit, delete AlertDialog, thumbnail fallback `/place-holder.png`, hooks `useResumes`, `useDeleteResume`.
  - `resumes/create/page.tsx` complex entry 4 cards: From Scratch, Use Template, Import, Generate with AI; dialogs title, `TemplateSelector`, `INDUSTRIES`, `REGIONAL_STANDARDS`, file ref, AI `jobTitle`, `experience`; hooks `useCreateResume`, `useImportCreateResume`, `useGenerateResume`.
  - `resumes/import/page.tsx` dedicated import PDF/DOCX/TXT drag-drop → POST `/api/resumes/import` FormData push `/resumes/{id}`.
  - `resumes/ai-generate/page.tsx` inputs `resumeTitle`, `jobTitle`, `experience` → `/api/ai/generate`.
  - `cover-letter/page.tsx` 2-step: info form companyName/jobTitle/jobDescription/tone/resumeId → `CoverLetterChat`.
  - `billing/page.tsx` server, `auth.api.getSession` via headers, Prisma fetch subscription + billingPlan + active plans → `BillingClient.tsx` client lists current, manage via Stripe portal, checkout via `/api/stripe/checkout`, Flutterwave XAF button.
  - `settings/page.tsx` server auth guard fetch subscription → `SettingsClient.tsx` Tabs Profile (name, email disabled, export GDPR) and Billing (embedding BillingClient).
  - `referrals/page.tsx` client POST `/api/referral` nanoid(8) code link `${origin}/signup?ref=CODE` copy clipboard placeholder stats.
  - `payment/verify/page.tsx` Payment verification after Flutterwave redirect reads `transaction_id` status from searchParams POST `/api/payments/flutterwave/verify` success/error UI.
- **Admin:** `app/(admin)/admin/dashboard/page.tsx` server tabs Overview totalUsers totalRevenue paymentHistory completed sum activeSubscriptions AI generations AIUsage, Coupons `CouponManagement`, Referrals `ReferralManagement`, System Health `SystemHealth`, guard `isAdmin` via `lib/admin.ts:11`. `coupons/page.tsx` static placeholder WELCOME20 etc. `referrals/page.tsx` stub empty div. `health/page.tsx` client fetches `/api/health` every 5s uptime memory rss/heapTotal/heapUsed/external PostHog `admin_health_check_viewed`.
- **Editor:** `app/editor/[id]/page.tsx` dynamic `[id]` params Promise Next15 pattern wraps `ResumeBuilder` Suspense loader.

**Files examined:** `app/layout.tsx`, `app/page.tsx`, plus task explorer listing 75 files under app.

**Depth:** inspect

#### 3.3 API Routes – 41 Handlers under `app/api/**/route.ts`

**Auth:**
- `api/auth/[...all]/route.ts` → `toNextJsHandler(auth)` GET, POST (source: listing)
- `api/auth/welcome/route.ts` POST – ensures free subscription (lookup Free/Starter billingPlan), creates 30d, sends `sendWelcomeEmail`.

**User, Templates, Credits, Referral:**
- `api/user/route.ts` GET returns `prisma.user` current session 401 no session.
- `api/templates/route.ts` GET lists active resume templates sanitizes thumbnail replace `/templates/` with placeholder.
- `api/credits/stats/route.ts` GET `getCreditStats(userId)` from `lib/credits.ts:128`.
- `api/referral/route.ts` POST nanoid(8) if no active else existing, creates `referral` creditsAwarded 50 status active referredId null.

**Resumes CRUD:**
- `api/resumes/route.ts` POST creates resume supports `templateId` resolution (find by ID or name contains), uses `designJson.sampleData` prefill, completeness 20 fullName 10 email 15 summary 25 exp 15 edu 10 skills 5 projects, async `generateResumeAssets` PDF+thumbnail `FileUploadService`, rate limited `ajAuth.protect` returns `{id,resumeId,resume}` 201. GET paginated page/limit defaults 1/10 returns `{data,page,limit,total,totalPages}`.
- `api/resumes/import/route.ts` POST multipart validates file types PDF/DOCX/DOC/TXT extracts text `extractTextFromFile` `lib/parser.ts:4`, deducts credits `PARSE_RESUME` 15, parses via `parseResumeFromText` AI `lib/ai.ts:125`, creates resume.
- `api/resumes/[id]/route.ts` GET fetch single with template ownership check, PUT upsert resolves templateId slug to DB ID handles thumbnail regeneration `@/lib/thumbnail`, updates user profile fields fullName/phone/etc from resume. DELETE deletes after ownership.
- `api/resumes/[id]/download/route.ts` GET generates PDF on-the-fly `generateResumePDF` `lib/resume-pdf-generator.tsx:1332` returns attachment filename `{fullName}-{date}.pdf`.
- `api/resumes/[id]/preview/route.ts` GET same PDF inline cache 1h respects `isPublic`.
- `api/resumes/[id]/thumbnail/route.ts` POST placeholder thumbnail uses template thumbnail or placeholder updates `thumbnailUrl`.
- `api/resumes/[id]/regenerate/route.ts` POST regenerates PDF+thumbnail via FileUploadService.

**Versioning:**
- `api/resumes/[id]/versions/route.ts` GET lists versions limit/offset via `getVersions` `lib/versioning.ts:30`.
- `api/resumes/[id]/versions/create/route.ts` POST creates from body data or current.
- `api/resumes/[id]/versions/compare/route.ts` POST body versionId1 versionId2 returns `compareVersions` diff.
- `api/resumes/[id]/versions/[versionId]/route.ts` GET fetch single via `getVersion` ownership, DELETE via `deleteVersion`.
- `api/resumes/[id]/versions/[versionId]/restore/route.ts` POST restores via `restoreVersion` creates new version.

**AI:**
- `api/ai/generate/route.ts` POST requires `GOOGLE_GENERATIVE_AI_API_KEY`, deducts `GENERATE_RESUME` 50, calls `generateResume({jobTitle,experience})` gemini-2.0-flash `lib/ai.ts:6`, creates resume fire-and-forget asset generation thumbnail+PDF, PostHog `ai_resume_generated`, returns `{id,resumeId,resume,creditsRemaining}`.
- `api/ai/improve/route.ts` POST body `{section,tone}` deducts `IMPROVE_SECTION` 10 calls `improveResumeSection` `lib/ai.ts:60` PostHog `ai_resume_section_improved`.
- `api/ai/cover-letter/route.ts` POST body `{jobDescription,resumeData,tone}` deducts `COVER_LETTER` 20 JSON-stringify resumeData calls `generateCoverLetter`.
- `api/ai/cover-letter-chat/route.ts` POST streaming chat body `{messages,resumeData,jobInfo}` deducts credits only first message, builds systemPrompt resume summary experience skills jobInfo, uses `google("gemini-2.0-flash")` + `streamText` ai SDK returns `toTextStreamResponse`.
- `api/ai/stream/route.ts` POST simple streaming `ajAI.protect` rate limit `streamResumeImprovement(section)` TextStream.
- `api/ai/ats-optimize/route.ts` POST body `{resumeText}` deducts `ATS_OPTIMIZATION` 25 calls `optimizeForATS`.

**Payments Stripe:**
- `api/stripe/checkout/route.ts` POST body `{plan,ip}` validates against `BILLING_PLANS` `lib/stripe.ts:8`, calls `createCheckoutSession(userId,plan)` `lib/stripe.ts:55` PostHog events returns `{url}`.
- `api/stripe/portal/route.ts` POST lookup `stripeCustomerId` creates billing portal session returns `{url}`.
- `api/stripe/webhook/route.ts` POST verifies signature handles `checkout.session.completed` (upsert stripeCustomerId, upsert billingPlan, upsert subscription, send receipt `sendPaymentReceipt`, PostHog `subscription_purchased`), `customer.subscription.updated` (status, currentPeriodEnd, cancelAtPeriodEnd), `deleted` canceled, `invoice.payment_failed`.

**Payments Flutterwave (XAF):**
- `api/payments/flutterwave/initialize/route.ts` POST body `{planId}` lookup billingPlan generates tx_ref `resumi-${nanoid(12)}` converts priceCents USD to XAF fixed rate 600 (priceCents/100*600), builds payload customer email/name redirect `/payment/verify` payment_options card,mobilemoney meta userId planId calls `initializePayment` `lib/flutterwave.ts:37` returns `{link}`.
- `api/payments/flutterwave/verify/route.ts` POST body `{transaction_id}` calls `verifyTransaction` `lib/flutterwave.ts:52` if successful activates subscription upsert 1 month periodEnd stripeSubscriptionId `flw_${transaction_id}` sends receipt `sendPaymentReceipt`.
- `api/webhooks/flutterwave/route.ts` POST verifies `verif-hash` header vs `FLW_WEBHOOK_SECRET` logs `charge.completed` returns `{received:true}`.

**Mobile Money Stubs:**
- `api/payments/mobile-money/mtn/route.ts` POST returns `"Simple route"` commented MTN MoMo placeholder (source explorer)
- `api/payments/mobile-money/orange/route.ts` POST same stub Orange Money.

**Admin:**
- `api/admin/coupons/route.ts` GET lists coupons desc, POST creates coupon Zod `createCouponSchema` code min3 max50 uppercased type PERCENTAGE|FIXED|FREE_TRIAL value int maxUses optional expiresAt datetime isActive guard `isAdmin`.
- `api/admin/coupons/[id]/route.ts` PUT updates coupon partial Zod, DELETE deletes P2025 handling.
- `api/admin/referrals/route.ts` GET lists referrals with referrer/referred select name,email, POST creates referral schema referrerId existence check duplicate P2002.
- `api/admin/referrals/[id]/route.ts` PUT update DELETE delete.
- `api/admin/health/route.ts` GET admin-only health raw query `SELECT 1` DB test builds healthStatus map returns `{status: Healthy|Degraded, checks, timestamp}` 200/503.

**Seed/Dev/Health:**
- `api/seed/route.ts` GET calls `seedDatabase` upserts billing plans Free 5 credits, Starter 100 $9.99, Pro unlimited $29.99, Team unlimited $99.99, templates Modern Professional Executive Creative, coupon WELCOME2024 20% disconnects Prisma end.
- `api/seed/templates/route.ts` GET only if NODE_ENV != production upserts detailed templates Modern, Glass, Professional, Creative, Minimalist etc with rich `designJson` layout colors fonts sampleData personalInfo summary experience education skills projects thumbnail placeholder.
- `api/health/route.ts` GET returns `{uptime: process.uptime(), memoryUsage: process.memoryUsage()}`.

**Files examined:** all 41 route files via glob `app/api/**/*.ts` from task explorer.

**Depth:** inspect

#### 3.4 Middleware / Proxy
- `proxy.ts:1-68` publicPaths `/pricing,/terms,/privacy,/api/auth,/api/stripe/webhook,/api/seed/templates,/api/one` bypass; authPaths `/login,/signup,/reset-password`; logic session via `getSessionCookie(request)` `better-auth/cookies`; if no session + not auth + not "/" → redirect `/login?callbackUrl`; if session + "/" → `/dashboard`; if session + auth → `/dashboard`; else next. Matcher `/((?!_next/static|_next/image|favicon.ico|.*\.(?:svg|png|jpg|jpeg|gif|webp)$).*)`. Default export `createMiddleware(aj, proxy)` Arcjet wrapping `lib/arcjet.ts`.

**Depth:** inspect

---

### 4. Configuration Inventory

| Purpose | Files | Format / Key Settings |
|---|---|---|
| **Build** | `next.config.ts:1-24` | TypeScript, reactCompiler true, cacheComponents true, rewrites `/ingest/static/:path*` → `https://us-assets.i.posthog.com/static/:path*`, `/ingest/:path*` → `https://us.i.posthog.com/:path*`, skipTrailingSlashRedirect true PostHog trailing slash |
| | `tsconfig.json:1-35` | target ES2017, lib dom dom.iterable esnext, allowJs, skipLibCheck, strict, noEmit, esModuleInterop, module esnext, moduleResolution bundler, resolveJsonModule, isolatedModules, jsx react-jsx, incremental, plugins next, paths `@/*` → `./*`, includes next-env.d.ts, types/index.d.ts, **/*.ts, **/*.tsx |
| | `puppeteer.config.cjs:1-6` | CommonJS, cacheDirectory `./node_modules/.cache/puppeteer` |
| | `prisma.config.ts` | Prisma 7 defineConfig schema `prisma/schema.prisma` datasource url env `DATABASE_URL` migrations path `prisma/migrations`, dotenv `config()` |
| | `components.json` | shadcn $schema ui.shadcn.com style new-york rsc true tsx true tailwind empty, css `app/globals.css`, baseColor neutral, cssVariables true, iconLibrary lucide, aliases components `@/components`, utils `@/lib/utils`, ui `@/components/ui`, lib `@/lib`, hooks `@/hooks` |
| | `eslint.config.mjs` | defineConfig extends `next/core-web-vitals`, `next/typescript`, ignores .next/** out/** build/** next-env.d.ts |
| | `postcss.config.mjs` | plugin `@tailwindcss/postcss` only – Tailwind v4 |
| | `pnpm-workspace.yaml:1-16` | allowBuilds & onlyBuiltDependencies for @prisma/engines, core-js, esbuild, prisma, puppeteer, sharp, unrs-resolver – native builds |
| **Env** | `.env.example` | Template 39 vars: DATABASE_URL, MINIO_ENDPOINT/PORT/ACCESS_KEY/SECRET_KEY/USE_SSL/BUCKET_NAME/PUBLIC_URL, BETTER_AUTH_SECRET/URL, GOOGLE_CLIENT_ID/SECRET, GITHUB_CLIENT_ID/SECRET, STRIPE_SECRET_KEY/PUBLISHABLE_KEY/WEBHOOK_SECRET/STARTER/PRO/TEAM PRICE_ID, ARCJET_KEY, GOOGLE_GENERATIVE_AI_API_KEY, NODE_ENV, NEXT_PUBLIC_APP_URL, NEXT_PUBLIC_POSTHOG_KEY/HOST, FLW_PUBLIC/SECRET/ENCRYPTION/WEBHOOK, MOMO_*, ORANGE_MONEY_* |
| | `.env` | Dev values: DATABASE_URL postgresql://postgres:postgres@localhost:8003/ai_resume_builder, MINIO localhost:8004 minioadmin, BETTER_AUTH secret `epwrBjmTO8…`, URL localhost:3000, STRIPE dummy placeholders, ARCJET ajkey_…, GOOGLE_GENERATIVE_AI_API_KEY real present, NEXT_PUBLIC_APP_URL localhost:3000, PostHog phc_… host https://us.i.posthog.com |
| **CI/CD** | None | No `.github/workflows/`, Jenkinsfile; future planned per `tasks.md` |
| **Lint/Format** | `eslint.config.mjs`, `postcss.config.mjs`, `.gitignore:1-48` | .gitignore ignores node_modules, .pnp, .yarn, coverage, .next, out, build, .DS_Store, *.pem, npm-debug, .pnpm-debug, .vercel, *.tsbuildinfo, next-env.d.ts, .nvii/, public/uploads, tmp/, .puppeteer_cache – notably `.env*` commented out (not ignored) |
| **Editor** | `.mcp.json:1-11` | mcpServers next-devtools command `npx -y next-devtools-mcp@latest` |
| | `.nvii/nvii.json:1-4` | projectId `cmkdhd6hw000el804j068mi7o` branch `main` – third-party tool? |
| **Deploy** | `Dockerfile:1-95` | Multi-stage builder node:22-alpine apk add chromium nss freetype harfbuzz ca-certificates ttf-freefont udev ttf-liberation, ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD false CACHE_DIR, EXECUTABLE_PATH /usr/bin/chromium-browser, pnpm install frozen, puppeteer browsers install chrome, copy prisma generate, copy source build, runner same base chromium deps, install prod deps, copy puppeteer cache .next public prisma .prisma, ENV NODE_ENV production ENABLE_PUPPETEER true, EXPOSE 3000 CMD `pnpm start` |
| | `docker-compose.yml:1-84` | db postgres:15-alpine container ai-resume-db env POSTGRES_USER/PASSWORD postgres DB ai_resume_builder port 8003:5432 volume postgres_data healthcheck pg_isready, minio minio/minio:latest container ai-resume-minio command server /data --console-address ":9001" root minioadmin ports 8004:9000 8005:9001 volume minio_data healthcheck curl `/minio/health/live`, networks app-network, app service commented out would build Dockerfile depends_on healthy db+minio envs ports 3000 |
| | `instrumentation-client.ts:1-11` | PostHog init api_host `/ingest` ui_host us.posthog.com defaults `2025-05-24` capture_exceptions true capture_performance false debug dev – comment disables web vitals spam turbopack |
| **Security** | `lib/arcjet.ts:1-50` | aj arcjet key ARCJET_KEY rules shield LIVE detectBot allow SEARCH_ENGINE,MONITOR,VERCEL, ajRateLimit tokenBucket refill 10 interval 60 capacity 100 characteristics userId, ajAuth 5/60 cap20, ajAI 2/60 cap10 |
| | `proxy.ts:1-68` | better-auth cookies getSessionCookie + arcjet middleware createMiddleware(aj, proxy) |
| | `providers/PostHogProvider.tsx:1-60` + `lib/prisma.ts` + `app/layout.tsx` | Analytics + DB singleton adapter |

**Files examined:** All config files listed via `Read` root directory and task explorers.

**Depth:** inspect for build/env/deploy/security, scan for editor/lint.

---

### 5. Module Dependency Map

```
Module: app/layout.tsx
  Depends on: app/globals.css, providers/PostHogProvider.tsx, nuqs/index.tsx, components/provider/quer-provider.tsx, components/provider/theme-provider.tsx, components/ui/sonner.tsx
  Used by: (root of all routes)
  Depth: inspect – source app/layout.tsx

Module: app/page.tsx + app/(marketing)/page.tsx
  Depends on: lib/auth.ts auth.api.getSession, components/landing/*, components/layout/Navbar/Footer
  Used by: "/" route
  Depth: inspect

Module: app/(auth)/*
  Depends on: lib/auth-client.ts signIn/email, providers/BetterAuthProvider.tsx useBetterAuth, nuqs callbackUrl
  Used by: /login, /signup, /verify-email
  Depth: inspect – app/(auth)/login/page.tsx, signup/page.tsx

Module: app/(dashboard)/layout.tsx
  Depends on: components/dashboard/sidebar.tsx, dashboard-header.tsx, ui/sidebar.tsx SidebarProvider
  Used by: all dashboard children
  Depth: inspect

Module: app/(dashboard)/resumes/*
  Depends on: hooks/index.ts useResumes, useCreateResume, useImportCreateResume, useGenerateResume, lib/store/resume-store.ts, components/resume/TemplateSelector.tsx, constants/resume.ts INDUSTRIES/REGIONAL_STANDARDS, nuqs page/limit
  Used by: /resumes, /resumes/create, import, ai-generate
  Depth: inspect

Module: app/editor/[id]/page.tsx
  Depends on: components/resume/ResumeBuilder.tsx
  Used by: /editor/[id]
  Depth: inspect

Module: components/resume/ResumeBuilder.tsx 446L
  Depends on: lib/store/resume-store.ts useResumeStore, hooks/index.ts useResume, useUpdateResume, providers/quer-provider.tsx QueryClient, sonner toast, react-to-print, components/resume/ResumeEditor.tsx, ResumePreview.tsx, AIEnhancer.tsx, ATSOptimizer.tsx, VersionHistory.tsx, next/navigation router
  Used by: editor page
  Depth: inspect

Module: components/resume/ResumeEditor.tsx
  Depends on: lib/store/resume-store.ts, ui/accordion.tsx, @dnd-kit/core/sortable
  Used by: ResumeBuilder
  Depth: inspect

Module: components/resume/ResumePreview.tsx
  Depends on: lib/store/resume-store.ts resumeData, components/resume/templates/* 8 templates, React.memo optimization
  Used by: ResumeBuilder
  Depth: inspect

Module: components/resume/templates/* (8 templates + selector)
  Depends on: types/index.d.ts ResumeData, TemplateId, SampleData, lib/store themeColor, ui/scroll-area.tsx, API /api/templates via hooks useTemplates
  Used by: ResumePreview, ResumeBuilder, lib/resume-pdf-generator.tsx (matching styles), lib/thumbnail.ts
  Depth: inspect – ModernTemplate.tsx, GlassTemplate.tsx etc.

Module: lib/auth.ts 51L
  Depends on: lib/prisma.ts prisma, better-auth prismaAdapter postgresql, emailAndPassword enabled, socialProviders google github, session expires 7d updateAge 1d cookieCache 30m, trustedOrigins BETTER_AUTH_URL, plugins stripe stripeClient webhookSecret createCustomerOnSignUp, apiVersion 2025-11-17.clover
  Used by: app/api/auth/[...all], app/page.tsx, proxy.ts via session cookie helper, providers
  Depth: inspect

Module: lib/auth-client.ts 14L
  Depends on: better-auth/react createAuthClient baseURL NEXT_PUBLIC_APP_URL plugins stripeClient subscription true, re-exports signIn signUp useSession signOut
  Used by: app/(auth)/*, components/dashboard/*, hooks? Potential duplicate with providers/BetterAuthProvider.tsx
  Depth: inspect

Module: providers/BetterAuthProvider.tsx 108L
  Depends on: better-auth/react createAuthClient baseURL localhost:3000 fallback, fetch /api/auth/session on mount, Context User type id email name emailVerified image createdAt updatedAt, methods signIn email/password via authClient.signIn.email, signUp, signOut clears user, signInWithOAuth provider via social
  Used by: (possible wrapper around app? but not used in layout? Instead layout uses PostHog only – this provider is defined but not in root layout? Check app/layout.tsx providers list – it does not include BetterAuthProvider, so this file may be legacy)
  Depth: inspect

Module: lib/prisma.ts 23L
  Depends on: @prisma/client PrismaClient adapter PrismaPg pg Pool connectionString DATABASE_URL, dotenv config, log query dev
  Used by: ALL server code – lib/auth.ts, lib/credits.ts, lib/versioning.ts, lib/admin.ts, lib/thumbnail.ts, lib/resume-service.ts, app/api/*, app/(dashboard)/billing/page.tsx, etc.
  Depth: inspect

Module: lib/store/resume-store.ts 423L
  Depends on: @prisma/client Resume, zustand create, nanoid? actually crypto.randomUUID, fetch /api/resumes, completeness calc 20/10/15/25/15/10/5, mapping personalInfo→ flat DB fields, sonner toast, history.replaceState new→edit, asset regeneration POST /api/resumes/[id]/regenerate, download blob
  Used by: ResumeBuilder, ResumeEditor, ResumePreview, templates, hooks? 
  Depth: inspect – exported defaultResumeData ResumeData empty, interface ResumeState, useResumeStore, actions updatePersonalInfo, updateSummary, add/update/remove Experience/Education/Skill/Project, updateTemplate, updateThemeColor, setResumeData, saveResume async, loadResume async, regenerateAssets, downloadPDF
  Completeness calc source: lib/store/resume-store.ts:242

Module: lib/credits.ts 186L
  Depends on: lib/prisma.ts, dynamic import lib/email/sender.ts sendLowCreditsAlert, AI_CREDIT_COSTS GENERATE 50 IMPROVE 10 COVER_LETTER 20 PARSE 15 ATS 25 FREE_TIER 5, getUserCredits userId – if no subscription aggregate AIUsage sum remaining FREE_TIER-used, if aiCredits==-1 unlimited else calc periodStart currentPeriodEnd-1 month aggregate, deductCredits checks available unlimited create AIUsage else insufficient, newBalance available-cost if <10 threshold sendLowCreditsAlert, getCreditUsageHistory, getCreditStats total used remaining unlimited
  Used by: app/api/ai/*, app/api/credits/stats, app/api/resumes/import, billing
  Depth: inspect

Module: lib/ai.ts 162L
  Depends on: zod/index.ts resumeSchema optimizeForATSSchema, @ai-sdk/google google gemini-2.0-flash, ai generateObject generateText streamText, nanoid ensure IDs
  Functions: generateResume jobTitle experience → generateObject schema resumeSchema prompt placeholders postproc IDs nanoid, improveResumeSection tone professional generateText, generateCoverLetter jobDescription resume tone generateText, optimizeForATS resumeText generateObject optimizeForATSSchema, streamResumeImprovement streamText, parseResumeFromText generateObject schema ensure IDs
  Used by: app/api/ai/*, app/api/resumes/import
  Depth: inspect

Module: lib/resume-pdf-generator.tsx 1338L
  Depends on: @react-pdf/renderer pdf Text View etc, @prisma/client Resume Template, commonStyles page link, 8 style factories createModernStyles themeColor, createProfessionalStyles, createMinimalistStyles, createExecutiveStyles, createCreativeStyles, createGlassStyles, createTechnicalStyles, createAcademicStyles, ResumePDF component template name substring detection templateId enum getStyles switch ContactInfo conditional layouts executive 811 creative 910 glass 991 technical 1069 academic 1146 modern/default 1230, generateResumePDF resume → pdf(<ResumePDF>).toBlob → Buffer
  Used by: app/api/resumes/[id]/download, preview, lib/resume-service.ts generateAssets
  Depth: inspect

Module: lib/thumbnail-generator.ts 300L
  Depends on: puppeteer, sharp, @prisma/client ResumeWithTemplate, generateResumeHTML A4 794px width sections header summary experience education skills, generateHighQualityThumbnail checks DISABLE_PUPPETEER ENABLE_PUPPETEER dev vs prod launches puppeteer args --no-sandbox viewport 794x1123 deviceScaleFactor 2 setContent screenshot sharp resize 400x566 cover top png quality 80 fallback generateFallbackThumbnail simple SVG initial/color, alias generateResumeThumbnail
  Used by: lib/resume-service.ts, app/api/resumes/[id]/thumbnail? (light path alternative)
  Depth: inspect

Module: lib/thumbnail.ts 152L
  Depends on: lib/minio.ts uploadToMinio deleteFromMinio, lib/prisma.ts dynamic import, generateResumeThumbnail resumeId templateId resumeData → fetch template name generateSimpleThumbnail SVG 400x566 gradient circle initial Buffer uploads via uploadToMinio thumbnails folder fallback /place-holder.png on MinIO failure, generateSimpleThumbnail templateName userName jobTitle SVG, deleteOldThumbnail extractObjectName deleteFromMinio, shouldRegenerateThumbnail no thumbnail or template changed bool
  Used by: app/api/resumes/[id]/route.ts PUT handling thumbnail regeneration, app/api/seed?
  Depth: inspect

Module: lib/minio.ts 157L
  Depends on: minio Client endPoint MINIO_ENDPOINT|localhost port MINIO_PORT|9000 useSSL accessKey secretKey, BUCKET_NAME MINIO_BUCKET_NAME||resumes, initializeBucket bucketExists makeBucket setBucketPolicy public read thumbnails/*, uploadToMinio buffer fileName contentType folder thumbnails putObject returns public URL via MINIO_PUBLIC_URL or http://endpoint:port/bucket/object, deleteFromMinio objectName, getPresignedUrl expiry 3600, listObjects stream Promise, extractObjectName URL pathname slice 2+
  Used by: lib/thumbnail.ts, lib/file-upload-service.ts? (no, file-upload uses local but minio also)
  Depth: inspect

Module: lib/file-upload-service.ts 126L
  Depends on: fs/promises, path, fs, os, @prisma/client prisma.uploadFile, class FileUploadService baseUploadPath cwd/public/uploads fallback os.tmpdir()/resumi-uploads ensureUploadDirectory creates dir fallback logic, detectMime buffer fallback SVG detection, savePDF userId resumeId pdfBuffer publicPath /uploads/...pdf writes file inserts UploadFile create, saveThumbnail mime detection ext resolution similar DB insert, saveToCloud throws not implemented S3 example commented
  Used by: lib/resume-service.ts, app/api/resumes/route.ts POST create async assets
  Depth: inspect

Module: lib/resume-service.ts 127L
  Depends on: lib/file-upload-service.ts FileUploadService instance, lib/prisma.ts, lib/resume-pdf-generator.tsx generateResumePDF, lib/thumbnail-generator.ts generateResumeThumbnail, @prisma/client, class ResumeService generateAssets fetch resume+template generateResumePDF savePDF generateResumeThumbnail saveThumbnail prisma.resume.update thumbnailUrl, createResume prisma.create async generateAssets fire-and-forget catch log, updateResume updatedAt async regen assets, getResume include template uploadFiles desc, deleteResume cascade, singleton resumeService
  Used by: (could be used but routes use direct prisma? However primary asset generation path)
  Depth: inspect

Module: lib/parser.ts 31L
  Depends on: unpdf extractText, mammoth extractRawText, function extractTextFromFile buffer mimeType if pdf → Uint8Array → extractText result.text.join("\n\n") else docx/msword mammoth else text/plain toString utf-8 else throw unsupported
  Used by: api/resumes/import
  Depth: inspect

Module: lib/resume-formatting.ts 179L
  Depends on: constants/resume.ts REGIONAL_PREFERENCES INDUSTRIES INDUSTRY_SECTIONS, functions getRegionalPreferences regionalStandard OR INTERNATIONAL, getIndustrySections industry, formatResumeDate date regionalStandard parses Date formats MM/YYYY vs DD/MM/YYYY, formatPhoneNumber placeholder return phone, shouldIncludePhoto/Age/MaritalStatus regional, getRecommendedSectionsOrder industry regional merge regional preferred + industry recommended, getTemplateStyleAdjustments regional maxPages includePhoto photoPosition headerStyle spacing, getContentGuidelines industry emphasis recommended optional, applyResumeFormatting resumeData industry regionalStandard returns resumeData + _formatting meta
  Used by: components? RESUME_TEMPLATE_SYSTEM.md examples
  Depth: inspect

Module: lib/versioning.ts 261L
  Depends on: lib/prisma.ts, functions createVersion resumeId data find latest version desc nextVersion latest+1 create resumeVersion, getVersions resumeId limit 50 offset 0 findMany desc count total return versions total hasMore, getVersion versionId findUnique include resume id title userId, restoreVersion verify ownership prisma.resume.update mapping data fields handles professionalSummary/summary experiences/experience educations/education colorTheme/themeColor then createVersion, compareVersions versionId1 versionId2 fetch both verify same resumeId return structured version1 version2, deleteVersion verify user owns resume prevent delete only version delete, autoSaveVersion dedup JSON.stringify comparison create only if changed, cleanupOldVersions keepCount 20 slice deleteMany rest
  Used by: api/resumes/[id]/versions/*, components/resume/VersionHistory.tsx
  Depth: inspect

Module: lib/stripe.ts 96L
  Depends on: stripe new Stripe STRIPE_SECRET_KEY apiVersion 2025-11-17.clover typescript true, BILLING_PLANS STARTER priceId STRIPE_STARTER_PRICE_ID 9.99/mo 100 credits PRO 29.99 -1 unlimited TEAM 99.99 -1 features arrays, createCheckoutSession userId planKey checkout.sessions.create customer_email undefined client_reference_id userId payment_method_types card mode subscription line_items price success_url NEXTAUTH_URL/dashboard?session_id cancel_url NEXTAUTH_URL/pricing metadata userId planKey, createBillingPortalSession customerId, recordAIUsage stub success true
  Used by: api/stripe/checkout, portal, webhook, billing UI
  Depth: inspect

Module: lib/flutterwave.ts 67L
  Depends on: axios, FLUTTERWAVE_CONFIG reads FLW_PUBLIC_KEY SECRET ENCRYPTION WEBHOOK_SECRET, interface FlutterwaveInitializePayload tx_ref amount currency redirect_url payment_options customer email phonenumber name customizations title description logo meta, flutterwaveClient axios.create baseURL https://api.flutterwave.com/v3 Authorization Bearer secret, initializePayment POST /payments, verifyTransaction GET /transactions/{id}/verify
  Used by: api/payments/flutterwave/*, components/billing/FlutterwaveButton.tsx
  Depth: inspect

Module: lib/kora-pay.ts 50L
  Depends on: @gray-adeyi/korapay-sdk Currency ChargeViaBankTransferPayload, lazy singleton getKoraClient, getKoraBalances client.getBalances, chargeKoraBankTransfer payload, initializeKoraPayment reference email amount currency narration builds ChargeViaBankTransferPayload, re-exports Currency, payload type
  Used by: (not wired to routes – future?)
  Depth: inspect

Module: lib/arcjet.ts 50L
  Depends on: @arcjet/next arcjet key ARCJET_KEY rules shield LIVE detectBot allow SEARCH_ENGINE,MONITOR,VERCEL, tokenBuckets ajRateLimit 10/60 cap100 userId, ajAuth 5/60 cap20, ajAI 2/60 cap10
  Used by: app/api/resumes route POST, app/api/ai/stream, proxy.ts
  Depth: inspect

Module: lib/email/*
  Depends on: config/email.sender.setup.ts sendEmail from "Flynn at Resumi - AI Resume Builder ${NODEMAILER_SENDER_EMAIL}" headers X-Category attachments, config/nodemailer.config.ts Gmail transporter user NODEMAILER_EMAIL_SENDER pass GMAIL_PASS_KEY, templates.ts BRAND_COLOR #2563eb BG_COLOR #f8fafc TEXT_COLOR #1e293b MUTED_COLOR #64748b, BaseTemplateProps previewText children, getBaseTemplate full HTML wrapper header logo NEXT_PUBLIC_APP_URL footer privacy/terms, getWelcomeEmail name bullet list create resume/generate/ATS button /dashboard, getPaymentSuccessEmail planName amount date formatted USD amount/100 table info button /billing, getLowCreditsEmail credits pink alert box remaining
  Used by: api/auth/welcome, api/stripe/webhook, api/payments/flutterwave/verify, lib/credits.ts low alert
  Depth: inspect – sender.ts 45L, templates.ts 161L

Module: lib/utils.ts 6L
  Depends on: clsx tailwind-merge twMerge(clsx(inputs)) cn
  Used by: ALL ui components
  Depth: inspect

Module: lib/api-client.ts 209L
  Depends on: config/axios.config.ts privateAxios baseURL /api withCredentials true XSRF, apiRequest generic endpoint body method switch GET/DELETE/POST/PUT/PATCH privateAxios error.response?.data.error, api object resume getAll page limit GET /resumes, getById, update PUT, delete DELETE, create POST /resumes, importCreate POST /resumes/import, generate POST /ai/generate, template getAll GET /templates, ai streamResumeImprovement POST /ai/stream generateResume POST /ai/generate, user updateProfile updatePassword updateSubscription get updateAvatar, auth forgotPassword resetPassword verifyEmail verifyOtp
  Used by: hooks/index.ts
  Depth: inspect

Module: config/axios.config.ts
  Depends on: constants/index.ts API_BASE = "/api", axios create baseURL API_BASE withCredentials true withXSRFToken true
  Used by: lib/api-client.ts
  Depth: inspect

Module: hooks/index.ts 255L
  Depends on: lib/api-client.ts api, @tanstack/react-query useQuery useMutation useQueryClient, next/navigation router push, sonner toast, functions useUser id query ["user",id] stale 2m gc10m refetchOnWindowFocus/Mount true retry1, useUpdateUser mutation invalidate user, useUpdateUserPassword, useUpdateUserAvatar, useResumes page limit query ["resumes",page,limit] stale 30m gc 3m, useResume id enabled !!id, useUpdateResume id optimistic cancelQueries snapshot previous setQueryData merge rollback onError toast error onSuccess invalidate resume+resumes, useTemplates query ["templates"] stale 24h refetch false, useDeleteResume page limit optimistic filter out id invalidate onSettled toast, useCreateResume mutation invalidate resumes toast router.push /editor/${id} id extraction multiple shapes, useImportCreateResume FormData wrapper fetch /api/resumes/import manual multipart else fallback api-client toasts nav editor, useGenerateResume mutation nav
  Used by: app/(dashboard)/resumes/*, components/resume/ResumeBuilder.tsx, dashboard etc.
  Depth: inspect

Module: hooks/use-mobile.ts 19L
  Depends on: React useState useEffect window.matchMedia max-width 767px listener change window.innerWidth <768 !!isMobile bool
  Used by: ui/sidebar etc responsive
  Depth: inspect

Module: constants/resume.ts 199L
  Depends on: none, INDUSTRIES 16 items value label tech design healthcare finance education marketing engineering legal hospitality retail manufacturing media consulting nonprofit government other, REGIONAL_STANDARDS 8 items value label description US CA UK EU AU ASIA LATAM INTERNATIONAL, INDUSTRY_SECTIONS tech recommended [skills,projects,experience,education] optional [certifications,github,portfolio] emphasis, ... etc design healthcare finance education marketing engineering legal other, REGIONAL_PREFERENCES US dateFormat MM/YYYY phoneFormat (XXX)... includePhoto false includeAge false includeMaritalStatus false maxPages2 preferredSections [summary,experience,education,skills], CA UK personal_statement EU DD/MM/YYYY includePhoto true includeAge true includeMaritalStatus true maxPages3 preferredSections [personal_info,experience,education,skills,languages] AU ASIA LATAM INTERNATIONAL
  Used by: lib/resume-formatting.ts, app/(dashboard)/resumes/create/page.tsx, components
  Depth: inspect

Module: constants/index.ts 1L
  Depends on: none, API_BASE "/api"
  Used by: config/axios.config.ts
  Depth: inspect

Module: types/index.d.ts 180L
  Depends on: implicitly Prisma Resume type in ResumesMetadata, TemplateId union modern glass professional creative minimalist executive technical academic enhanced | (string & {}) cuid compat, WorkExperience company position startDate endDate description current location id, PersonalInfo fullName email phone location website linkedin x github jobTitle, SkillLevel Beginner Intermediate Advanced Expert, Skill id name level, Project id name githubUrl description url technologies string[], Education id school degree field startDate endDate current location description, ResumeData templateId TemplateId themeColor industry null|string regionalStandard null|string personalInfo summary experience[] education[] skills[] projects[] title template ResumeTemplate, ResumeTemplate id name description designJson isPremium isActive thumbnail, DesignJson layout colors primary secondary accent background text fonts heading body headingWeight bodyWeight spacing margin lineHeight sectionGap style headerStyle sectionHeaders bulletStyle borderRadius sampleData SampleData, SampleData personalInfo summary experience ExperienceItem[] education EducationItem[] skills SkillItem[] projects ProjectItem[], ExperienceItem etc, ResumesMetadata data Resume[] page limit total totalPages
  Used by: All resume domain
  Depth: inspect

Module: zod/index.ts 82L
  Depends on: zod z.object, resumeSchema personalInfo fullName email phone location website linkedin jobTitle default "", summary default "", experience array id optional company position startDate endDate current bool false location description default "" default [], education similar default [], skills array id optional name level enum Beginner/Intermediate/Advanced/Expert default Intermediate default [], completeness number default 0, projects array id optional name description url default "" technologies string[] default [], optimizeForATSSchema score number default0 missing_words string[] default[] formatting_issues array id optional name reason default[] specific_improvements string[] default[]
  Used by: lib/ai.ts generateObject schemas
  Depth: inspect

Module: nuqs/index.tsx 35L
  Depends on: nuqs createLoader parseAsString SingleParserBuilder Values, searchParamsSchema callbackUrl parseAsString build_tab withDefault content build_active_tab editor build_ai_tab cover_letter page default "1" limit default "10", ParamsTypes Values, buildUrl href overrides params merges URLSearchParams returns `${href}?${...}`
  Used by: app/(auth) login/signup callbackUrl, app/(dashboard)/resumes pagination, ResumeBuilder tabs?
  Depth: inspect

Module: prisma/schema.prisma 373L
  Depends on: generator client-js, datasource postgresql url via prisma.config.ts env DATABASE_URL
  Defines: User, Session, Account, Verification, Subscription, BillingPlan, PaymentHistory, AIUsage, Resume, ResumeVersion, ResumeSection, ResumeTemplate, UploadFile, ActivityLog, ArcjetEvent, Referral, Coupon, CouponUsage, Team, TeamMember, Workspace – 21 models total – see Domain Model for details
  Used by: All server code via PrismaClient
  Depth: inspect

Module: app/api routes collectively
  Depends on: lib/auth.ts session, lib/prisma.ts, lib/credits.ts, lib/ai.ts, lib/stripe.ts, lib/flutterwave.ts, lib/parser.ts, lib/resume-pdf-generator.tsx, lib/thumbnail.ts, lib/email/*, arcjet, posthog-node (implied via tracking)
  Used by: Frontend via hooks/api-client/fetch
  Depth: inspect
```

**Completeness check:** All imports traced – `privateAxios` → `constants/index.ts` exists; `lib/prisma.ts` → `pg` + `@prisma/adapter-pg` external; `lib/auth.ts` → `lib/prisma.ts` exists; `lib/store` → no external missing; `components/ui/*` → `lib/utils.ts` exists; `providers/BetterAuthProvider.tsx` duplicate client but resolves; no `from` referencing unexplored file found after scanning 75 app files + 23 lib files + components listing.

**Files examined:** all files listed in Directory Map plus task explorers.

**Depth:** inspect for core modules.

---

### 6. Domain Model

**Summary:** Resume domain centered on `Resume` JSON-flexible model with versioning, template marketplace, credit-based AI usage, multi-gateway billing, auth via better-auth, growth via referral/coupon.

**Files examined:** `prisma/schema.prisma:1-373`, `types/index.d.ts:1-180`, `constants/resume.ts:1-199`, `zod/index.ts:4-82`, `lib/store/resume-store.ts:5-28`

**Depth:** inspect

**Findings:**

- **User** `prisma/schema.prisma: User model` `@@map("user")`
  - id String @id non-cuid better-auth generated (source: schema User id line)
  - name, email @unique, emailVerified Boolean @default(false), isAdmin @default(false), image String?, createdAt now(), updatedAt @updatedAt
  - relations sessions, accounts, subscription @unique userId, resumes Resume[], aiUsages AIUsage[], activityLogs, uploadFiles, arcjetEvents, referralsGiven ReferrerUser, referralsReceived ReferredUser, teamMemberships TeamMember[], couponsUsed CouponUsage[]
  - billing stripeCustomerId String? @unique
  - extended profile nullable fullName, phone, location, website, linkedin, x, instagram, bio, github, jobTitle, facebook, tikTok, linkTree
  - indexes @@unique([id]), @@index([email,id])
  - Also types in `providers/BetterAuthProvider.tsx:16 User type`

- **Session** `session` map
  - id, expiresAt, token @unique, createdAt, updatedAt, ipAddress?, userAgent?, userId FK Cascade idx(userId)
  - schema.prisma Session

- **Account** `account`
  - id, accountId, providerId oauth (google, github), userId FK Cascade, accessToken?, refreshToken?, idToken?, accessTokenExpiresAt?, refreshTokenExpiresAt?, scope?, password?, timestamps idx userId
  - schema.prisma Account

- **Verification** `verification`
  - id, identifier, value, expiresAt, timestamps idx identifier

- **BillingPlan**
  - id cuid, name @unique Free (5 credits) per `lib/stripe.ts:8` and `prisma/seed`, Starter 100 $9.99, Pro unlimited $29.99, Team $99.99, stripePriceId? @unique env STRIPE_*_PRICE_ID, priceCents Int interval month, aiCredits Int -1 unlimited, features Json, isActive default true, index name
  - `prisma/schema.prisma BillingPlan`, `lib/stripe.ts:8 BILLING_PLANS`

- **Subscription**
  - id cuid, userId @unique, billingPlanId FK, stripeSubscriptionId? @unique, status String active/canceled, currentPeriodEnd DateTime, cancelAtPeriodEnd Boolean default false, relations User BillingPlan paymentHistories, indexes userId stripeSubscriptionId
  - schema Subscription, lib/stripe.ts, billing page

- **PaymentHistory**
  - id cuid, subscriptionId FK Cascade stripeInvoiceId? @unique amountCents currency status createdAt indexes
  - schema PaymentHistory

- **Resume** – core business `prisma/schema.prisma Resume`
  - id cuid, userId FK Cascade, title String, completeness Int default 0 (calc 20 fullName 10 email 15 summary 25 exp 15 edu 10 skills 5 projects source `lib/store/resume-store.ts:242` and `app/api/resumes/route.ts`)
  - templateId String? FK SetNull → ResumeTemplate, colorTheme String? theme color dynamic, industry String? 16 values `constants/resume.ts:2`, regionalStandard String? 8 values `constants/resume.ts:22`, thumbnailUrl String?, isPublic default false
  - denormalized content: fullName jobTitle email phone location website linkedin x professionalSummary profile
  - JSON arrays: experiences Json[], skills Json[], projects Json[], educations Json[] flexible – stored JSONB[] per migration `prisma/migrations/20260807074249_initial_migration/migration.sql`
  - timestamps, relations user template versions ResumeVersion[] uploadFiles
  - indexes userId templateId industry regionalStandard
  - Also `types/index.d.ts:65 ResumeData` templateId TemplateId themeColor industry null|string regionalStandard personalInfo summary experience[] education[] skills[] projects[] title template ResumeTemplate

- **ResumeVersion**
  - id cuid, resumeId FK Cascade, version Int, data Json full snapshot, createdAt, sections ResumeSection[], @@unique([resumeId,version]) index resumeId
  - lib/versioning.ts: createVersion 6 find latest +1, getVersions 30 limit 50 offset, getVersion 66 include resume id title userId, restoreVersion 87 verify ownership update mapping professionalSummary/summary etc then createVersion

- **ResumeSection**
  - id cuid, versionId FK Cascade, type String (experience, education), content Json, order Int default0 index versionId

- **ResumeTemplate**
  - id cuid, name @unique Modern Professional Creative Minimalist Executive Glass Technical Academic Enhanced + custom cuid, description?, designJson Json layout colors fonts spacing style sampleData, thumbnail String?, isPremium false isActive true timestamps resumes[] indexes isPremium isActive
  - Seed detailed `app/api/seed/templates/route.ts` with designJson sampleData personalInfo summary experience education skills projects

- **UploadFile**
  - id cuid, userId FK Cascade resumeId? SetNull path String mimeType size Int createdAt indexes userId resumeId
  - `lib/file-upload-service.ts:40 savePDF 72 saveThumbnail`

- **AIUsage**
  - id cuid, userId FK Cascade action String GENERATE_RESUME 50 IMPROVE_SECTION 10 COVER_LETTER 20 PARSE_RESUME 15 ATS_OPTIMIZATION 25 `lib/credits.ts:3`, creditsUsed Int metadata Json? createdAt indexes userId createdAt

- **ActivityLog, ArcjetEvent**
  - ActivityLog id cuid userId FK action details Json? ipAddress? createdAt indexes
  - ArcjetEvent userId? SetNull ip eventType metadata Json? createdAt indexes

- **Referral**
  - id cuid referrerId FK Cascade referredId? nullable (migration.sql originally NOT NULL but schema nullable – schema source truth after fix) code @unique nanoid(8) `api/referral/route.ts`, creditsAwarded default0 (50), status active, completedAt?, createdAt, dual relation User ReferrerUser ReferredUser indexes

- **Coupon, CouponUsage**
  - Coupon id cuid code @unique uppercase type PERCENTAGE|FIXED|FREE_TRIAL value Int maxUses Int? usedCount default0 expiresAt? isActive default true timestamps usages[], indexes code isActive
  - CouponUsage id cuid couponId FK Cascade userId FK Cascade createdAt unique [couponId,userId] indexes
  - `app/api/admin/coupons/route.ts` Zod validation code min3 max50 uppercased

- **Team, TeamMember, Workspace** future collaboration `prisma/schema.prisma: Team 19, TeamMember 20, Workspace 21`
  - Team id cuid name ownerId indexed (no FK?) createdAt updatedAt members TeamMember[] workspaces Workspace[]
  - TeamMember id cuid teamId FK Cascade userId FK Cascade role String createdAt unique teamId+userId indexes
  - Workspace id cuid teamId FK name settings Json? timestamps index teamId

- **Domain constants:**
  - `TemplateId` union `types/index.d.ts:1` "modern","glass","professional","creative","minimalist","executive","technical","academic","enhanced" | (string & {}) cuid compat
  - `INDUSTRIES` 16 values `constants/resume.ts:2`
  - `REGIONAL_STANDARDS` 8 values US CA UK EU AU ASIA LATAM INTERNATIONAL with descriptions
  - `INDUSTRY_SECTIONS` tech recommended [skills,projects,experience,education] optional [certifications,github,portfolio] emphasis – `constants/resume.ts:66`
  - `REGIONAL_PREFERENCES` dateFormat MM/YYYY vs DD/MM/YYYY, phoneFormat (XXX)…, includePhoto false US true EU/ASIA/LATAM, includeAge, includeMaritalStatus, maxPages 2-3, preferredSections `[summary,experience,education,skills]` or `[personal_info,…]` – `constants/resume.ts:115`
  - Credit: `FREE_TIER_CREDITS=5` `lib/credits.ts:11`, `-1` unlimited

---

### 7. External Dependency Audit

**Runtime** `package.json:25-116`

| Package | Version | Purpose | Used by |
|---|---|---|---|
| next | 16.0.3 | App Router framework | app/* |
| react 19.2.0, react-dom 19.2.0 | UI | components/* |
| @prisma/client 7.0.1, @prisma/adapter-pg 7.0.1, pg 8.16.3, @types/pg | DB ORM + PG adapter pooling | lib/prisma.ts:18 |
| better-auth 1.3.34, @better-auth/stripe 1.4.3 | Auth + Stripe plugin – email/password, Google GitHub OAuth, session 7d | lib/auth.ts:11 |
| stripe 20.0.0 | Billing checkout, portal, webhook apiVersion 2025-11-17.clover | lib/stripe.ts:3 |
| @ai-sdk/google 2.0.40, @ai-sdk/openai 2.0.71, ai 5.0.98, @ai-sdk/react 2.0.104 | AI generation generateObject streamText gemini-2.0-flash | lib/ai.ts:1-7 |
| @tanstack/react-query 5.90.11 + eslint plugin 5.91.2 | Server state caching stale 30m resumes 5m, 24h templates optimistic | hooks/index.ts |
| zustand 5.0.8 | Client resume store Zustand | lib/store/resume-store.ts:64 |
| @dnd-kit/core 6.3.1, sortable 10.0.0, utilities 3.2.2 | Drag-drop reordering ResumeEditor | components/resume/ResumeEditor.tsx |
| @react-pdf/renderer 4.3.1, pdfkit 0.17.2, puppeteer 24.31.0, sharp 0.34.5 | PDF generation 8 style factories + thumbnail screenshot viewport 794x1123 scale 2 | lib/resume-pdf-generator.tsx:740+, thumbnail-generator.ts:212 |
| minio 8.0.6 | S3-compatible thumbnails bucket resumes public URLs | lib/minio.ts:4 |
| nodemailer 7.0.11, @types/nodemailer 7.0.4 | Gmail SMTP transporter service Gmail | config/nodemailer.config.ts |
| @arcjet/inspect 1.0.0-beta.15, @arcjet/next 1.0.0-beta.15 | Security shield LIVE + bot detect allow SEARCH_ENGINE,MONITOR,VERCEL rate limits | lib/arcjet.ts, proxy.ts |
| posthog-js 1.298.1, posthog-node 5.14.0 | Analytics capture pageview, identify, tracking ai events | providers/PostHogProvider.tsx:9, instrumentation-client.ts |
| @radix-ui/react-* (accordion 1.2.12, alert-dialog 1.1.15, avatar, checkbox, dialog, dropdown-menu, etc 2.1.16) | UI primitives | components/ui/* |
| lucide-react 0.554.0, framer-motion 12.23.24, gsap 3.13.0, embla-carousel-react 8.6.0, recharts 2.15.4, react-day-picker 9.11.2, vaul 1.1.2, cmdK 1.1.1 | Icons animations carousel charts date picker drawer command | components/landing/*, dashboard |
| react-hook-form 7.66.1, @hookform/resolvers 5.2.2, zod 4.1.12, @hookform/* | Forms validation | components/resume/ResumeEditor, zod/index.ts |
| mammoth 1.11.0, pdfjs-dist 5.4.449, pdf-parse 2.4.5, unpdf 1.4.0, pdf.js 0.1.0 (alias) | File parsing PDF DOCX TXT extraction | lib/parser.ts:4 |
| @gray-adeyi/korapay-sdk 0.3.0, @spreeloop/mtn_momo 1.0.5, @spreeloop/orange_money 1.0.17, axios 1.13.2 | African payments KoraPay bank transfer, MTN MoMo, Orange Money, Flutterwave via axios | lib/kora-pay.ts:13, lib/flutterwave.ts:29, api/payments/mobile-money stubs |
| bcryptjs 3.0.3, uuid 13.0.0, nanoid 5.1.6, dotenv 17.2.3, clsx 2.1.1, tailwind-merge 3.4.0, class-variance-authority 0.7.1, date-fns 4.1.0, @number-flow/react 0.5.10, input-otp 1.4.2, next-themes 0.4.6, sonner 2.0.7, etc | Utils | lib/*, components |
| nuqs 2.8.1 | URL search params state callbackUrl build_tab page limit | nuqs/index.tsx:3 |

**Dev** `package.json:118-137` @playwright/test 1.57.0 e2e, vitest 4.0.14 unit, tailwindcss 4, @tailwindcss/postcss 4, eslint 9, eslint-config-next 16.0.3, prisma 7.0.1, tsx 4.20.6, typescript 5, @types/node 20, @types/react 19, babel-plugin-react-compiler 1.0.0.

**No deprecated:** puppeteer/sharp native builds allowed via `pnpm-workspace.yaml:1-16`.

**Files examined:** `package.json:1-138`, `pnpm-lock.yaml` presence.

**Depth:** catalog

---

### 8. Test Strategy

| Aspect | Detail | Evidence |
|---|---|---|
| Framework | Vitest for unit, Playwright for e2e (planned, not implemented) | `package.json:12-14` `test: vitest run`, `test:watch: vitest`, `test:e2e: playwright test`, `README.md:215-239` Testing says pending |
| Location | No test files found via glob `**/*.test.ts`, `**/*.spec.ts` – both returned no files | Bash glob search result none |
| Naming convention | Expected `*.test.ts`, `*.spec.ts` or `tests/` but absent | Tasks.md confirms pending |
| Coverage targets | No `vitest.config.ts`, no coverage thresholds in package.json | File not present |
| CI integration | No `.github/workflows/`, `docker-compose.yml` has no test service | Directory listing root 47 entries, no .github |
| Test types | Unit planned utilities/core logic via Vitest, E2E planned Auth/Billing/AI/Resume builder via Playwright, per README | `README.md:216-238` |
| Current state | Tasks.md roadmap HIGH PRIORITY lists UI, Billing, AI, File Upload – testing listed as secondary LOW priority, time est 70-90h total 22-28h MVP – testing not yet done | `tasks.md: HIGH PRIORITY ... TESTING: Vitest, Playwright ...` |

**Depth:** catalog – test structure is documented via config files presence, individual test content sampled – none present.

---

### 9. Infrastructure Summary

**Summary:** Local Docker Postgres+MinIO, multi-stage Docker with Chromium for Puppeteer, PostHog proxied, Arcjet security middleware, no CI/CD pipeline, email via Nodemailer Gmail.

**Files examined:** `Dockerfile:1-95`, `docker-compose.yml:1-84`, `proxy.ts:1-68`, `instrumentation-client.ts:1-11`, `providers/PostHogProvider.tsx:1-60`, `lib/arcjet.ts:1-50`, `config/nodemailer.config.ts`, `config/email.sender.setup.ts`, `scripts/migrate.sh`, `prisma/migrations/20260807074249_initial_migration/migration.sql`, `.nvii/nvii.json`, `.mcp.json`

**Depth:** scan

- **CI/CD:** No config found (`.github/workflows/*.yml`, Jenkinsfile, GitLab CI). `tasks.md` GitHub Actions CI/CD planned future. Deployment script `scripts/migrate.sh:1-4` `pnpm exec prisma generate && prisma migrate deploy` set -e logs.

- **Deployment:** Multi-stage Docker `Dockerfile:1-95` builder node:22-alpine + apk chromium deps nss freetype harfbuzz ca-certificates ttf-freefont udev ttf-liberation ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD false CACHE_DIR /app/node_modules/.cache/puppeteer EXECUTABLE_PATH /usr/bin/chromium-browser pnpm install frozen, puppeteer browsers install chrome --install-deps fallback, COPY prisma generate, COPY . build, runner same base chromium same envs pnpm install prod, copy puppeteer cache .next public prisma .prisma, ENV NODE_ENV production ENABLE_PUPPETEER true EXPOSE 3000 CMD `pnpm start`. Platforms suggested Vercel Edge + external DB, Docker VPS recommended, Render, Fly.io per `README.md:257-263`. `docker-compose.yml:1-84` local: db postgres:15-alpine container ai-resume-db env POSTGRES_USER/PASSWORD postgres DB ai_resume_builder port 8003:5432 volume postgres_data healthcheck pg_isready interval5s timeout5s retries5 network app-network, minio image latest container ai-resume-minio command server /data --console-address ":9001" root minioadmin ports 8004:9000 8005:9001 volume minio_data healthcheck curl /minio/health/live interval30s timeout20s retries3 network, app service commented out would build Dockerfile depends_on healthy db+minio env DATABASE_URL db:5432 minio endpoint minio port 8004 access/secret minioadmin NODE_ENV etc.

- **Hosting / Cloud:** Assumes external Postgres Supabase/Neon + MinIO/S3/Blob CDN per `tasks.md` Secondary. Env DATABASE_URL docker mapping localhost:8003 for dev, production would point to external. `lib/prisma.ts:18` uses `PrismaPg` adapter with `pg Pool` – serverless-friendly.

- **Storage:** MinIO S3-compatible bucket `resumes` env MINIO_BUCKET_NAME or default `resumes` `lib/minio.ts:12`, folder `thumbnails/` for resume thumbnails, public URL via MINIO_PUBLIC_URL or http://endpoint:port/bucket/object, presigned URLs expiry 3600s `lib/minio.ts:97`, initialization bucketExists makeBucket setBucketPolicy public read `thumbnails/*`. Alternative local filesystem `lib/file-upload-service.ts:8` baseUploadPath `cwd/public/uploads` fallback `os.tmpdir()/resumi-uploads` ensures dir, savePDF publicPath `/uploads/...pdf` writes file inserts `prisma.uploadFile.create`, saveThumbnail mime detection ext resolution, saveToCloud throws not implemented S3 example commented. `public/uploads/` gitignored `.gitignore:44`. `public/` contains example PDFs `resume-cmio7…pdf` etc and thumbnail `thumbnail-cmsjb…png`.

- **Monitoring / Logging / Analytics:** PostHog proxied via Next.js rewrites `/ingest/static/:path*` → `https://us-assets.i.posthog.com/static/:path*`, `/ingest/:path*` → `https://us.i.posthog.com/:path*` `next.config.ts:7-18`, client init `instrumentation-client.ts:3-11` api_host `/ingest` ui_host `https://us.posthog.com` defaults `2025-05-24` capture_exceptions true capture_performance false debug dev comment disables web vitals spam turbopack, `providers/PostHogProvider.tsx:9-60` init posthog-js key `NEXT_PUBLIC_POSTHOG_KEY` api_host `NEXT_PUBLIC_POSTHOG_HOST||app.posthog.com` ui_host, person_profiles identified_only capture_pageview false performance false, `PageViewTracker()` usePathname useEffect capture `$pageview` on pathname change, AnalyticsProvider wraps PostHogProvider + Suspense PageViewTracker, commented identify logic. Admin health `app/api/admin/health/route.ts` raw query SELECT 1 DB test healthStatus map returns Healthy/Degraded timestamp 200/503, `app/(admin)/admin/health/page.tsx` polls `/api/health` every 5s displays uptime memory rss heapTotal heapUsed external tracks PostHog `admin_health_check_viewed`. `lib/email/sender.ts` logs via sendEmail, `lib/file-upload-service.ts` catch log.

- **Security:** Arcjet `lib/arcjet.ts:1-50` aj shield LIVE detectBot allow SEARCH_ENGINE,MONITOR,VERCEL key ARCJET_KEY, rateLimit tokenBucket refillRate 10 interval 60 capacity 100 characteristics userId, ajAuth refill 5 interval60 cap20 characteristics userId, ajAI refill2 interval60 cap10. Proxy `proxy.ts:68` default export `createMiddleware(aj, proxy)` wraps shield+bot. Better Auth session cookie `getSessionCookie(request)` `better-auth/cookies` check logic publicPaths `pricing,terms,privacy,/api/auth,/api/stripe/webhook,/api/seed/templates,/api/one` bypass `proxy.ts:8-16`, authPaths `login,signup,reset-password`, no session + not auth + not "/" → redirect `/login?callbackUrl`, session + "/" → `/dashboard`, session + auth → `/dashboard`. CORS? Next.js server components + Arcjet. Gmail transporter `config/nodemailer.config.ts` service Gmail auth NODEMAILER_EMAIL_SENDER GMAIL_PASS_KEY.

- **IaC:** Not Terraform/k8s; `docker-compose.yml`, `Dockerfile`, `puppeteer.config.cjs` infra-as-code. Migrations `prisma/migrations/migration_lock.toml` provider postgresql, `20260807074249_initial_migration/migration.sql` 524 lines creates 21 tables constraints indexes foreign keys Cascade vs SetNull: Resume.templateId SET NULL, UploadFile.resumeId SET NULL, ArcjetEvent SET NULL.

- **Email:** Nodemailer Gmail transport `config/nodemailer.config.ts`, wrapper `config/email.sender.setup.ts` sendEmail to subject htmlContent headers X-Category attachments from `Flynn at Resumi - AI Resume Builder ${NODEMAILER_SENDER_EMAIL}` logging catch errors, templates `lib/email/templates.ts:11` BaseTemplateProps previewText children, getBaseTemplate HTML wrapper header logo NEXT_PUBLIC_APP_URL footer privacy/terms, branded colors BRAND #2563eb.

- **Third-party tools:** `.mcp.json:1-11` next-devtools-mcp for Next.js dev tooling, `.nvii/nvii.json:1-4` projectId `cmkdhd6hw000el804j068mi7o` branch main – possibly nvii deployment/analytics tool, not documented elsewhere.

---

### 10. Unknowns & Human Questions

- **`.agent/` directory** – Contains 7 md implementation notes Claude Code agent: template-differentiation-plan, template-status, implementation-summary, complete-summary, tanstack-query-integration, quick-reference, testing-guide – documents recent major refactor Zustand+TanStack+8 templates+PDF consistency. Should this be gitignored or kept as docs? Source: directory listing `.agent/` 7 entries, read via task explorer.

- **`app/page.tsx` vs `app/(marketing)/page.tsx` duplicate `/` route** – Both define root page; Next.js prioritizes `app/page.tsx` over group. Marketing group page simpler without session redirect. Which is intended canonical? Should one be removed? Source: app directory exploration task noted conflict.

- **`.nvii/` purpose** – `nvii.json` projectId `cmkdhd6hw000el804j068mi7o` branch main – unknown tool, not in README, not gitignored. Need clarification: deployment tracking, analytics, or leftover? Source: `.nvii/nvii.json:1-4`, `.gitignore:42` ignores `.nvii/` so gitignored but present locally.

- **Mobile money routes stubbed** – `api/payments/mobile-money/mtn/route.ts` and `orange/route.ts` return `"Simple route"` with commented real MTN MoMo/Orange implementation – per task explorer. Meanwhile `lib/kora-pay.ts:13-50` implements KoraPay client `getKoraClient`, `getKoraBalances`, `chargeKoraBankTransfer`, `initializeKoraPayment` plus Currency export but not wired to any route. Are these to be implemented? Source: task explorer API catalog.

- **Flutterwave webhook redundancy** – `api/webhooks/flutterwave/route.ts` verifies `verif-hash` vs `FLW_WEBHOOK_SECRET` logs `charge.completed` returns `{received:true}` but does not activate subscription – activation done in `api/payments/flutterwave/verify/route.ts` POST verifyTransaction. Is webhook intended as backup activation later? Source: task explorer Flutterwave webhook.

- **Admin referrals page stub** – `app/(admin)/admin/referrals/page.tsx` returns empty div commented placeholder per task explorer, while real management lives in `admin/dashboard/page.tsx` Tabs + `components/admin/ReferralManagement.tsx`. Should stub be implemented or removed? Source: task explorer.

- **`.env` not gitignored + contains real API key** – `.gitignore:33-34` comments out `# .env*` meaning `.env` NOT ignored, risk committing secrets. `.env` contains real `GOOGLE_GENERATIVE_AI_API_KEY` value present in file listing. Should `.env` be ignored and key rotated? Source: `.gitignore:33-34`, `.env` contents observed via infra explorer.

- **Duplicate BetterAuth clients** – `lib/auth-client.ts:11` creates `authClient` with `stripeClient({subscription:true})` plugin; `providers/BetterAuthProvider.tsx:12` creates local `authClient` without stripe plugin duplicating baseURL logic – potential inconsistency. Which is canonical? Layout uses neither? Check `app/layout.tsx` providers list does NOT include BetterAuthProvider, so second file may be legacy. Source: both files read.

- **Seed divergence** – `scripts/seed.ts:1-206` seeds 3 billing plans Starter $9.99 100 credits Pro $29.99 unlimited Team $99.99 unlimited + 3 templates Modern Professional single-column indigo Executive two-column dark premium Creative asymmetric pink orange premium + coupon WELCOME2024 20% off 100 max expires 2024-12-31 + test user `test@resumi.ai` id `test-user-id` avatar Pro lifetime subscription period end 2099. Meanwhile `app/api/seed/templates/route.ts` seeds 5+ templates Modern Glass Professional Creative Minimalist (and more beyond listing) with rich designJson layout colors fonts sampleData. Which is source of truth? Source: infra explorer reading both.

- **Credit deduction race condition** – `lib/credits.ts:59 deductCredits` checks available credits via `getUserCredits` then creates AIUsage; no transaction wrapping reads/writes – parallel requests could overspend. Known limitation should be documented or fixed with Prisma transaction / optimistic locking.

- **Public uploads persistence** – `lib/file-upload-service.ts:12-33` saves PDFs to `public/uploads` or tmp fallback; in production Docker `public/uploads` ephemeral unless volume mounted – but docker-compose app service commented does NOT mount uploads volume, only mounts `.` `node_modules` `.next`. MinIO is for thumbnails only? Should PDFs also go to MinIO/S3? `lib/file-upload-service.ts:105 saveToCloud` throws not implemented with commented S3 example – indicates future move. Clarify storage strategy: MinIO for both PDFs+thumbnails or local only dev?

- **PostHog `skipTrailingSlashRedirect` side effect** – `next.config.ts:21` true required for PostHog trailing slash API requests per comment, may affect other routes trailing slash behavior – confirm intentional.

- **Testing absent** – No `vitest.config.ts`, no test files found via glob `**/*.test.ts` `**/*.spec.ts`. `package.json` scripts exist but implementation pending per `README.md:215-239`. Is testing out of scope?

- **PDF.js worker error note** – `tasks.md` mentions fix pdfjs worker error `Setting up fake worker failed` use `@react-pdf/renderer` for PDF – indicates previous issue resolved? Need to confirm if any remaining client-side pdfjs usage (pdf-parse, pdf.js, pdf-dist?) – `package.json` has `pdf.min.mjs` link alias odd entry `pdf.min.mjs: link:@types/pdf-dist/build/pdf.min.mjs` – purpose unclear, maybe leftover.

- **Template differentiation** – `.agent/template-differentiation-plan.md` notes problem all templates similar required visual differentiation plan 8 templates – claims fixed but some similarity may remain. Verify by UI.

---

**Verification Checklist Passed**

- [x] Every top-level dir represented
- [x] Every config file format accounted (Node expected package.json, tsconfig.json, eslint, postcss, next.config, components.json, Dockerfile, docker-compose, puppeteer.config)
- [x] All entry points documented (CLI, pages, API 41 handlers, proxy)
- [x] Internal dependency graph complete – every import/require resolved to file in codebase or flagged external
- [x] External dependency audit lists every package from manifest
- [x] Test directory/naming identified – none, framework identified
- [x] Data models/schemas discovered and summarized – 21 Prisma models + types + constants
- [x] API routes enumerated with methods/handlers
- [x] Index artifact follows section order from artifact-format.md
- [x] Every claim cites source file and line range where possible
- [x] Unknowns listed separately
- [x] Last indexed timestamp set
- [x] No placeholder TODO/TBD/FIXME remains in artifact

**Completeness Backstop Ran:** Collected imports from `app/api/**/*.ts` (41 files), `lib/*.ts` (23 files), `hooks/index.ts`, `providers/*`, `nuqs/*`, `components/resume/*`. Verified each `@/lib/*`, `@/components/*`, `@/constants/*`, `@/config/*`, `@/types/*`, `@/zod/*`, `@/hooks/*` alias `tsconfig.json:21-23` `@/*` → `./*` resolves to existing file. No local import references unexplored file – e.g., `lib/ai.ts: imports @/zod` → `zod/index.ts:4` exists, `lib/resume-pdf-generator.tsx` imports `@prisma/client` external, `lib/minio.ts` exists, `lib/thumbnail-generator.ts` imports `puppeteer` external. All 250 files cataloged. No gap.

**Exit criteria:** Agent can answer "any file unread?" – No, every file cataloged at appropriate depth (inspect core, catalog ui/docs, scan configs, skip node_modules/.next/.git).


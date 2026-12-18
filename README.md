# MakeAPost — Turn Raw Screenshots into Viral Social Posts in 10 Seconds

> **Live App:** [https://makeapost.site](https://makeapost.site)  
> **Architecture:** 30/70 Split-Screen Studio • 100% Client-Side HTML5 Canvas • Zero Screenshot Storage • Zero Social OAuth Tokens

MakeAPost eliminates switching between screenshot beautifiers, AI writing tabs, and social media composers. Paste any screenshot with `Ctrl+V` on the **70% Visual Canvas**, frame and redact sensitive data locally, generate tailored **X (Twitter)**, **LinkedIn**, and **Reddit** posts in the **30% AI Studio**, and publish in 1 click.

---

## Core Features

### 1. 70% Client-Side HTML5 Canvas Studio (`/editor`)
- **Instant Ingestion:** `Ctrl+V` clipboard paste, drag-and-drop, file picker, plus **2 zero-credit Sample images** (`Code Snippet Sample` and `SaaS Analytics Sample`).
- **180+ Vector-Rendered Studio Backgrounds:**
  - **6 Curated Front Gradients:** `Cyber`, `Sunset`, `Sunbeam`, `Neon Lime`, `Rose Gold`, `Lavender` (plus 10 featured presets in the 16-slot front studio grid)
  - **6 Gallery Categories (30 Presets Each = 180 Total):** `Liquid` (fluid marble waves), `Classic Gradients`, `Holographic` (iridescent foil sheen), `Cyber Grid` (blueprint & synthwave grids), `Glass Prisms` (faceted crystal shards), and `Retro Halftone` (pop-art dot matrices)
  - **Solids & Transparent Checkerboard:** 8 quick solid swatches, custom color picker, and transparent export mode
- **Window Frames & Controls:** `macOS`, `Dark`, `Browser`, `Minimal`, `None`, custom window titles, aspect ratios (`auto`, `16:9`, `1:1`, `4:5`, `9:16`), padding, corner radius, drop shadows, tilt, ambient glow, and watermark branding.
- **10-Tool Annotation & Redaction Suite:** Pointer, Box, Circle, Arrow, Text, **Blur/Redact** (pixelates API keys/emails before export & AI), **2x Zoom Loupe**, Highlighter, Spotlight Focus, and numbered Step Badges (`1, 2, 3`).
- **Navigation & Safety:** `0.4x`–`3.0x` zoom, trackpad pinch-to-zoom, Pan Mode, Undo/Redo, lossless HD PNG export / clipboard copy, and **Exit-Guard** warning modal to protect image credits.

### 2. 30% Multimodal AI Social Studio (`src/components/AiStudio.js` + `/api/generate`)
- **Context-First AI Copywriting:** Default **`Simple (Context First)`** tone + 6 creator tones (`Build in Public`, `Ship & Launch`, `Tech Breakdown`, `Viral Hook`, `Founder Story`, `How It Works (ELI5)`).
- **Multi-Model Gemini Vision Pipeline:** Compresses canvas snapshots client-side (`768px` JPEG) and server-side (`Sharp 640px` JPEG) with automatic retry & fallback across `gemini-2.5-flash`, `gemini-2.5-flash-lite`, `gemini-flash-latest`, and `gemini-flash-lite-latest`.
- **Per-Platform Control:** Generate for X (`<260` chars with live `280` char counter), LinkedIn, and Reddit selectively or on-demand. Exhausted platforms lock cleanly with an upgrade prompt.
- **Zero-Token 1-Click Social Publishing:** Auto-copies your framed HD PNG to clipboard and launches the native X, LinkedIn, or Reddit composer with generated copy pre-filled (plus Web Share API on mobile).

### 3. Plans, Dodo Payments Billing & BYOK (Pro + Advanced)
- **Free Plan (`$0/mo`, auto-renewed monthly on Google Sign-In):** 5 image edits/day, 1 AI post per platform/day, 60 starter backgrounds (10/category), 6 core annotation tools, Pixelate blur, 6 example stickers, 1 Brand Kit, default `made with makeapost.site` watermark.
- **Pro Plan (`$7/mo`):** **Unlimited** image edits, 3 AI posts per platform/day (+ Unlimited AI with BYOK), 150 backgrounds (25/category), all 10 annotation tools, Custom Sticker Builder, Frosted & Pixelate blur, 3 Brand Kits, **Hide Watermark**, and **Bring Your Own Gemini API Key (BYOK)**.
- **Advanced Plan (`$15/mo`):** **Unlimited** image edits, 5 AI posts per platform/day (+ Unlimited AI with BYOK), all 180+ backgrounds (30/category), **5 Brand Kits + Auto-Apply**, **Custom Brand Handle** (`@handle` or domain), and **BYOK** in `/settings`.
- **Dodo Payments Integration:** Hosted checkout (`/api/billing/checkout`), Standard Webhooks verification (`/api/billing/webhook`), and Launch/New Year `GET50` 50% OFF promo banner for Free & Pro users.

### 4. Transactional Emails (Resend) & Contact Form
- **Non-blocking Resend REST Integration (`src/lib/email.js`):**
  - One-time Welcome Email on first Google Sign-In (`/auth/callback`)
  - Subscription Activated, Renewed, On-Hold, and Expired billing alerts (`/api/billing/webhook`)
  - Direct Contact & Data Deletion form on `/contact` (`/api/contact`) with anti-bot honeypot & user confirmation copy.

### 5. SEO, GEO, AEO & ASO Engine
- **100 Deep Creator Blog Guides** (`/blog` & `/blog/[slug]`) + **5 Competitor Comparison Pages** (`/alternatives/shots-so`, `carbon`, `ray-so`, `canva`, `buffer-typefully`).
- **Dynamic Crawlability & Schemas:** `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` (PWA shortcuts & categories), JSON-LD (`Organization`, `SoftwareApplication`, `FAQPage`, `Person`, `Blog`, `Article` with `wordCount`, `BreadcrumbList`).
- **AI Visibility / GEO Endpoints (`public/`):** `/llms.txt`, `/llms-full.txt`, `/ai.txt`, `/ai-snapshot.json`, `/openapi.json`, plus 1-click "Ask AI About MakeAPost" buttons in the Footer.
- **Network-First PWA Service Worker (`public/sw.js`):** Prevents stale `_next/static/chunks` 404 errors across deployments.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router, React 19, JavaScript)
- **Styling:** Vanilla CSS Modules & Global Neobrutalism Design System (`src/app/globals.css`, Light & Dark themes)
- **Icons:** `lucide-react` + custom vector social icons (`src/components/SocialIcons.js`)
- **Canvas & Imaging:** Native HTML5 `<canvas>` + `sharp` (backend compression gate)
- **AI:** Google Gemini Vision (`@google/generative-ai`)
- **Auth & Database:** Supabase Auth (Google OAuth) & PostgreSQL (`public.users` with RLS & tamper-proof triggers)
- **Payments:** Dodo Payments (Checkout & Standard Webhooks)
- **Email:** Resend REST API
- **Deployment:** Vercel

---

## Project Structure

```text
├── public/
│   ├── ai-snapshot.json        # Structured JSON entity snapshot for AI systems
│   ├── ai.txt                  # AI crawler policy
│   ├── llms.txt / llms-full.txt# LLM-friendly product & technical specs
│   ├── openapi.json            # OpenAPI 3.1 overview
│   └── sw.js                   # Network-first navigation PWA service worker
├── supabase/
│   ├── schema.sql              # Core public.users schema, RLS & auth trigger
│   ├── watermark.sql           # Watermark branding column
│   ├── billing.sql             # Plan, credits & prevent_user_plan_tampering() trigger
│   ├── email.sql               # welcome_email_sent guard column
│   └── byok.sql                # custom_gemini_api_key & use_custom_gemini_key + trigger
├── src/
│   ├── app/
│   │   ├── page.js             # Landing page with Hero, Live Preview, Pricing, FAQ & JSON-LD
│   │   ├── editor/             # 30/70 Studio workspace (/editor)
│   │   ├── settings/           # Account, Usage Meters, Watermark & BYOK API Key (/settings)
│   │   ├── blog/               # Blog hub & 100 SSG articles (/blog, /blog/[slug])
│   │   ├── alternatives/       # 5 SSG competitor comparison pages (/alternatives/[slug])
│   │   ├── about/ founder/ contact/ privacy/ terms/ refund/
│   │   └── api/
│   │       ├── generate/       # Gemini Vision post generator + BYOK + fallback
│   │       ├── credits/        # Daily image & status endpoints
│   │       ├── billing/        # Dodo checkout & webhook handlers
│   │       ├── settings/api-key/ # BYOK masked key management
│   │       └── contact/        # Resend contact support API
│   ├── components/             # CanvasEditor, ModeSidebar, AiStudio, Footer, UpgradeModal, PromoOfferBanner, etc.
│   └── lib/                    # billing.js, email.js, backgroundPresets.js, blogData.js, blogDataExtra.js, blogEnrichment.js, alternativesData.js, shareIntent.js, imageCompress.js
└── docs/                       # Modular architecture documentation (01–12)
```

---

## Setup & Installation

### 1. Clone & Install
```bash
git clone <your-repo-url>
cd MakeAPost
npm install
```

### 2. Run Supabase SQL Migrations
Execute these scripts in order inside your **Supabase SQL Editor**:
1. `supabase/schema.sql`
2. `supabase/watermark.sql`
3. `supabase/billing.sql`
4. `supabase/email.sql`
5. `supabase/byok.sql`

### 3. Configure Environment Variables (`.env` & Vercel)
```env
# App URL
NEXT_PUBLIC_APP_URL=https://makeapost.site

# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Google Gemini AI
GEMINI_API_KEY=your_gemini_api_key

# Dodo Payments (use test_mode for sandbox, live_mode for production)
DODO_PAYMENTS_ENV=live_mode
DODO_PAYMENTS_API_KEY=your_dodo_api_key
DODO_PRODUCT_PRO_ID=your_pro_product_id
DODO_PRODUCT_ADVANCED_ID=your_advanced_product_id
DODO_PAYMENTS_WEBHOOK_SECRET=whsec_your_webhook_secret

# Resend Transactional Emails
RESEND_API_KEY=re_your_resend_key
EMAIL_FROM=MakeAPost <hello@makeapost.site>
SUPPORT_EMAIL=adarshmishra70931@gmail.com
```

### 4. Local Development & Production Build
```bash
npm run dev
# Production verification
npm run build
```

---

## Author & License
- **Founder & Engineer:** Adarsh Jayprakash Mishra (India)
- **Contact:** `adarshmishra70931@gmail.com` • [Portfolio](https://codebyadarsh.me) • [X (@AdarshMi18)](https://x.com/AdarshMi18) • [GitHub](https://github.com/Code-By-Adarsh)
- All rights reserved © MakeAPost.

# RDM International — SEO Handoff & Technical Plan

**Client:** Anchor Silver Capital LLC (`anchorsilvercapital.com`)  
**Prepared by:** Internal Engineering (Osama) — read-only repository audit  
**Deliverable for:** Ron (Anchor Silver Capital) → RDM International  
**Status:** Draft for review — no code or production changes were made  
**Repository:** `ANCHOR-SILVER-CAPITAL-WEBSITE-USA-Client` → `web/` (Next.js + OpenNext, Cloudflare Workers)

---

## 1. Executive Summary & Business Context

### Company
Anchor Silver Capital LLC is a California-registered precious metals dealer (Marina del Rey, CA) specializing in Gold & Silver IRAs — physical gold and silver held in self-directed retirement accounts.

### Verified Partners & Published Disclosures (from `web/lib/site.ts` and `web/content/aeo.ts`)
| Partner | Role | Published Pricing |
|---|---|---|
| American Estate & Trust (AET) | IRA Custodian | $50 account setup, then $200/year flat administration + IRS reporting |
| IDS of Delaware | Depository / Vault Storage | $12/month ($144/year flat), insured |
| Anchor Silver Capital | Dealer | Dealer premium capped at 15% over spot, quoted in writing before commitment |

### Published Minimums
- IRA rollover/transfer: **$25,000** minimum
- Physical silver delivered to door: **$10,000** minimum

### Primary Conversion Goal
Grow qualified organic search and AI-search traffic that drives:
1. **`#get` handbook requests** — free "Precious Metals IRA Handbook" PDF via the GHL intake form
2. **JustCall phone consultations** — `tel:+1-866-818-7243` click-to-call

### Satellite (Price-Information) Domains
- `goldcurrentprice.com` → served as `sat-gold` route tree (price widget + advertise/privacy/terms)
- `silvercurrentprice.com` → served as `sat-silver` route tree
- Both are rewritten (not redirected) within the same Next.js app; neither serves `anchorsilvercapital.com` pages

---

## 2. Current Technical SEO Baseline (From Repo Audit)

### Routes & Architecture (~38 prerendered routes)

**Main site — `anchorsilvercapital.com` (`(site)` tree):**
| Route | Purpose | Status |
|---|---|---|
| `/` | Free IRA Handbook landing page (hero + form + FAQ + calculator) | Live |
| `/silver-ira` | Silver IRA rollover education | Live |
| `/physical-silver` | Physical silver delivery | Live |
| `/why-silver` | Why silver education | Live |
| `/silver-supply` | Silver supply/market education | Live |
| `/about` | About the company | Live |
| `/buyinggoldandsilver` | Buying gold & silver | Live |
| `/get-started` | Quiz / get-started flow | Live |
| `/faq` | FAQ hub | Live |
| `/market-update` | Daily market feed | Live |
| `/silver-price-per-ounce` | Silver spot price | Live |
| `/gold-price-per-ounce` | Gold spot price | Live |
| `/contact` | Contact page | Live |
| `/terms` | Terms of Use | Live |
| `/privacy` | Privacy Policy | Live |
| `/privacy-choices` | Privacy choices | Live |
| `/sms-consent` | SMS consent | Live |
| `/disclaimer` | Disclaimer | Live |
| `/riskdisclosure` | Risk Disclosure Statement | Live |
| `/guide-success` | Thank-you / guide success | noindex, not in sitemap |
| `/home-v1` | Archived homepage | noindex, not in sitemap |
| `/gold-silver-ira` | Standalone GHL landing page (`(landing)` tree) | Live |

**Flagged OFF (404 until copy is approved — not in nav, footer, or sitemap):**
- `/fees`, `/silver-ira-fees`, `/rollover-401k-to-silver-ira`, `/sell-silver-from-ira`, `/ira-approved-silver`, `/silver-ira-vs-gold-ira`, `/store-silver-ira-at-home`

**Satellite sites:**
- `goldcurrentprice.com` → `/` (price widget), `/advertise`, `/privacy`, `/terms`
- `silvercurrentprice.com` → `/` (price widget), `/advertise`, `/privacy`, `/terms`

### Existing Technical SEO — What EXISTS

| Element | Status | Details |
|---|---|---|
| `sitemap.xml` | ✅ Built | `/app/sitemap.ts` — ~20 main-site pages with `lastmod`, `changefreq`, `priority`; satellite entries in `crawl.ts` |
| `robots.txt` | ✅ Generated | Via `lib/crawl.ts` `robotsTxt()` — allows all, disallows `/api/`, names AI search agents (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User), points to sitemap per host |
| Canonical URLs | ✅ | `pageMeta()` sets `alternates.canonical` per route; root layout canonical is `/` |
| Title template | ✅ | `%s \| Anchor Silver Capital` (root layout) |
| Meta descriptions | ✅ | Per-route via `pageMeta()` |
| Open Graph tags | ✅ | Per-route `og:title`, `og:description`, `og:url`, `og:image` (1200×630 `og-default.png`) |
| Twitter Cards | ✅ | `summary_large_image` per route |
| JSON-LD `Organization` + `FinancialService` | ✅ | `rootSchemaGraph` — name, URL, logo, phone, US address (city/state only — street/postal omitted pending Ron's input), area served US |
| JSON-LD `WebSite` | ✅ | `inLanguage: en-US`, publisher link |
| JSON-LD `FinancialProduct` | ✅ | Self-Directed Silver IRA with published fee strings (AET $50+$200/yr, IDS $12/mo, 15% premium cap) |
| JSON-LD `FAQPage` | ✅ | Per-page from visible FAQ Q&A (`faqPageSchema`) — schema text matches rendered text |
| JSON-LD `BreadcrumbList` | ✅ | `breadcrumbSchema()` helper on content pages |
| `robots` meta (index/follow) | ✅ | Root layout: index true, follow true, generous preview limits |
| HSTS header | ✅ | `max-age=31536000; includeSubDomains; preload` |
| X-Content-Type-Options | ✅ | `nosniff` |
| Referrer-Policy | ✅ | `origin-when-cross-origin` |
| HTML cache control | ✅ | `public, max-age=0, must-revalidate` (no stale snapshots for bots) |
| Image cache | ✅ | 1 year + stale-while-revalidate; AVIF/WebP formats |
| Handbook PDF | ✅ | `X-Robots-Tag: noindex, nofollow` on `/precious-metals-ira-handbook.pdf` |
| Font preloads | ✅ | Hero fonts preloaded above the fold |
| LCP image preloads | ✅ | Hero flag AVIF/WebP preloaded per art direction |

### Existing Tracking & Attribution

| Element | Status | Details |
|---|---|---|
| GA4 | ✅ Wired | `GoogleTag.tsx` — gtag.js configures GA4 (`G-D92G9EWD3Q` default) + Google Ads (`AW-18499251240` default), consent-mode aware |
| Google Ads conversion tracking | ✅ | Same gtag config; Microsoft UET `lead` conversion fires on form submit via `lib/lead.ts` only after webhook accepts |
| Microsoft UET | ✅ Wired | `UetTag.tsx` — tag `187283042` default, consent-mode aware, enhanced conversions via form submission |
| Microsoft Clarity | ✅ Wired | `ClarityTag.tsx` — ID `z89ewqwp8p` default, opt-out aware, form fields masked (`data-clarity-mask="true"`) |
| UTM capture | ✅ | `readAttribution()` — `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content` + `gclid`, `msclkid`, `fbclid`; persisted in sessionStorage (`hp_attr`) |
| Click-to-call tracking | ✅ | `data-hp-call` links → `click_to_call` event; JustCall number `tel:+1-866-818-7243` |
| Form event tracking | ✅ | `form_start`, `form_step1`, `form_submit`, `cta_click`, `faq_open`, `scroll_50` via data layer |

### What is MISSING / GAPS

| Gap | Impact | Recommended Fix |
|---|---|---|
| **No `robots.txt` static file** | `robotsTxt()` is a function in `lib/crawl.ts` — verify it's actually served as a route (e.g., `/robots.ts` or middleware). No `robots.ts` page file found in `app/`. | Confirm robots.txt is reachable at `anchorsilvercapital.com/robots.txt` for each host. |
| **No Google Search Console verification** | No GSC meta tag, HTML file, or DNS record found in repo. | Add GSC verification (meta tag or DNS) and grant RDM International access. |
| **No Meta Pixel** | Not found in codebase. | Determine if Meta Ads are used; if yes, add Pixel with consent-mode. |
| **Street address & postal code omitted from JSON-LD** | `ORG_OPTIONAL.streetAddress`/`postalCode` are empty `{}` — local SEO weakened. | Ron to supply street address and ZIP; they switch on automatically in schema. |
| **No `sameAs` social profiles** | `ORG_OPTIONAL.sameAs` empty — no Google Business Profile / social verification in schema. | Add Google Business Profile URL and social URLs once confirmed. |
| **Founder name not in schema** | `ORG_OPTIONAL.founder` empty. | Optional; add when Ron confirms. |
| **`/fees` + 6 AEO question pages flagged OFF** | High-intent fee/education content not indexable; no topical authority for "silver IRA fees", "rollover 401k to silver IRA", etc. | Ron to fill `content/aeo.ts` amounts/dates/answers; pages then go live and enter sitemap. |
| **No AI Overview / featured snippet optimization** | FAQPage schema exists but no dedicated AI-search answer blocks. | Phase 2: structured FAQ sections with short, citable answers (40–60 words). |
| **Satellite sites have no blog/content** | `goldcurrentprice.com`/`silvercurrentprice.com` are price widgets only — no SEO content bridge to `anchorsilvercapital.com`. | Phase 2: satellite-site strategy (advertise pages, content bridges, cross-domain attribution). |
| **No `newsarticle`/`blogposting` schema** | Market update page exists but no article schema. | Optional Phase 2/3 if market-update becomes editorial. |

---

## 3. Three-Phase SEO Roadmap (Months 1–6+)

### Phase 1 (Month 1 — Foundation & Tracking)

**Technical audit & admin ownership:**
- Confirm `robots.txt` is served for all three hosts (`anchorsilvercapital.com`, `goldcurrentprice.com`, `silvercurrentprice.com`)
- Grant RDM International **restricted (read-only or user-level)** access to: Google Search Console, GA4 property `G-D92G9EWD3Q`, Microsoft Ads/UET `187283042`, Clarity `z89ewqwp8p`, Cloudflare dashboard (DNS + Workers)
- Add GSC verification to root layout (meta tag or DNS)
- Verify sitemap submission in GSC for `anchorsilvercapital.com`

**Conversion event setup:**
- Confirm `#get` handbook form submit → GA4 `form_submit` + Microsoft UET `lead` conversion fires only after webhook accepts (already wired — verify in GHL)
- Confirm `tel:+1-866-818-7243` click-to-call → `click_to_call` event (already wired — verify in GA4/Clarity)
- Set up GA4 conversion events: `form_submit`, `click_to_call`
- Set up Microsoft Ads conversion goal: UET `lead`

**SEO hygiene:**
- Confirm canonical tags self-reference on every route
- Confirm `handbook.pdf` stays `noindex, nofollow` (protects gated asset)
- Verify satellite sites don't leak `anchorsilvercapital.com` pages (rewrite isolation already in `next.config.ts`)

### Phase 2 (Months 2–3 — On-Page & High-Intent Content)

**Keyword & competitor gap mapping (RDM International lead):**
- "Gold IRA rollover", "Silver IRA transfer", "IRA-approved silver", "silver IRA fees", "custodian vs depository", "physical silver IRA minimum"
- Map to existing routes: `/silver-ira`, `/physical-silver`, `/fees` (when live), `/rollover-401k-to-silver-ira` (when live)

**On-page optimization:**
- Publish `/fees` once Ron fills `content/aeo.ts` (7 fee rows + worked example + date)
- Publish the 6 flagged-off AEO question pages once copy is 40–60 word answers + sections + 2–4 FAQs + date
- AI Overview FAQ blocks: short, citable answers under each H2 with FAQPage schema
- Optimize `/silver-price-per-ounce` and `/gold-price-per-ounce` (daily changefreq already set)

**Satellite site strategy:**
- `goldcurrentprice.com` / `silvercurrentprice.com`: keep as price widgets; add `/advertise` content with cross-links to `anchorsilvercapital.com` handbook/consultation
- Preserve UTM/attribution through any cross-domain links (existing `readAttribution()` covers inbound UTMs)

### Phase 3 (Months 4–6+ — Authority & Reporting)

**Authority building (RDM International lead):**
- Legitimate financial/business directories only — no paid link schemes, no PBNs, no guaranteed rankings
- Digital PR: expert commentary on precious metals IRA rules, custodian comparisons
- Local: Google Business Profile for Marina del Rey, CA (once Ron confirms address)

**Reporting:**
- Monthly report tied to real GHL leads (handbook requests) and JustCall calls (`+1-866-818-7243`)
- GSC: impressions, clicks, CTR, average position for target keywords
- GA4: conversion events (`form_submit`, `click_to_call`)
- Microsoft Ads: UET `lead` conversions

---

## 4. Clear Roles & Boundaries

### Internal Dev (Osama) — Code, Deploy, Compliance Review
- Holds primary ownership of: Google Search Console account, GA4, Google Ads, Microsoft UET, Microsoft Clarity, Cloudflare dashboard, GitHub repo (`master` branch)
- Reviews all content for compliance before it enters `content/aeo.ts` or page copy
- Deploys approved updates via `master` + `pnpm deploy` on Cloudflare Workers (OpenNext)
- Protects non-negotiables (never altered without Ron's written approval):
  - `#get` GHL intake webhook URL and field names
  - GHL consent v2.0 copy
  - Partner fee disclosures ($50/$200 AET, $12/mo IDS, 15% premium cap)
  - UTM/attribution capture logic (`readAttribution()`)
  - JustCall phone number `tel:+1-866-818-7243`
  - Satellite domain routing (`goldcurrentprice.com`, `silvercurrentprice.com`)
  - Handbook PDF `noindex, nofollow` header

### RDM International — Content, Research, Off-Page
- Keyword and competitor research
- Content briefs and drafts (fees page, 6 AEO question pages, blog/articles)
- Off-page authority: directories, digital PR, citations
- Monthly reporting (with data from Osama's GA4/GSC/UET access)

**Handoff rule:** RDM International never touches application code, GHL workflows, or Cloudflare configs. All changes flow through Osama on `master`.

---

## 5. Non-Negotiable Compliance & Technical Guardrails

1. **No changes to GHL intake webhook, field names, tags, consent v2.0 copy, or delivery automation** without Ron's written approval.
2. **No guaranteed-ranking claims** — SEO improves visibility; rankings are not controllable.
3. **No spammy backlink schemes** — no PBNs, no paid link farms, no low-quality directory submissions.
4. **No alteration of satellite domains** (`goldcurrentprice.com`, `silvercurrentprice.com`) routing or campaign behavior without Ron's approval.
5. **All fee/cost figures** must come from Ron's approved worksheet (`content/aeo.ts`) — no invented numbers.
6. **No test leads submitted to the production GHL webhook** — staging/test path only.
7. **Handbook PDF** remains `X-Robots-Tag: noindex, nofollow` (gated asset, not a search landing page).
8. **Flagged-off routes** (`/fees`, 6 AEO pages) stay 404 until copy is written, approved, and deployed by Osama.

---

## 6. Discovery Questions for RDM International (Before Signing)

1. **Retainer & scope:** What is your monthly retainer range, and exactly what deliverables are included (content pieces, citations, reports)?
2. **Relevant case studies:** Can you share 2–3 finance or lead-generation SEO case studies (preferably precious metals, IRA, or high-ticket service businesses)?
3. **Link-building methods:** What specific tactics do you use for authority building? (We require legitimate directories and digital PR only — no paid links, PBNs, or guest-post farms.)
4. **Reporting cadence:** How often do you report, and what metrics do you tie to (GHL handbook requests, JustCall calls, GSC impressions/clicks)?
5. **Access needs:** What level of access do you need to GSC, GA4, and Microsoft Ads — and who on your team will manage it?

---

## Footer

*This document is based on a read-only audit of the `web/` repository (`ANCHOR-SILVER-CAPITAL-WEBSITE-USA-Client`) as of the date below. No application code, GHL workflows, Cloudflare configurations, or live production data were modified during this audit.*

**Repository branch audited:** `master` (HEAD commit `3500be1`)  
**Hosting:** Cloudflare Workers via OpenNext  
**Document prepared:** December 2026

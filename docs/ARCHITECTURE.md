# FeatStacks architecture

## Overview

A statically rendered marketing site with a few server endpoints, hosted on Netlify.

```
Browser ── static pages (prerendered at build) ──────────────── Netlify CDN
   │
   ├─ POST /api/chat     ──► Gemini API      (website assistant)
   ├─ POST /api/brief    ──► Gemini API      (structured project brief)
   ├─ POST /api/enquiry  ──► Resend          (email to TO_EMAIL)
   └─ POST /api/booking  ──► Resend          (email to TO_EMAIL)
```

## Stack

| Concern | Choice | Why |
|---|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript | Static pages for speed and SEO, route handlers for the few server needs |
| Styling | Tailwind CSS 4 with CSS-variable design tokens | One token set drives both themes (`src/app/globals.css`) |
| Fonts | Self-hosted via Fontsource | No Google Fonts requests, so no third-party data transfer before consent |
| AI | Google Gemini REST API | Free tier; structured JSON output for briefs |
| Email | Resend REST API | Simple, reliable transactional email |
| Hosting | Netlify | Free tier allows commercial use; native Next.js support |
| Quality | ESLint, `tsc`, Vitest, GitHub Actions | Every PR is linted, typechecked, tested and built |

## Code layout

```
src/
  app/            routes (one folder per page) and api/ route handlers
  components/     UI; folders per page area, shared pieces at the top level
  data/site.ts    all content: services, prices, FAQs, links (edit here)
  lib/server.ts   server-only helpers: validation, rate limit, Gemini, Resend
tests/            Vitest unit tests
docs/             this file
```

## Decisions

- **Content in one typed file.** `src/data/site.ts` is the single source of truth. A CMS can replace it later without touching components.
- **Server components by default.** Only interactive widgets are client components (`"use client"`), which keeps JavaScript small.
- **Privacy by design.** Google Consent Mode v2 defaults to denied in the `<head>`; analytics scripts load only after consent; IPs are not stored by PostHog.
- **Defence in depth on the API.** Same-origin check, per-IP rate limit, input length limits and control-character stripping, honeypot fields, HTML escaping in emails, and prompts that treat visitor text as data.
- **Rate limiting is per instance.** Good enough at launch. Move to Upstash Redis when traffic grows (see `rateLimited` in `lib/server.ts`).

## Roadmap

1. **Phase 2, payments:** Razorpay checkout for sessions and packages, webhook to confirm payment.
2. **Phase 3, accounts:** Clerk login, client portal, private admin dashboard (PostHog API + Neon Postgres for leads).
3. Blog articles in MDX, real compliance scanner endpoint, Upstash rate limiting, Playwright end-to-end tests.

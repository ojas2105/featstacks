# FeatStacks

The website of FeatStacks, the development studio of Ojas Awachat.

Next.js 16 · TypeScript · Tailwind CSS 4 · Google Gemini · Resend · Vitest · GitHub Actions · hosted on Netlify (free).

Architecture and decisions: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Pages

Home · Services · Work (case studies & charts) · Pricing (estimator, packages, FAQ) · About · Blog · Contact (AI brief, enquiry form, booking, platforms) · Privacy · Terms

## Features

- AI chatbot on every page and an AI project-brief assistant (Gemini)
- Enquiries, bookings and AI briefs emailed to you (Resend), with reply-to set to the client
- Cookie consent banner with Google Consent Mode v2; analytics only load after consent
- Click tracking on key buttons (`data-track`) for PostHog / GA4
- Light/dark theme, Ctrl+K search, mobile menu
- SEO: per-page titles, sitemap.xml, robots.txt, structured data
- Spam protection: honeypot fields, same-origin checks, rate limits, input limits

## Run it on your computer

```bash
npm install
cp .env.example .env.local   # then fill in your keys
npm run dev                  # http://localhost:3000
```

The site works without keys. The chatbot, AI brief and emails show a friendly error until the keys are set.

## Quality checks

```bash
npm run check   # lint + typecheck + unit tests + production build
```

GitHub Actions runs the same checks on every push and pull request. Dependabot opens weekly dependency updates.

## Put it online for free (Netlify)

1. Push this folder to a GitHub repository.
2. On netlify.com: **Add new site → Import an existing project → GitHub**, pick the repository and deploy. Netlify detects Next.js automatically.
3. **Site settings → Environment variables**: add the values from `.env.example`. Then **Deploys → Trigger deploy**.
4. In **Site configuration → Change site name**, set it to `featstacks`. Your site is live at **https://featstacks.netlify.app**, and every push to `main` redeploys it automatically.

### Moving to your own domain later

Netlify: **Domain management → Add a domain**, then copy the DNS records into your domain registrar. Update `NEXT_PUBLIC_SITE_URL`, verify the domain in Resend and change `FROM_EMAIL`.

## Editing content

Almost all text, prices, services, FAQs and links live in **`src/data/site.ts`**. Freelance platform profile URLs go in the `platforms` list there.

## Before launch checklist

- [ ] Fill in the bracketed parts of `/privacy` and `/terms`
- [ ] Add your Upwork, Fiverr and other profile URLs in `src/data/site.ts`
- [ ] Add your keys in Netlify and send yourself a test enquiry
- [ ] Run PageSpeed Insights on the live site

export const site = {
  name: "Ojas Awachat",
  brand: "FeatStacks",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://featstacks.netlify.app",
  email: "awachatojas@gmail.com",
  phone: "+91 80100 14086",
  whatsapp: "https://wa.me/918010014086",
  linkedin: "https://www.linkedin.com/in/ojasa21/",
  github: "https://github.com/ojas2105",
  calLink: process.env.NEXT_PUBLIC_CAL_LINK || "",
  resume: "/files/Ojas_Awachat_Resume.pdf",
  location: "Nagpur, India",
  slots: 2,
};

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export const heroStats = [
  { value: "30K+", label: "Installs on my latest plugin", highlight: true },
  { value: "3+ yrs", label: "Professional experience" },
  { value: "Full-stack", label: "Frontend, backend, database" },
  { value: "Worldwide", label: "Remote, any time zone" },
  { value: "< 24h", label: "Reply time" },
];

export const orbitServices = [
  { label: "Website development", tip: "Business sites and landing pages", pos: "left-[2%] top-[8%]", delay: "0s" },
  { label: "Custom plugins", tip: "WordPress plugins built or extended", pos: "left-[36%] top-0", delay: "-1s" },
  { label: "AI automation & agents", tip: "Chatbots, workflows, MCP servers and CLAUDE.md files", pos: "right-[2%] top-[9%]", delay: "-2s" },
  { label: "CI/CD pipelines", tip: "Automated testing and deployment", pos: "left-0 top-[30%]", delay: "-3s" },
  { label: "Speed optimization", tip: "90+ PageSpeed target", pos: "right-0 top-[31%]", delay: "-1.5s" },
  { label: "API integration", tip: "Payments, CRMs and third-party APIs", pos: "left-[2%] top-[52%]", delay: "-2.5s" },
  { label: "Security audits", tip: "Secure code and hardening", pos: "right-0 top-[53%]", delay: "-4s" },
  { label: "Bug fixing", tip: "Errors and conflicts fixed fast", pos: "left-0 top-[74%]", delay: "-0.5s" },
  { label: "Legacy code cleanup", tip: "Modern, clean code and system design", pos: "right-[2%] top-[75%]", delay: "-3.5s" },
  { label: "WooCommerce stores", tip: "Online stores with secure checkout", pos: "left-[33%] bottom-0", delay: "-2s" },
  { label: "Shopify stores", tip: "Store setup, themes and apps", pos: "right-0 bottom-[7%]", delay: "-3s" },
  { label: "GDPR compliance", tip: "Cookie consent, Consent Mode v2, IAB TCF", pos: "left-0 bottom-[7%]", delay: "-1s" },
];

export const marquee = ["PHP", "WordPress", "React", "Next.js", "TypeScript", "JavaScript", "Python", "Vue.js", "MySQL", "PostgreSQL", "REST APIs", "WooCommerce", "Shopify", "Liquid", "Tailwind CSS", "OpenAI", "Claude", "Gemini", "MCP", "n8n", "GitHub Actions", "Docker", "Stripe", "Razorpay", "Google Tag Manager", "Figma"];

export type ServiceCat = "web" | "shopify" | "backend" | "ai" | "privacy" | "modern" | "devops" | "security" | "seo";

export const serviceTabs: { id: "all" | ServiceCat; label: string }[] = [
  { id: "all", label: "All" },
  { id: "web", label: "Web & WordPress" },
  { id: "shopify", label: "Shopify" },
  { id: "backend", label: "Backend & Database" },
  { id: "ai", label: "AI" },
  { id: "privacy", label: "Privacy & Compliance" },
  { id: "modern", label: "Modernization & Architecture" },
  { id: "devops", label: "DevOps & CI/CD" },
  { id: "security", label: "Security" },
  { id: "seo", label: "SEO & Speed" },
];

export const services: { cat: ServiceCat; title: string; text: string; items: string }[] = [
  { cat: "web", title: "WordPress development", text: "Business websites, landing pages and redesigns that are fast and easy to manage.", items: "Websites · Landing pages · Redesigns" },
  { cat: "web", title: "Custom plugin development", text: "Plugins built for your exact need, or existing ones extended without breaking updates.", items: "New plugins · Hooks & filters · Admin settings" },
  { cat: "web", title: "React & frontend apps", text: "Dashboards, SPAs and reusable components connected to your APIs.", items: "Dashboards · Components · State management" },
  { cat: "web", title: "WooCommerce stores", text: "Online stores with payment gateways, custom checkout and product logic.", items: "Setup · Payments · Custom checkout" },
  { cat: "shopify", title: "Shopify store setup", text: "A complete Shopify store: theme, products, payments, shipping and apps, ready to sell.", items: "Store setup · Payments · Shipping" },
  { cat: "shopify", title: "Shopify theme customisation", text: "Custom sections and design changes in Liquid, without breaking theme updates.", items: "Liquid · Custom sections · Theme edits" },
  { cat: "shopify", title: "Shopify apps & API integration", text: "Connect apps, ERPs, CRMs and custom features through the Shopify APIs.", items: "App setup · Storefront & Admin API · Webhooks" },
  { cat: "shopify", title: "WooCommerce ↔ Shopify migration", text: "Move products, customers and orders between platforms with SEO redirects kept intact.", items: "Data migration · Redirects · No lost SEO" },
  { cat: "backend", title: "PHP & backend development", text: "Custom business logic, admin panels and server-side features done cleanly.", items: "Business logic · Admin panels · Cron jobs" },
  { cat: "backend", title: "API development & integrations", text: "Build REST APIs or connect payment, CRM, email and other third-party services.", items: "REST APIs · Webhooks · Third-party services" },
  { cat: "backend", title: "Database design & optimization", text: "Faster queries and a cleaner database: indexing, query tuning and cleanup.", items: "Indexing · Slow queries · Cleanup & migration" },
  { cat: "backend", title: "SaaS platform development", text: "Turn your product into a SaaS: licensing, accounts, API-delivered features and dashboards, architected to scale.", items: "SaaS architecture · Licensing · APIs" },
  { cat: "backend", title: "Python automation & scripts", text: "Python tools that save hours: scrapers, audits, data processing, report generation and API automation.", items: "Automation · Scraping · Data tools" },
  { cat: "backend", title: "Code review & refactoring", text: "An expert review of your existing code, then cleanup that makes it faster and easier to maintain.", items: "Code review · Refactoring · Documentation" },
  { cat: "ai", title: "AI integration", text: "Add OpenAI, Claude or Gemini to your site or app: content tools, summaries, smart search.", items: "LLM APIs · Content tools · Smart search" },
  { cat: "ai", title: "AI chatbots & assistants", text: "A chatbot trained on your own content that answers customers and captures leads.", items: "Website chat · Your content · Lead capture" },
  { cat: "ai", title: "Prompt engineering & handling", text: "Reliable prompts, structured outputs, guardrails and cost control for AI features.", items: "Prompt design · Guardrails · Token cost control" },
  { cat: "ai", title: "AI workflow automation", text: "Automate repetitive work with AI: sort emails and leads, draft replies, summarise documents and sync data between your tools.", items: "n8n · Zapier · Make · Custom scripts" },
  { cat: "ai", title: "AI agents & MCP servers", text: "Custom AI agents and MCP servers that let Claude and other assistants safely use your data, APIs and internal tools.", items: "MCP servers · Tool calling · Agents" },
  { cat: "ai", title: "AI instruction files for codebases", text: "CLAUDE.md, AGENTS.md, Cursor rules and skill files that teach AI coding assistants your stack, standards and workflows.", items: "CLAUDE.md · AGENTS.md · Cursor rules · Skills" },
  { cat: "ai", title: "AI knowledge base (RAG)", text: "An AI that answers from your own documents, help articles or product data, with sources.", items: "RAG · Vector search · Citations" },
  { cat: "ai", title: "AI document processing", text: "Extract data from PDFs, invoices, forms and emails automatically, and send it into sheets, CRMs or databases.", items: "PDF extraction · Structured output · Integrations" },
  { cat: "ai", title: "AI features for WordPress & Shopify", text: "AI product descriptions, smart search, content helpers and chat added directly to your site or store.", items: "WordPress · Shopify · LLM APIs" },
  { cat: "ai", title: "AI-assisted development setup", text: "Set up Claude Code, Cursor or Copilot for your team, with rules, MCP tools and review workflows.", items: "Claude Code · Cursor · Team workflows" },
  { cat: "privacy", title: "Cookie consent & GDPR/CCPA setup", text: "A compliant cookie banner with scripts blocked until consent and consent logs stored, set up by a developer who builds consent software.", items: "Cookie banner · Script blocking · Consent logs" },
  { cat: "privacy", title: "Google Consent Mode v2 & IAB TCF", text: "Consent Mode v2 and IAB TCF v2.3 set up correctly so Google Ads and Analytics keep working within the rules.", items: "Consent Mode v2 · IAB TCF · GTM" },
  { cat: "privacy", title: "Accessibility compliance", text: "Fix accessibility issues so your site meets WCAG 2.2, the ADA and the European Accessibility Act.", items: "WCAG 2.2 · ADA · EAA" },
  { cat: "privacy", title: "Legal pages & data handling", text: "Privacy policy, cookie policy and terms pages wired into your site, plus secure data handling and consent records.", items: "Policies · Data requests · Records" },
  { cat: "privacy", title: "Privacy compliance audit", text: "A scan of every cookie, script and tracker on your site, with a clear report of what breaks GDPR/CCPA and how to fix it.", items: "Cookie scan · Tracker audit · Fix plan" },
  { cat: "modern", title: "Legacy code modernisation", text: "Remove outdated, unused and risky code, and rebuild it with modern, clean, well-tested patterns.", items: "Dead code removal · Refactoring · Modern standards" },
  { cat: "modern", title: "PHP, WordPress & library upgrades", text: "Upgrade old PHP versions, plugins and libraries safely, fixing deprecated functions and compatibility issues.", items: "PHP 8.x · Deprecations · Dependency updates" },
  { cat: "modern", title: "Frontend modernisation", text: "Move old jQuery or inline scripts to modern JavaScript or React components that are easier to maintain.", items: "jQuery to React · ES modules · Build tooling" },
  { cat: "modern", title: "System design & architecture", text: "Plan how your app, database, APIs and services fit together so it can scale, stay secure and be extended.", items: "Architecture plan · Data modelling · Scalability" },
  { cat: "modern", title: "Technical debt audit", text: "A clear report of what is slowing your team down, ranked by risk and effort, with a step-by-step cleanup plan.", items: "Code audit · Risk ranking · Roadmap" },
  { cat: "modern", title: "Documentation & handover", text: "Readable docs, setup guides and code comments so any developer can pick up your project.", items: "README · Setup guide · Architecture docs" },
  { cat: "devops", title: "CI/CD pipeline setup", text: "GitHub Actions pipelines that lint, test and deploy your code automatically.", items: "GitHub Actions · Auto deploy · Rollback" },
  { cat: "devops", title: "Staging & deployment workflow", text: "A staging site and Git-based deploys so changes are reviewed before going live.", items: "Staging site · Git deploys · Zero downtime" },
  { cat: "devops", title: "Code quality & automated testing", text: "Coding standards, linting and unit tests added to keep your codebase healthy.", items: "PHPCS · ESLint · Unit tests" },
  { cat: "devops", title: "Hosting, server & backups", text: "Server or managed hosting setup, SSL, CDN and automated off-site backups.", items: "Hosting setup · SSL & CDN · Backups" },
  { cat: "security", title: "Secure code & security audit", text: "Code reviews for vulnerabilities, input sanitisation, nonces and access control.", items: "Code audit · OWASP · Hardening" },
  { cat: "security", title: "Malware cleanup & recovery", text: "Clean a hacked site, close the hole and restore it safely.", items: "Cleanup · Backdoor removal · Hardening" },
  { cat: "seo", title: "SEO & Core Web Vitals", text: "Technical and on-page SEO plus speed work so your site ranks and loads fast.", items: "On-page SEO · Speed · Schema" },
  { cat: "seo", title: "Analytics & tracking", text: "GA4, Tag Manager and Search Console set up so you can measure results.", items: "GA4 · GTM · Conversion tracking" },
];

export const serviceCategories = [
  { title: "Websites & WordPress", text: "Business sites, custom plugins, Gutenberg blocks, WooCommerce." },
  { title: "Shopify & e-commerce", text: "Store setup, Liquid themes, apps and migrations." },
  { title: "AI automation & agents", text: "Chatbots, workflows, MCP servers, RAG and CLAUDE.md files." },
  { title: "Backend, APIs & SaaS", text: "PHP, Python and Node backends, REST APIs, SaaS platforms." },
  { title: "Privacy & GDPR compliance", text: "Cookie consent, Consent Mode v2, IAB TCF, audits." },
  { title: "DevOps & CI/CD", text: "GitHub Actions pipelines, staging, automated testing." },
  { title: "Modernisation & architecture", text: "Legacy code cleanup, upgrades and system design." },
  { title: "SEO & performance", text: "Core Web Vitals, technical SEO, analytics." },
];

export const quickFixes = ["White screen and fatal PHP errors", "Plugin and theme conflicts", "Slow website and poor Core Web Vitals", "Broken forms and email delivery", "WooCommerce checkout and payment issues", "Shopify theme and app issues", "PHP version upgrade errors and deprecated code", "Hacked site and malware cleanup", "Database errors and slow queries", "API and third-party integration failures", "React and JavaScript bugs", "SSL, HTTPS and mixed content errors", "Site migration and hosting issues", "Google indexing and Search Console errors"];

export const commercial = [
  { title: "SaaS products", text: "From MVP to scalable platform, with licensing, accounts and billing." },
  { title: "Commercial plugins & themes", text: "Sellable WordPress plugins and themes, built to WordPress.org standards." },
  { title: "E-commerce stores", text: "Shopify and WooCommerce stores that take real payments." },
  { title: "White-label agency work", text: "I build, you deliver under your brand, under NDA." },
  { title: "Internal business tools", text: "Dashboards, admin panels and automations for your team." },
  { title: "Startup MVPs", text: "Launch-ready products, fast, with clean code you can scale." },
];

export const laws = [
  { name: "GDPR", where: "European Union & UK" }, { name: "ePrivacy Directive", where: "EU cookie law" },
  { name: "CCPA / CPRA", where: "California, USA" }, { name: "US state privacy laws", where: "Virginia, Colorado, Texas and more" },
  { name: "DPDP Act 2023", where: "India" }, { name: "LGPD", where: "Brazil" }, { name: "PIPEDA", where: "Canada" },
  { name: "Privacy Act", where: "Australia" }, { name: "WCAG 2.2 & ADA", where: "Accessibility, USA" },
  { name: "European Accessibility Act", where: "Accessibility, EU" }, { name: "PCI DSS", where: "Online payments" },
  { name: "CAN-SPAM & GDPR email", where: "Marketing emails" },
];

export const pipeline = [
  { n: "01", t: "Commit", d: "Code pushed to a Git branch with a clear pull request." },
  { n: "02", t: "Code standards", d: "PHPCS, ESLint and formatting checks run automatically." },
  { n: "03", t: "Automated tests", d: "Unit and integration tests catch bugs before release." },
  { n: "04", t: "Security scan", d: "Dependencies and code checked for known vulnerabilities." },
  { n: "05", t: "Build", d: "Assets compiled, minified and versioned." },
  { n: "06", t: "Staging", d: "Deployed to a staging site for your review." },
  { n: "07", t: "Production", d: "One-click or automatic deploy, with rollback if needed." },
];

export const metrics = [
  { name: "Performance", score: 90, label: "90+", hint: "Speed and loading", checks: ["Images compressed, resized and lazy-loaded", "Render-blocking CSS and JS removed", "Page and browser caching enabled", "Fonts preloaded and optimised", "Fewer plugins and third-party scripts", "Fast hosting, CDN and server response"] },
  { name: "Accessibility", score: 95, label: "95+", hint: "Usable by everyone", checks: ["Text colour contrast passes", "Alt text on every meaningful image", "Forms with proper labels", "Full keyboard navigation", "Correct heading structure", "Buttons and links with clear names"] },
  { name: "Best Practices", score: 95, label: "95+", hint: "Modern, safe code", checks: ["HTTPS on every page", "No console errors", "No outdated or vulnerable libraries", "Images at the correct aspect ratio", "Security headers set", "Safe third-party scripts"] },
  { name: "SEO", score: 100, label: "100", hint: "Ready for Google", checks: ["Unique titles and meta descriptions", "Mobile-friendly layout", "XML sitemap and robots.txt", "Crawlable links and clean URLs", "Structured data (schema)", "Indexing checked in Search Console"] },
];

export const vitals = [
  { key: "LCP", val: "≤ 2.5s", name: "Largest Contentful Paint", text: "How fast the main content appears. Fixed with image optimisation, caching and faster servers." },
  { key: "INP", val: "≤ 200ms", name: "Interaction to Next Paint", text: "How quickly the page responds to clicks and taps. Fixed by trimming heavy JavaScript." },
  { key: "CLS", val: "≤ 0.1", name: "Cumulative Layout Shift", text: "How stable the layout is while loading. Fixed with sized images, fonts and ads." },
  { key: "TTFB", val: "≤ 0.8s", name: "Time to First Byte", text: "How fast the server starts responding. Fixed with page caching, a CDN and lean database queries." },
];

export const optimisations = [
  { t: "Image optimisation", d: "WebP/AVIF images, correct sizes and lazy loading." },
  { t: "Caching & CDN", d: "Page, browser and object caching, plus a CDN for global speed." },
  { t: "Lean CSS & JavaScript", d: "Minified, deferred and unused code removed." },
  { t: "Database tuning", d: "Indexes, clean tables and fewer, faster queries." },
  { t: "Mobile-first design", d: "Responsive layouts that work on every screen size." },
  { t: "Technical SEO", d: "Meta tags, XML sitemap, robots.txt and clean URLs." },
  { t: "Schema markup", d: "Structured data for rich results in Google." },
  { t: "Accessibility", d: "Contrast, alt text, keyboard navigation and labels (WCAG basics)." },
  { t: "Security headers & SSL", d: "HTTPS everywhere, security headers and hardened logins." },
  { t: "Cookie consent & privacy", d: "GDPR/CCPA-ready consent with scripts blocked until accepted." },
  { t: "Analytics & Search Console", d: "GA4 and Search Console connected so results are measurable." },
  { t: "Uptime monitoring", d: "Alerts if the site goes down, so problems are fixed fast." },
];

export const cms = [
  { t: "WordPress", d: "Block editor (Gutenberg) or classic editor, custom themes and plugins." },
  { t: "Shopify", d: "Online store admin for products, orders and discounts, with a custom Liquid theme." },
  { t: "WooCommerce", d: "Manage products, orders, coupons and payments from one dashboard." },
  { t: "Page builders", d: "Elementor and similar builders, set up so edits don't break the layout." },
  { t: "Custom fields & post types", d: "ACF and custom post types for portfolios, listings, team pages and more." },
  { t: "Headless WordPress", d: "WordPress as the backend with a fast React frontend, via the REST API." },
  { t: "Custom admin dashboards", d: "Tailored admin screens and settings pages built for your workflow." },
];

export const clientsHelped = [
  { t: "Small businesses", d: "A professional website that brings in enquiries, plus care to keep it running." },
  { t: "Agencies", d: "A reliable white-label developer for plugins, custom features and overflow work." },
  { t: "Startups & SaaS", d: "Dashboards, APIs and AI features to launch and grow your product." },
  { t: "E-commerce stores", d: "Fast WooCommerce and Shopify stores with smooth checkout and secure payments." },
];

export const techStack = [
  { g: "Languages", items: ["PHP", "JavaScript (ES6+)", "TypeScript", "Python", "SQL", "HTML5", "CSS3"] },
  { g: "Frontend", items: ["React", "Next.js", "Vue.js", "jQuery", "Tailwind CSS", "Sass", "Design systems", "Accessibility"] },
  { g: "WordPress", items: ["Plugin development", "Gutenberg blocks", "Elementor", "ACF", "Multisite", "WP REST API", "WP-CLI", "Hooks & filters"] },
  { g: "E-commerce & payments", items: ["WooCommerce", "Shopify", "Liquid", "Stripe", "Razorpay", "PayPal"] },
  { g: "Backend", items: ["REST APIs", "Node.js", "Express", "Laravel", "Composer", "SaaS architecture"] },
  { g: "Databases", items: ["MySQL", "PostgreSQL", "MongoDB", "Redis", "Firebase"] },
  { g: "AI & data", items: ["Gemini, OpenAI & Claude APIs", "Prompt engineering", "RAG", "Vector databases", "LangChain", "AI agents", "MCP servers", "n8n", "Zapier", "Make", "Claude Code", "Cursor", "CLAUDE.md / AGENTS.md", "Machine learning basics"] },
  { g: "Testing", items: ["PHPUnit", "Jest", "Playwright", "Postman"] },
  { g: "DevOps & hosting", items: ["Git", "GitHub Actions", "CI/CD", "Docker", "Linux", "Nginx", "Apache", "cPanel", "Cloudflare", "Vercel", "Netlify", "AWS basics"] },
  { g: "Build tools", items: ["npm", "Webpack", "Vite"] },
  { g: "Privacy, SEO & tracking", items: ["GDPR", "CCPA", "IAB TCF v2.3", "Google Consent Mode v2", "Google Tag Manager", "GA4", "Technical SEO"] },
  { g: "Design & work tools", items: ["Figma", "Jira", "Slack", "Notion", "Agile/Scrum"] },
];

export const whyMe = [
  { title: "Security first", text: "Sanitised input, escaped output, prepared queries and access checks are standard, not extras." },
  { title: "Clean, maintainable code", text: "Readable code that follows WordPress and PHP standards, so any developer can pick it up later." },
  { title: "Performance minded", text: "Fast pages and efficient queries, because speed affects sales and rankings." },
  { title: "Clear communication", text: "Regular updates, honest timelines and no surprises on the invoice." },
];

export const steps = [
  { title: "Discuss", text: "A free 15-minute call to understand your goal." },
  { title: "Plan & quote", text: "Scope, timeline and fixed price agreed upfront." },
  { title: "Build", text: "Progress updates and demos as I work." },
  { title: "Launch & support", text: "Tested handover with 7 days of free fixes." },
];

export const timeline = [
  { when: "Aug 2025 – Present", title: "Software Developer · Brainstorm Force, Pune", text: "Core developer on SureCookie. GDPR rights workflows, IAB TCF v2.3 and Consent Mode v2 compliance, Multisite consent forwarding, a Python audit toolkit, and React components for the @bsf/force-ui design system. Made 42+ company websites, including wpastra.com, cookie-compliant.", current: true },
  { when: "Sep 2023 – May 2025", title: "Software Developer · Hummingbird Web Solutions, Pune", text: "WP Cookie Consent plugin. Built a SaaS platform for premium features, cut load time 65–70% (Core Web Vitals 68 → 85+), fixed 75+ critical bugs, led a UI/UX revamp, and added geo-targeting and 140+ languages." },
  { when: "2019 – 2023", title: "B.Tech, Computer Science & Engineering", text: "Rajiv Gandhi College of Engineering and Research, Nagpur · CGPA 8.1" },
];

export const reviews = [
  { q: "Solid consent plugin, frequent updates and genuinely expert support", n: "mickhele" },
  { q: "Finally, cookie consent that actually works, no more fighting with GTM", n: "EntreDos" },
  { q: "In Alpha Phase and Already better than any Cookie Plugin I've Used", n: "awahl8" },
  { q: "Clean UI, Fast Updates, and Outstanding Support!", n: "ozayo" },
  { q: "Professional cookie banner software", n: "Øystein Thune" },
  { q: "Great plugin and outstanding support", n: "samuelwd" },
];

export const platforms = [
  { n: "Upwork", d: "Hourly and fixed-price projects", url: "" },
  { n: "Fiverr", d: "Ready-to-buy service packages", url: "" },
  { n: "Freelancer.com", d: "Projects from clients worldwide", url: "" },
  { n: "Contra", d: "Commission-free projects", url: "" },
  { n: "PeoplePerHour", d: "UK and Europe clients", url: "" },
  { n: "Guru", d: "Low-fee freelance marketplace", url: "" },
  { n: "Toptal", d: "Vetted senior talent network", url: "" },
  { n: "Codeable", d: "Vetted WordPress experts", url: "" },
  { n: "Truelancer", d: "Projects for Indian clients", url: "" },
  { n: "Topmate", d: "Book a 1:1 call with me", url: "" },
  { n: "LinkedIn", d: "Professional profile and network", url: site.linkedin },
  { n: "GitHub", d: "Code, plugins and open source", url: site.github },
];

export const guarantees = [
  { t: "You own 100% of the code", d: "Full source code and access handed over." },
  { t: "NDA on request", d: "Your idea and data stay confidential." },
  { t: "Milestone payments", d: "Pay as work is delivered and approved." },
  { t: "Fixed quotes", d: "No surprise costs once scope is agreed." },
  { t: "7 days free support", d: "Bug fixes after launch at no charge." },
  { t: "Reply within 24h", d: "Clear, fast communication in your time zone." },
];

export const plans = {
  hourly: { price: 15, was: 19 },
  care: { price: 79, was: 99 },
  growth: { price: 179, was: 219 },
  project: { price: 99, was: 129 },
};

export const packages = [
  { title: "Launch package", price: 299, was: 377, count: "3 services", valid: "Ready in about 2 weeks", items: ["Business website (up to 5 pages)", "On-page SEO setup", "1 month care plan", "Speed check against Core Web Vitals"] },
  { title: "Growth package", price: 499, was: 584, count: "4 services", valid: "Valid for 3 months", items: ["Business website", "Speed optimisation", "On-page SEO setup", "3 months care plan"] },
  { title: "Store package", price: 449, was: 527, count: "3 services", valid: "Ready in about 3 weeks", items: ["WooCommerce or Shopify store", "On-page SEO setup", "1 month care plan", "Payment gateway setup"] },
];

export const priceList: [string, number][] = [
  ["WordPress bug fix", 15], ["Analytics (GA4) setup", 35], ["SEO audit", 35], ["Performance audit & report", 35],
  ["Speed optimization", 49], ["Database optimization", 49], ["Code review", 49], ["Documentation & handover", 49],
  ["Privacy compliance audit", 49], ["Cookie consent & GDPR setup", 79], ["Python automation", 79], ["Security audit & hardening", 79],
  ["Malware cleanup", 79], ["Hosting & backup setup", 79], ["AI instruction files (CLAUDE.md, AGENTS.md)", 79], ["Landing page", 99],
  ["On-page SEO setup", 99], ["API integration", 99], ["CMS setup or migration", 99], ["Staging & deploy workflow", 99],
  ["PHP & library upgrade", 99], ["Technical debt audit", 99], ["Consent Mode v2 & IAB TCF", 99], ["AI-assisted dev setup", 99],
  ["Shopify theme customisation", 99], ["Custom WordPress plugin", 150], ["CI/CD pipeline setup", 149], ["Automated testing setup", 149],
  ["System design & architecture", 149], ["AI workflow automation", 149], ["AI document processing", 149], ["Shopify app integration", 149],
  ["Business website", 199], ["React dashboard or module", 199], ["AI integration", 199], ["Legacy code modernisation", 199],
  ["Frontend modernisation", 199], ["Store migration (Woo ↔ Shopify)", 199], ["AI agent or MCP server", 249], ["Shopify store setup", 249],
  ["AI chatbot for your site", 299], ["AI knowledge base (RAG)", 299], ["WooCommerce store", 349], ["SaaS platform development", 499],
];

export const sessions = [
  { kind: "Video call", meta: "15 min", title: "Free discovery call", text: "Tell me about your project and get honest advice on the best approach, timeline and cost.", price: 0, isCall: true },
  { kind: "Video call", meta: "30 min", title: "Website or code audit", text: "I review your site or code live and give you a prioritised list of fixes for speed, security and SEO.", price: 19, isCall: true },
  { kind: "Video call", meta: "60 min", title: "Technical consultation", text: "Deep-dive on architecture, plugins, Shopify, CI/CD or AI integration. Get a clear plan you can act on.", price: 39, isCall: true },
  { kind: "Priority DM", meta: "Reply in 24h", title: "Ask a quick question", text: "Stuck on a bug or a decision? Send a detailed question and get a written answer within 24 hours.", price: 9, isCall: false },
];

export const estimatorTypes: [string, number, number][] = [["Business website", 199, 499], ["Custom WordPress plugin", 150, 600], ["Shopify store", 249, 699], ["WooCommerce store", 349, 899], ["React app or dashboard", 299, 999], ["AI automation or chatbot", 149, 699], ["SaaS MVP", 999, 3000]];
export const estimatorFeatures: [string, number][] = [["SEO setup", 99], ["Speed optimisation", 49], ["AI chatbot", 199], ["Payment gateway", 79], ["Multilingual", 99], ["Privacy & cookie compliance", 79], ["CI/CD pipeline", 149], ["3 months care plan", 237]];

export const faqs = [
  { q: "What kind of projects do you take?", a: "Anything from a one-hour bug fix to a full product: websites, custom plugins, Shopify stores, React apps, backends and APIs, database work, AI features, CI/CD and security fixes." },
  { q: "Do you only work with WordPress?", a: "No. WordPress is one of my strengths, but I also build custom PHP and Python applications, React and Next.js frontends, Shopify stores, REST APIs and AI integrations." },
  { q: "Can you add AI to my existing website or app?", a: "Yes. I connect LLM APIs such as OpenAI, Claude or Gemini to build chatbots, content tools or smart search, with prompts and guardrails that keep results reliable and costs under control." },
  { q: "What is a CLAUDE.md or AGENTS.md file?", a: "A short instruction file in your code repository that tells AI coding assistants like Claude Code or Cursor how your project works: the stack, commands, coding standards and rules. A good one makes the AI write code that fits your project." },
  { q: "Can you make my website legally compliant?", a: "Yes. I implement the technical side of GDPR, CCPA, India's DPDP Act, cookie laws and accessibility rules like WCAG and the ADA. For legal advice on your specific business, also consult a lawyer." },
  { q: "Will my website score well on Google PageSpeed?", a: "That is the goal on every project. I aim for 90+ in Performance and high scores in Accessibility, Best Practices and SEO, and I share the Lighthouse report with you. Heavy third-party scripts or slow hosting can limit scores, and I will tell you upfront if that is the case." },
  { q: "How do you keep my code secure?", a: "I follow secure coding practices on every project: validating and sanitising input, escaping output, nonces and capability checks, prepared database queries and least-privilege access." },
  { q: "How do payments work?", a: "Hourly work is billed weekly. Fixed-price projects are paid in milestones. I accept payment through Razorpay (UPI and cards), Upwork, PayPal, Wise or bank transfer." },
  { q: "Do you work with agencies?", a: "Yes. I work as a white-label developer for agencies, under NDA where needed." },
];

export const blogPosts = [
  { c: "Privacy", h: "How to make your WordPress site GDPR-compliant", d: "Cookie banners, script blocking and consent logs explained in plain English.", t: "6 min" },
  { c: "Privacy", h: "Google Consent Mode v2: what it is and how to set it up", d: "Keep Google Ads and Analytics working within EU rules.", t: "5 min" },
  { c: "Performance", h: "How I cut a plugin's load time by 65–70%", d: "The exact steps behind a Core Web Vitals jump from 68 to 85+.", t: "8 min" },
  { c: "AI", h: "CLAUDE.md and AGENTS.md: teaching AI to code your way", d: "Instruction files that make AI coding assistants follow your standards.", t: "6 min" },
  { c: "E-commerce", h: "WooCommerce vs Shopify: which should you choose?", d: "Costs, flexibility and maintenance compared for small businesses.", t: "7 min" },
  { c: "AI", h: "5 AI automations that save small businesses hours every week", d: "Lead sorting, email drafting, document processing and more.", t: "6 min" },
];

export const impact = [
  { v: "30,000+", l: "SureCookie installs" },
  { v: "4.9 ★", l: "WordPress.org, 26 reviews" },
  { v: "7-figure", l: "INR launch revenue in 25 days", hl: true },
  { v: "68 → 85+", l: "Core Web Vitals lift", hl: true },
  { v: "1,000+", l: "new customers in a month" },
  { v: "42+", l: "company sites made compliant" },
  { v: "75+", l: "critical bugs resolved" },
  { v: "140+", l: "languages supported" },
];

export const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
export const wasPrice = (n: number) => Math.round(n / 0.8);

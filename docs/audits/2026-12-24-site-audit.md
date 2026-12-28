# 5kmvp Website and Repository Audit

**Audit date:** 2026-12-24  
**Repository:** https://github.com/Moobechikanda/5kmvp  
**Production site:** https://5kmvp.com  
**Scope:** Public-site inspection and read-only GitHub source inspection. No deployment, DNS, Search Console, Analytics, Semrush, or authenticated account access was performed.

## Executive assessment

5kmvp has a usable static publishing foundation and should not be rebuilt. The repository's active build appears to be Eleventy 3.1.6 with Nunjucks, Markdown, Tailwind CSS, and Pagefind. The root also contains leftover Astro configuration and a Supabase migration, which create architectural ambiguity. The public site has useful evergreen content and navigation, but its content strategy currently leans heavily toward broad listicles with generic product descriptions and limited visible first-hand evaluation.

**Recommendation:** Preserve 5kmvp as the existing publishing property while building a separate AI growth-engine application. Do not pivot the domain based only on a public-site inspection. First collect Search Console, Analytics, backlink, keyword, conversion, and cost data, then run controlled niche experiments.

## Repository findings

- Default branch: `main`.
- Repository is public.
- Latest repository metadata showed a July 2026 push; confirm current branch activity before deployment.
- Root contains `package.json`, `eleventy.config.js`, `src/`, `_site/`, `vercel.json`, `astro.config.mjs`, and `supabase/migrations/`.
- `package.json` defines Eleventy 3.1.6, Tailwind CSS, Markdown-It and Pagefind.
- Build command: `npm run build`; postbuild runs Pagefind.
- Eleventy input is `src`; output is `_site`.
- Articles are stored in `src/content/posts/*.md`.
- The article directory contains 27 Markdown files, including 2024 and 2026 material.
- Seven categories are configured in `src/_data/categories.json`.
- `src/_data/site.json` declares the canonical site URL as `https://5kmvp.com`.
- `src/robots.txt` allows crawling and points to `https://5kmvp.com/sitemap.xml`.
- Sitemap index is split into pages, posts and categories.
- `vercel.json` sets `npm run build` and `_site` as output, and includes historical redirects.
- No `.github/workflows/` files were present in the inspected repository tree.
- `README.md` describes a different/older content path (`src/content/articles/`) and front matter than the active collection implementation (`src/content/posts/`). Documentation is stale.
- `astro.config.mjs` is present but the package scripts shown are Eleventy scripts and the package manifest does not declare Astro dependencies. Treat this as a likely leftover, not an active application.
- A Supabase migration defines categories, authors, articles, tools and FAQs, but the inspected publishing implementation uses Markdown files. The migration's authenticated write policies use broad `USING (true)` / `WITH CHECK (true)` rules. Do not connect this database to production or rely on these policies without a proper authorization review.
- `src/_data/authors.json` contains a website value pointing to `https://solopreneurtools.com`, while site configuration and canonical URLs use 5kmvp. Review and correct author identity metadata.
- `src/_layouts/base.njk` sets Open Graph type to `article` globally and hardcodes an Open Graph URL prefix. Review social metadata and ensure canonical, OG and sitemap URLs all use one host.
- The site uses a third-party Lucide script from unpkg on every page. Consider pinning a version and self-hosting/bundling for supply-chain stability and performance.

## Public-site findings

### Positive foundations

- Homepage clearly communicates a solopreneur-tools proposition.
- Navigation exposes tools, reviews, comparisons, guides, categories and search.
- Articles use a consistent static HTML layout.
- Article pages have title, description, date, category, author and table of contents in inspected examples.
- Internal links connect related topics.
- Affiliate disclosure is included through the article shell.
- Article, organization and breadcrumb JSON-LD are generated.
- RSS and sitemap endpoints are configured in source.

### Content and editorial risks

- Search-visible article inventory contains 2024 reviews alongside 2026 guides. Older reviews should be rechecked for product existence, pricing, features, affiliate links and current relevance.
- Several recent articles use broad listicle formats and similar introductory language.
- Product descriptions often make general claims without showing a reproducible evaluation method, original screenshots, test notes or measured comparisons.
- Some pricing statements are vague (for example, "free + paid" or "affordable paid plans") and need dated, source-backed verification.
- The homepage/search-visible content includes rankings and numeric scores for tools, but the methodology and data provenance need to be clearly explained. Do not present scores as independent or data-derived unless reproducible evidence exists.
- Market-demand claims and statistics need primary sources, dates, geography and clear methodology.
- Some internal links and slugs should be checked against actual built routes. A sample Markdown article links to a project-management and tool URL that may not match the current canonical route.
- Review and comparison pages should distinguish editorial judgement, public user sentiment, affiliate relationships and firsthand testing.
- Affiliate disclosure should be prominent near commercial recommendations and comply with the relevant affiliate programme and consumer-protection rules.

### Domain and indexing checks still required

The public web inspection returned differing homepage representations for www and apex hostnames. This may reflect crawler cache/index differences; it is not enough to conclude that DNS or redirects are broken.

Run authenticated/technical checks for:
1. HTTP status and redirect chain for http, https, www and apex.
2. One preferred canonical host and permanent redirects from all variants.
3. Canonical tags on homepage, category pages and articles.
4. Sitemap accessibility, XML validity, lastmod correctness and canonical consistency.
5. robots.txt accessibility and directives.
6. Google Search Console indexed pages, excluded pages, crawl stats and manual actions.
7. Search Console performance by page/query/country/device over 3, 6 and 16 months.
8. Analytics traffic, engagement, affiliate outbound clicks and conversions.
9. PageSpeed/Lighthouse and Core Web Vitals using field data where available.
10. Broken links, redirect chains, image dimensions, alt text and structured-data validation.

## Priority remediation backlog

### P0 — Establish the truth before changing strategy

- Connect Google Search Console and Google Analytics using read-only OAuth.
- Export Semrush Site Audit and backlink/keyword reports, or connect supported APIs.
- Confirm preferred domain and redirect behaviour.
- Run the current build and verify deployment settings.
- Create a route inventory from the built site and validate all internal links.
- Record baseline organic impressions, clicks, clicks to affiliate merchants and revenue.

### P1 — Repair repository hygiene and publishing reliability

- Update README to reflect the real Eleventy project.
- Remove or clearly archive unused Astro configuration only after confirming no deployment depends on it.
- Review the unused Supabase migration; do not deploy it as-is.
- Add CI for dependency install, production build, link checking, HTML checks and sitemap validation.
- Stop committing generated `_site/` output if deployment builds it from source; verify hosting configuration before changing.
- Add front matter schema validation and automated article metadata checks.
- Verify affiliate disclosure, author details, canonical and Open Graph metadata.
- Create a safe content publishing adapter that writes Markdown to a branch and opens a pull request.

### P2 — Improve content usefulness and conversion

- Prioritise updating 2024 reviews and high-impression pages before mass-producing new posts.
- Add transparent evaluation methodology and dated product/pricing sources.
- Add first-hand test evidence, screenshots, decision matrices and limitations where available.
- Remove unsupported rankings and unverifiable scores or publish their reproducible methodology.
- Build focused topic clusters with deliberate internal links.
- Add clear affiliate disclosure near links and product recommendations.
- Track affiliate outbound clicks and conversion outcomes.

## Strategic recommendation

Do not make 5kmvp publish unrelated topics across one domain merely to test niches. Google's people-first guidance emphasises a clear site purpose; scaled, unoriginal content across many topics can become scaled-content abuse.

The growth engine should research many niches in parallel but publish controlled tests only within coherent properties:

- Keep 5kmvp focused on solopreneur / independent-business software and adjacent operational problems while its data is evaluated.
- Evaluate at least 5–10 candidate niches in the research engine.
- Select 2–3 promising, commercially distinct hypotheses for controlled validation.
- Use separate test properties (separate domains or clearly separate properties) for unrelated niches, rather than mixing them into 5kmvp.
- Where niches are adjacent and serve the same audience, test them as clearly bounded topical clusters on 5kmvp.
- Limit initial tests to a small number of high-quality pages per hypothesis; require original value and real evidence.
- Compare demand, competition, topical authority requirements, affiliate economics, audience response and acquisition cost.
- Require sufficient observation time and data before pivot decisions; never treat a handful of impressions as proof of success or failure.
- Keep domain migration, rebranding and irreversible redirects behind explicit owner approval.

## Limitations

This was a public-site and source-code review, not a full technical crawl or authenticated SEO audit. No Search Console, Analytics, Semrush account, hosting dashboard, DNS provider or affiliate network was accessed. No production files were changed and no site deployment was triggered.

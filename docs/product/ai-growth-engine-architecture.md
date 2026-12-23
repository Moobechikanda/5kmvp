# 5kmvp AI Growth Engine — Product and Architecture Blueprint

**Status:** Initial architecture proposal  
**Date:** 2026-12-24

## Product objective

Build an autonomous, evidence-led growth operating system for affiliate/content properties. It researches market opportunities, ingests the owner's courses and editorial knowledge, plans content, writes and validates articles, repairs safe technical SEO issues, manages ethical link acquisition, publishes through GitHub and learns from traffic and affiliate outcomes.

This is not a one-shot AI article generator. It is a workflow platform with durable records, source provenance, quality gates, permissions, audit logs and human escalation.

## Repository strategy

Use two repositories:

1. `Moobechikanda/5kmvp` — existing production website. Preserve its Eleventy architecture and Markdown publishing contract.
2. `Moobechikanda/5kmvp-ai-growth-engine` — new private application repository, to be created by the owner in GitHub. The connected GitHub tools available during this audit can inspect and write existing repositories/branches but do not expose a create-repository operation. Once the empty private repository exists and is accessible, build the application there.

Do not place the application runtime inside the production website repository. Integrate through GitHub App/OAuth with scoped permissions and content pull requests.

## Multi-niche validation strategy

The system must research multiple candidate niches in parallel, but must not scatter unrelated topics across one domain.

### Candidate pipeline

1. Discover candidate niches from search demand, communities, product directories, trend signals, affiliate programmes, customer problems and competitor gaps.
2. Create an evidence-backed niche dossier for each candidate.
3. Score each candidate across demand, trend, competition, ability to rank, commercial intent, affiliate availability, commission economics, audience pain, content differentiation, product access, expertise/experience requirements and operational cost.
4. Record evidence URLs, dates, geography, data quality, confidence and assumptions.
5. Select 2–3 hypotheses for controlled validation.
6. Publish small, high-quality test clusters on appropriate properties. Use 5kmvp for its existing solopreneur/independent-business audience and adjacent topics; use separate domains/properties for unrelated niches.
7. Measure Search Console impressions/clicks, analytics engagement, email signups, outbound affiliate clicks, conversions, revenue and cost.
8. Compare results against pre-registered decision thresholds and confidence requirements.
9. Recommend continue, narrow/refocus, expand or pivot. Strategic domain/brand changes require owner approval.

Do not automatically pivot based on short-term ranking fluctuations or tiny samples. Do not create doorway sites or mass-produced low-value niche pages.

## Core modules

- Control plane / orchestrator: schedules work, assigns agents, tracks state, handles retries, budgets and approvals.
- Knowledge ingestion: course PDFs, slides, documents, transcripts, audio/video transcripts and notes; OCR/transcription; chunking; embeddings; citations to original material; permissions and deletion.
- Market intelligence: niche discovery, audience problem research, competitor and SERP analysis, opportunity scoring and evidence provenance.
- Research connectors: compliant search APIs, official platform APIs, permitted public pages, directories and product documentation.
- SEO intelligence: Search Console, Analytics, Semrush exports/API where subscription permits, keyword clusters, site audits, rank and backlink monitoring.
- Editorial planning: briefs, search intent, content clusters, cannibalisation checks, update-vs-new decisions.
- Writing and evidence: original drafting grounded in research and course knowledge, citations, claim verification, source freshness and firsthand-experience flags.
- Media workflow: image briefs, user-supplied images, licensed/generated images, screenshot requests, image compression, descriptive alt text and captions.
- Quality gates: factual, editorial, originality, search-intent, affiliate, technical, accessibility, source and policy checks.
- Publishing adapter: write Markdown/front matter compatible with Eleventy; create a branch and PR; build preview; merge/publish only after policy and quality gates.
- Technical SEO repair: crawl, issue classification, code fix branches, tests, preview validation, rollback and post-fix audit.
- Link acquisition CRM: prospect research, relevance checks, contact provenance, personalised outreach drafts, opt-out/suppression, response tracking and earned-link verification. No automated comment spam, paid-link schemes or fabricated outreach.
- Analytics and learning: connect content IDs to rankings, traffic, affiliate clicks, conversions, revenue and operating cost; recommend refreshes and strategy changes.
- Account connections: OAuth/API first; encrypted secret storage only where needed; scoped tokens; audit logs; 2FA/CAPTCHA human handoff; no credential sharing in chat.

## Suggested initial stack

- Backend: Python + FastAPI.
- Frontend: Next.js.
- Database: PostgreSQL with pgvector.
- Jobs: Redis + Celery or an equivalent durable job queue.
- Object storage: S3-compatible storage for course files and generated media.
- Model gateway: provider-agnostic LLM adapter with budgets and model routing.
- Browser automation: isolated Playwright workers only where permitted and only after API availability is assessed.
- Deployment: separate application hosting, independent from the static website.
- Integrations: GitHub App, Google OAuth, Semrush where supported, search provider, affiliate APIs and approved outreach email provider.

This is a starting proposal, not a commitment to expensive infrastructure. Select providers after measuring API pricing, rate limits, geography and expected workload.

## Publication policy

Default operating mode: autonomous preparation and publication only when every mandatory gate passes.

Hard gates:
- No unsupported material factual claims.
- No fabricated firsthand testing, quotes, screenshots, ratings, customer experiences or statistics.
- No plagiarism or close paraphrase of competitor content.
- No source-less claims about prices, features, legal/financial/health matters or product availability.
- Required affiliate disclosure and link attributes.
- Valid metadata, canonical, image alt text and internal links.
- Build and route checks pass.
- Content offers original utility beyond summarising search results.
- No unresolved high-severity policy, safety or rights issue.

Escalate for human review when firsthand testing is required, source conflicts remain, claims are uncertain, images/licensing are unclear, affiliate terms are unknown, quality thresholds fail or changes affect URLs/indexing.

## Autonomy and safety boundaries

Allowed autonomously after validation:
- Research and create briefs.
- Draft and revise articles.
- Publish content that passes all gates.
- Add safe metadata and descriptive alt text.
- Repair low-risk technical issues in branches.
- Create outreach prospect lists and draft personalised pitches.
- Refresh articles based on evidence.
- Pause content production when quality or budget limits are reached.

Owner approval required:
- Domain or brand pivot.
- New domain purchases.
- Bulk URL changes, redirects, deletion or noindex changes.
- Spending, subscriptions, paid links or paid placements.
- Sending bulk external outreach or making claims on the owner's behalf.
- Changes to account security, credentials or permissions.
- Publishing material requiring firsthand experience the owner has not supplied.

## Initial milestones

1. Read-only integration and baseline measurement.
2. Course knowledge base and source provenance.
3. Multi-niche research and opportunity scoring.
4. Content briefs and article generation.
5. Quality gates and Eleventy-compatible GitHub publishing.
6. Search Console/Analytics and Semrush audit ingestion.
7. Safe technical SEO fixes and verification.
8. Link opportunity research and outreach CRM.
9. Performance feedback and controlled niche experiments.

## Acceptance criteria for first usable release

- Owner can sign in securely.
- Owner can upload course documents and retrieve cited passages.
- System can ingest current 5kmvp article inventory and avoid duplicate/cannibalising topics.
- System can research and score multiple niche hypotheses with evidence.
- System can produce a complete article brief and draft with source records.
- Article output passes a strict automated checklist and is saved as a branch/PR in the existing website repository.
- CI builds the Eleventy website and validates metadata, routes and links.
- No article is auto-published when a mandatory gate fails.
- All actions, model calls, sources, costs and publication decisions are logged.

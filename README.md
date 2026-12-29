> **READ THIS LICENSE BEFORE COPYING, USING, OR MODIFYING ANY MATERIAL.** This repository's owner-controlled original content is proprietary and **All Rights Reserved**. There is no permission to copy, modify, distribute, or reuse it without prior written authorization, subject to existing third-party rights, any prior valid licenses, GitHub's Terms, and applicable law. See [LICENSE](LICENSE).

# Pooja Kiran Portfolio Website

Pooja Kiran's professional portfolio, built with Next.js, React and TypeScript and published on [GitHub Pages](https://poojakira.github.io/Pooja_Kiran_Portfolio_Website/).

## Content and identity

The public headline is **Security Product Management | AI Security, Identity & Access Management (IAM) | Architecture & Product Decisions**. It describes professional focus, not a current or previously held Product Manager title. Employment titles remain unchanged. The approved primary PDF retains its original headline and bytes until the owner approves a replacement. The PDF also retains an earlier IOSR co-author label. The [publisher article](https://www.iosrjournals.org/iosr-jce/papers/Vol25-issue4/Ser-1/A2504010108.pdf) lists Pooja Kiran as sole author.

Professional claims are in `src/data/resume.ts` and `src/components/Portfolio.tsx`. Three capability groups introduce six attributed outcomes. All four product decisions are visible before the technical disclosures. One outcome is partner-verified: the Cerberus founder confirmed it in writing. Five are candidate-reported and have no published records behind them. Test counts are kept with each product's evidence and are not presented as professional outcomes.

Five case studies distinguish professional delivery, independent engineering, academic work and research.

| Case study | Evidence status |
| --- | --- |
| Partner co-development: Cerberus × MCP Agent Security Gateway | Partner-verified identity attribution and replay results; detector effectiveness and production use not assessed |
| AI agent security gateway | Local simulation with synthetic identities and connector receipts. No tenant or production deployment |
| Customer discovery: Honeywell Aerospace × ASU externship | Candidate-reported; course structure matches the syllabus; the $120,000 figure is a proposal only |
| Security governance: EPS Research | Role is public; research is unpublished and not described |
| Delivery: Private Company (Confidential Employer) | Candidate-reported; employer kept confidential |

The degree is shown as **Master of Science in Information Technology**, Arizona State University, Aug 2024 – May 2026. Security coursework and credentials are listed separately from the degree title.

## Primary resume

| Resume | Role |
| --- | --- |
| [Product Management, AI Security & Partner Enablement](https://poojakira.github.io/Pooja_Kiran_Portfolio_Website/Pooja_Kiran_Product_Manager_Resume.pdf) | Primary |

The manifest selects one current two-page PDF. Historical resumes remain in Git history. `resume/public-resumes.json` pins each approved PDF by SHA-256 and lists the phrases and links it must contain. `scripts/verify_resume_pdfs.py` rejects a security-specialization degree title, an abbreviated degree, the retired squad count, a cost figure without proposal context, budget/revenue/savings wording, and (through the `CONFIDENTIAL_TERMS` repository secret) the confidential employer name.

## Security products

The four independent product records cover agent tool authorization, cloud identity review, model artifact inspection and synthetic investigation. Their November 18, 2026 verification records identify exact reviewed candidates, immutable manifests and limitations in [the evidence pins](docs/project_evidence.json): MCP 834 passed, IAM 272 passed / 3 skipped, HF 317 passed / 3 skipped plus 6 separate native subtests, and Aegis 332 passed. Each remains **PARTIAL**. None is represented as merged main, a commercial release or a hosted application. Tests and coverage measure repository verification scope, not customer adoption or business impact.

Interactive architecture walkthroughs run locally in the browser. They do not call project backends or report live security events.

## Development and verification

Use Node.js 22, matching the GitHub Actions workflows, and Python 3 for the repository checks. `verify_resume_pdfs.py` also needs poppler (`pdftotext`, `pdfinfo`).

```bash
npm ci
npm run dev
```

The development server uses the root path. Run the following checks before publishing:

```bash
npm run typecheck
npm run build
python3 scripts/security_scan.py
python3 scripts/verify_recruiter_claims.py
python3 scripts/verify_resume_pdfs.py
python3 -m pip install ruff==0.8.4
python3 -m ruff check scripts
python3 -m ruff format --check scripts
```

On Windows, `py scripts/security_scan.py` is an alternative if Python is installed through the Python launcher. A successful command only establishes the scope it checks; type checking and a production build do not replace browser checks for navigation, layout, keyboard access, reduced motion, WebGL failure, resume downloads, and external links. This README does not assert that a particular commit has passed those checks.

## Deployment

`npm run build` produces `out/` with the production base path `/Pooja_Kiran_Portfolio_Website`. Preview the exported files at that path when checking production URLs; serving them only at `/` will not reproduce the deployed asset paths.

[Deploy portfolio to GitHub Pages](.github/workflows/deploy-pages.yml) runs on pushes to `main` and supports manual dispatch on that branch. Its build waits for Security Hygiene, resume verification, documentation integrity and poster synchronization. It runs `npm ci`, audits dependencies at moderate severity, verifies claims, type-checks and builds. It records the triggering SHA in [build provenance](https://poojakira.github.io/Pooja_Kiran_Portfolio_Website/build-provenance.json) and compares the entire exported PDF set against the approved manifest before uploading.

Deployment precedes browser acceptance. Check the live SHA first, then inspect the Chromium, Firefox and WebKit results across eight widths in [live acceptance](audit/live_portfolio.py). A failed check can leave the new site live. Compare the deployed SHA with the last accepted revision and revert through a reviewed change if needed. Standalone CI runs separately.

The case study navigation draws directly from [the claim source](src/data/resume.ts). Follow each question to see the role, decision, result and limitations. The approved PDF stays unchanged pending review of its earlier headline and publication credit.

## Security and configuration

This is a public static export with no login handlers, API routes, upload endpoints, or server-side authorization controls. React renders the tracked content as text. Local illustrations are not security enforcement services.

No owner API key or paid service is required. Never embed secrets in `src/`, `public/`, or `NEXT_PUBLIC_*` variables. Keep local `.env` files untracked; safe example templates may contain empty values or explicit placeholders only. If a future integration needs credentials, use your own environment or deployment secret store and keep secret-bearing operations off the public client.

Never commit tokens, cloud access keys, private keys, or populated credential files. If a credential is exposed, revoke or rotate it at the provider before removing it from files and reachable Git history. Removing a value from Git does not revoke it. The Security Hygiene workflow scans tracked files and reachable history for selected credential patterns without printing matched values; this does not guarantee detection of every secret format.

External links opened in a new tab use restrictive relationship attributes. A meta Content Security Policy provides the restrictions supported by this static host; response headers and platform-level controls are governed by GitHub Pages. Dependabot checks npm and GitHub Actions dependencies. Dependency advisories and workflow results should be reviewed for the current commit, rather than inferred from historical audit notes.


## Historical evidence: October 14, 2026 records (superseded for display)

The October resume/portfolio source cited MCP Gateway **782 passing Python 3.12 CI tests at 81.93% coverage from the same October 10, 2026 UTC run**, AWS Agent Identity Guard **247 collected / 244 passed / 3 skipped**, and HF Model Provenance Scanner **260 passed / 1 skipped at 75.67% coverage**. Those results are historical; the active résumé and project descriptions use the November 18 evidence pins above. These are bounded repository verification results, not customer-deployment or universal security-effectiveness claims.

The three October PNGs were historically synchronized from immutable source snapshots. They have been retired from the active website. The four November candidate SVG panels are verified against the [current source manifest](docs/poster_sources.json) by read-only `Poster Source Sync` CI.

The primary resume is the only PDF in the active deployment. Historical engineering figures remain attached to the cited candidate commits.


## Recruiter evidence paths

- **MCP application-security case study:** https://github.com/poojakira/mcp-agent-security-gateway/blob/main/docs/APPSEC_CASE_STUDY.md
- **MCP white-box AppSec assessment:** https://github.com/poojakira/mcp-agent-security-gateway/blob/main/docs/APPSEC_ASSESSMENT_2026-10-05.md
- **Dataset API white-box AppSec assessment:** https://github.com/poojakira/dataset-poisoning-detector/blob/main/docs/APPSEC_ASSESSMENT_2026-10-05.md
- **MCP 60-second recruiter demo guide:** https://github.com/poojakira/mcp-agent-security-gateway/blob/main/docs/RECRUITER_DEMO_60S.md

These are owner-authorized, repository-backed assessments and demo instructions. The 60-second demo guide is Markdown text, not a recorded video. They are not presented as independent third-party penetration tests.


The ASU Generative AI learning-assistant initiative is presented as student participation, separate from employment and research appointments.

## Recruiting evidence audit (2026-10-09)

See [the bounded recruiting evidence audit](docs/RECRUITER_EVIDENCE_AUDIT_2026-10-09.md) for current dated verification, test-scope limitations and unsupported impact claims.


Maintenance checks and their limits are recorded in [the October 9 fix verification](docs/FIX_VERIFICATION_2026-10-09.md).

## Source-backed poster evidence

The [October 14 historical poster alignment](docs/POSTER_EVIDENCE_ALIGNMENT_2026-10-14.md) records the superseded graphics. The [current source manifest](docs/poster_sources.json) identifies the four archived November candidate SVGs. The [October 9 archived alignment](docs/POSTER_EVIDENCE_ALIGNMENT_2026-10-09.md) documents earlier snapshots. Both are dated and neither establishes current-HEAD production effectiveness.

## October 11, 2026 evidence reconciliation

The previous resume and recruiter view cited a **752-pass gateway Docker CI snapshot** and an **81.91% coverage result from another earlier run**. The October source cited the October 10 GitHub Actions [gateway Python 3.12 run](https://github.com/poojakira/mcp-agent-security-gateway/actions/runs/38012954359) completed with **782 passed and 81.93% coverage**. Do not combine these two test/coverage results as one run; the October resume was tied to that dated snapshot, not the current public resume. In the same audit, [IAM CI](https://github.com/poojakira/aws-agent-identity-guard/actions/runs/38009457205) reported **244 passed / 3 skipped**, and [HF CI](https://github.com/poojakira/hf-model-provenance-scanner/actions/runs/38002138828) reported **260 passed / 1 skipped / 6 subtests** at **75.67% coverage**. Archived historical poster snapshots keep their original run/commit anchors; the portfolio retains the four November candidate SVG panels as archival evidence, while the main project cards use interactive architecture explorers; see the current source manifest.

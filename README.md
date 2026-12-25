> **READ THIS LICENSE BEFORE COPYING, USING, OR MODIFYING ANY MATERIAL.** This repository's owner-controlled original content is proprietary and **All Rights Reserved**. There is no permission to copy, modify, distribute, or reuse it without prior written authorization, subject to existing third-party rights, any prior valid licenses, GitHub's Terms, and applicable law. See [LICENSE](LICENSE).

# Pooja Kiran Portfolio Website

Pooja Kiran's canonical technical program management, engineering and AI research portfolio, built with Next.js, React, TypeScript, and an on-demand Three.js environment. The canonical public URL is [GitHub Pages](https://poojakira.github.io/Pooja_Kiran_Portfolio_Website/); other dashboard or preview sites are supporting evidence surfaces, not alternate professional homepages.

## Content and identity

Experience spans 5+ years of combined software engineering, technical program delivery and applied research since January 2021, including 3+ years of full-time professional experience and one year as a Technical Program Manager. Overlapping roles are not added together. The homepage presents Technical Program Manager, Security & AI as the primary professional identity, links directly to the approved Security TPM resume, and highlights the owner's reported >92% on-time milestone delivery and 30% defect-escape reduction at a private company (confidential employer). A professional case study explains the scope and the owner's contributions. The independent engineering section features three selected projects and retains the fourth project and 1,755 passing individual tests across four reviewed candidates in an expandable evidence section. The [engineering evidence register](docs/ENGINEERING_EVIDENCE.md) distinguishes reviewed candidate metrics from hosted default-branch verification.

The master's degree is **M.S. in Information Technology**, without a security specialization. The Experience section presents two full-time roles at a private company (confidential employer), part-time ASU employment, short-term collaboration, and a separately labeled Honeywell Aerospace × ASU Technology Innovation Lab externship. The externship supplies cost-planning evidence through a $120,000 proposed implementation plan, not an approved budget or actual expenditure. Independent engineering and volunteer research are presented separately from employment. Grades are omitted from the web education cards; approved resume PDFs remain unchanged.

The public resume choices are [Technical Program Manager](https://poojakira.github.io/Pooja_Kiran_Portfolio_Website/Pooja_Kiran_TPM_Resume.pdf), [Security Technical Program Manager](https://poojakira.github.io/Pooja_Kiran_Portfolio_Website/Pooja_Kiran_Security_TPM_Resume.pdf), [Research Program Manager](https://poojakira.github.io/Pooja_Kiran_Portfolio_Website/Pooja_Kiran_Research_Program_Manager_Resume.pdf), and [Detailed Technical Program Manager](https://poojakira.github.io/Pooja_Kiran_Portfolio_Website/Pooja_Kiran_TPM_Expanded_Resume.pdf). The two superseded PDFs have been removed from the deployed public directory; historical Git records remain intact. The four owner-selected two-page leadership PDFs use the anonymized employer label Private Company (Confidential Employer); `resume/public-resumes.json` pins their SHA-256 digests and `src/data/resume.ts` preserves their download links.

The four independent project records cover **Agent → Tool**, **Identity → Authority**, **Artifact → Runtime**, and **Telemetry → Investigation**. Their November 18, 2026 verification records identify exact reviewed candidates, immutable manifests and limitations in [the evidence pins](docs/project_evidence.json). The reviewed local candidate results are MCP 834 passed, IAM 272 passed / 3 skipped, HF 317 passed / 3 skipped plus 6 separate native subtests, and Aegis 332 passed. Each candidate remains **PARTIAL**; none is represented as merged main, a production release or a public hosted full application. HF independent security closure remains blocked; Aegis hosted CI was unverified in the original November record; the separate [December 1 hosted regression](https://github.com/poojakira/Pooja_Kiran_Portfolio_Website/actions/runs/46730578320) reproduced 332 passing tests at 82.47% coverage.

Project descriptions combine Google XYZ's concrete outcome/measurement/action structure with STAR's engineering challenge and action context. Tests and coverage measure repository verification scope, not field effectiveness, customer adoption or business impact. Existing project development dates and release boundaries are preserved; professional experience is aligned with the owner's current resume. The project presentation preserves four interactive, keyboard-accessible architecture explorers with six documented stages each inside expandable technical case studies. The November 18 reviewed-candidate SVGs remain archived evidence assets and are not displayed in the project cards. Their byte identity is still checked against the source manifest. Free-CPU notebooks run constrained actual-engine fixtures; committed cells executed locally, while hosted Colab execution remains unverified.

`public/pooja-portrait.webp` is the supplied portrait and the current social-share image. The obsolete role-labelled share cards and their automatic rendering workflow have been retired. The scene does not replace Pooja's identity with an invented character.

## Two ways to explore

- **Recruiter view:** direct Security TPM resume and contact links, a professional delivery case study, five selected experience entries, and concise education and research. Other approved resumes remain available in a disclosure.
- **Architecture explorers:** select documented input, decision, execution and evidence stages with native controls. These are educational walkthroughs of the actual documented designs, not running backend engines or fabricated telemetry.

Interactive gateway, identity, artifact and investigation architecture walkthroughs run locally in the browser. They do not call project backends, inspect uploaded artifacts, run live security scans or report live security events. Source architecture and verification reports are linked for actual implementation details.

## Development and verification

Use Node.js 22, matching the GitHub Actions workflows, and Python 3 for the repository security scan.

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
python3 -m pip install ruff==0.8.4
python3 -m ruff check scripts
python3 -m ruff format --check scripts
```

On Windows, `py scripts/security_scan.py` is an alternative if Python is installed through the Python launcher. A successful command only establishes the scope it checks; type checking and a production build do not replace browser checks for navigation, layout, keyboard access, reduced motion, WebGL failure, resume downloads, and external links. This README does not assert that a particular commit has passed those checks.

## Deployment

`npm run build` produces `out/` with the production base path `/Pooja_Kiran_Portfolio_Website`. Preview the exported files at that path when checking production URLs; serving them only at `/` will not reproduce the deployed asset paths.

`.github/workflows/deploy-pages.yml` builds and deploys pushes to `main` through GitHub Pages. CI, Security Hygiene, and Documentation Integrity run independently. The deployment workflow does not wait for every independent workflow, so check the actual run results for the commit before describing a release as verified. Repository Actions and the published URL provide the current deployment state.

## Security and configuration

This is a public static export with no login handlers, API routes, upload endpoints, or server-side authorization controls. React renders the tracked content as text. Local illustrations are not security enforcement services.

No owner API key or paid service is required. Never embed secrets in `src/`, `public/`, or `NEXT_PUBLIC_*` variables. Keep local `.env` files untracked; safe example templates may contain empty values or explicit placeholders only. If a future integration needs credentials, use your own environment or deployment secret store and keep secret-bearing operations off the public client.

Never commit tokens, cloud access keys, private keys, or populated credential files. If a credential is exposed, revoke or rotate it at the provider before removing it from files and reachable Git history. Removing a value from Git does not revoke it. The Security Hygiene workflow scans tracked files and reachable history for selected credential patterns without printing matched values; this does not guarantee detection of every secret format.

External links opened in a new tab use restrictive relationship attributes. A meta Content Security Policy provides the restrictions supported by this static host; response headers and platform-level controls are governed by GitHub Pages. Dependabot checks npm and GitHub Actions dependencies. Dependency advisories and workflow results should be reviewed for the current commit, rather than inferred from historical audit notes.


## Historical evidence — October 14 records (superseded for display), 2026 UTC

The October resume/portfolio source cited MCP Gateway **782 passing Python 3.12 CI tests at 81.93% coverage from the same October 10, 2026 UTC run**, AWS Agent Identity Guard **247 collected / 244 passed / 3 skipped**, and HF Model Provenance Scanner **260 passed / 1 skipped at 75.67% coverage**. Those results are historical; the active résumé and project descriptions use the November 18 evidence pins above. These are bounded repository verification results, not customer-deployment or universal security-effectiveness claims.

The three October PNGs were historically synchronized from immutable source snapshots. They have been retired from the active website. The four November candidate SVG panels are verified against the [current source manifest](docs/poster_sources.json) by read-only `Poster Source Sync` CI.

The four active two-page PDFs are the owner-selected December 1 leadership resumes with the employer name anonymized on December 12, 2026. The read-only workflow checks SHA-256 byte identity, extracted text, employment history, clickable evidence links, page count, margins and November candidate metrics. The former generator is now a read-only hash verifier, so it cannot replace approved PDFs. Employment outcome figures are owner-reported, not independently audited. Older LaTeX sources remain archival records; only the four approved PDFs are deployed.


## Recruiter evidence paths

- **MCP application-security case study:** https://github.com/poojakira/mcp-agent-security-gateway/blob/main/docs/APPSEC_CASE_STUDY.md
- **MCP white-box AppSec assessment:** https://github.com/poojakira/mcp-agent-security-gateway/blob/main/docs/APPSEC_ASSESSMENT_2026-10-05.md
- **Dataset API white-box AppSec assessment:** https://github.com/poojakira/dataset-poisoning-detector/blob/main/docs/APPSEC_ASSESSMENT_2026-10-05.md
- **MCP 60-second recruiter demo guide:** https://github.com/poojakira/mcp-agent-security-gateway/blob/main/docs/RECRUITER_DEMO_60S.md

These are owner-authorized, repository-backed assessments and demo instructions. The 60-second demo guide is Markdown text, not a recorded video. They are not presented as independent third-party penetration tests.


The portfolio presents this ASU Generative AI learning-assistant initiative as academic/student participation, explicitly separate from employment, internship, and research-service appointments.

## Recruiting evidence audit (2026-10-09)

See [the bounded recruiting evidence audit](docs/RECRUITER_EVIDENCE_AUDIT_2026-10-09.md) for current dated verification, test-scope limitations and unsupported impact claims.


Maintenance checks and their limits are recorded in [the October 9 fix verification](docs/FIX_VERIFICATION_2026-10-09.md).

## Source-backed poster evidence

The [October 14 historical poster alignment](docs/POSTER_EVIDENCE_ALIGNMENT_2026-10-14.md) records the superseded graphics. The [current source manifest](docs/poster_sources.json) identifies the four archived November candidate SVGs. The [October 9 archived alignment](docs/POSTER_EVIDENCE_ALIGNMENT_2026-10-09.md) documents earlier snapshots. Both are dated and neither establishes current-HEAD production effectiveness.

## October 11, 2026 evidence reconciliation

The previous resume and recruiter view cited a **752-pass gateway Docker CI snapshot** and an **81.91% coverage result from another earlier run**. The October source cited the October 10 GitHub Actions [gateway Python 3.12 run](https://github.com/poojakira/mcp-agent-security-gateway/actions/runs/38012954359) completed with **782 passed and 81.93% coverage**. Do not combine these two test/coverage results as one run; the October resume was tied to that dated snapshot, not the current public resume. In the same audit, [IAM CI](https://github.com/poojakira/aws-agent-identity-guard/actions/runs/38009457205) reported **244 passed / 3 skipped**, and [HF CI](https://github.com/poojakira/hf-model-provenance-scanner/actions/runs/38002138828) reported **260 passed / 1 skipped / 6 subtests** at **75.67% coverage**. Archived historical poster snapshots keep their original run/commit anchors; the portfolio retains the four November candidate SVG panels as archival evidence, while the main project cards use interactive architecture explorers; see the current source manifest.

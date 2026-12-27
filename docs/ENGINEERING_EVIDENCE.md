# Engineering verification | Portfolio evidence register

**Purpose:** Establish one source of truth for portfolio metrics and distinguish candidate verification from hosted default-branch snapshots. Baseline recorded December 1, 2026; resume distribution clarified December 26, 2026.

## Portfolio baseline — November 18, 2026

| Project | Passing tests | Skipped | Coverage | Immutable evidence |
| --- | ---: | ---: | ---: | --- |
| [mcp-agent-security-gateway](https://github.com/poojakira/mcp-agent-security-gateway) | 834 | 0 | 81.80% | [Source](https://github.com/poojakira/mcp-agent-security-gateway/tree/d2e7b6ea7c1a1f9cb0fb71f73d0a692d8fa0410c) · [Assessment](https://github.com/poojakira/mcp-agent-security-gateway/blob/4f83f01a3ed8aca5639143fe2179afb0f864f46e/release-evidence/RELEASE_ASSESSMENT.md) |
| [aws-agent-identity-guard](https://github.com/poojakira/aws-agent-identity-guard) | 272 | 3 | 77.15% | [Source](https://github.com/poojakira/aws-agent-identity-guard/tree/abe1c0a1e5953b18eae762a5c41f400ff677adb2) · [Assessment](https://github.com/poojakira/aws-agent-identity-guard/blob/a396433a4070a0ddc68aa83f9b1093e87fc3224f/release-evidence/RELEASE_ASSESSMENT.md) |
| [hf-model-provenance-scanner](https://github.com/poojakira/hf-model-provenance-scanner) | 317 | 3 | 76.08% | [Source](https://github.com/poojakira/hf-model-provenance-scanner/tree/ab26ad5cd6fe28ae1b0986e20da46be9ebb2f27a) · [Assessment](https://github.com/poojakira/hf-model-provenance-scanner/blob/ed25d66b72e374f86e2975930b0ed83b9acf3c09/release-evidence/RELEASE_ASSESSMENT.md) |
| [attack-detection-engine](https://github.com/poojakira/attack-detection-engine) | 332 | 0 | 82.47% | [Source](https://github.com/poojakira/attack-detection-engine/tree/aa45efd2f9f7e229a0ae7b7f8d77adac18d96e83) · [Assessment](https://github.com/poojakira/attack-detection-engine/blob/875299dd6a7ed061df792d1150371c688383fc05/release-evidence/RELEASE_ASSESSMENT.md) |

**1,755 passing individual tests** (834 + 272 + 317 + 332). Six skips and six separate HF native subtests are excluded. All four release decisions are PARTIAL. HF independent closure remains BLOCKED. [Machine-readable pins](project_evidence.json) govern this baseline; it is the dated candidate baseline for the portfolio's four technical project evidence panels. The only currently approved public resume is the two-page PDF selected by `resume/public-resumes.json`.

## Hosted verification — December 1, 2026

| Project | Hosted result | Evidence |
| --- | --- | --- |
| MCP | 806 passed; 0 skipped; 82.13% statement coverage | [Python 3.12 CI](https://github.com/poojakira/mcp-agent-security-gateway/actions/runs/46725680570) |
| IAM | 244 passed; 3 skipped; 247 collected | [Python 3.12 CI](https://github.com/poojakira/aws-agent-identity-guard/actions/runs/46725789751) |
| HF | 260 passed; 1 skipped; 6 separate passing subtests; 75.67% statement coverage | [Python 3.12 CI](https://github.com/poojakira/hf-model-provenance-scanner/actions/runs/46725899963) |
| Aegis | Reviewed candidate: 332 passed; 82.47% coverage; separate main and auth-review regression jobs | [Hosted regression](https://github.com/poojakira/Pooja_Kiran_Portfolio_Website/actions/runs/46730578320) |

Hosted snapshots and reviewed candidates are different source revisions/test scopes; do not sum them or silently replace the portfolio baseline. See each linked run for the exact source and environment. Coverage is not detection accuracy. Passing tests are not release approval.

## Documentation contract

- Every result states its source revision, date, environment, test scope and evidence link.
- Historical audit, benchmark and poster records retain their original numbers. A later snapshot is additive, not a correction to an earlier measurement.
- Use the project assessment for limitations and the source-pinned manifest for counts. Fixture outcomes, source inventory counts, separate subtests and hosted checks are different units.
- Employment delivery outcomes are owner-reported and are not engineering test metrics.

[Prior November record](PROJECT_RESULTS_2026-11-18.md) · [GitHub profile evidence](https://github.com/poojakira/poojakira/blob/main/RESUME_METRICS_EVIDENCE.md).

// Single source for public professional claims. Every outcome carries an evidence class.
// Project records cite exact reviewed candidates and immutable test evidence; all four release decisions remain PARTIAL.
export type ExperienceItem = {
  role: string;
  detail?: string;
  dates: string;
  organization: string;
  location: string;
  bullets: string[];
};

export type EvidenceClass = "Partner-verified" | "Candidate-reported" | "Engineering verification";

export type Outcome = {
  value: string;
  label: string;
  evidence: EvidenceClass;
  note: string;
  caseStudy: CaseStudy["id"];
};

export type CaseStudy = {
  id: "partner" | "discovery" | "governance" | "delivery" | "gateway";
  label: string;
  title: string;
  organization: string;
  role: string;
  dates: string;
  summary: string;
  evidenceStatus: string;
  sections: [string, string][];
  evidence: { label: string; href?: string }[];
};

export type ProjectItem = {
  id: "mcp" | "iam" | "supply" | "automotive";
  name: string;
  label: string;
  stack: string[];
  dates: string;
  repository: string;
  problem: string;
  solution: string;
  architecture: string[];
  bullets: string[];
  metrics: string[];
  testing: string;
  limitations: string;
  history: string;
  caseStudy: string;
  review: string;
  architectureUrl: string;
  notebook: string;
  sourceCommit: string;
  verificationDate: string;
  releaseStatus: "PARTIAL";
};

const gateway = "https://github.com/poojakira/mcp-agent-security-gateway";

export const caseStudies: CaseStudy[] = [
  {
    id: "partner",
    label: "Partner co-development",
    title: "Connecting an AI agent gateway to a partner's detection service",
    organization: "Cerberus × MCP Agent Security Gateway",
    role: "Technical Collaborator",
    dates: "Sep 29 – Oct 9, 2026",
    summary: "A security startup wanted per-identity telemetry from AI agent traffic without receiving raw API keys or IP addresses. I mapped the gateway's events to the partner's schema, fixed the issues that blocked delivery, and tested that each event was attributed to the right identity and that resending a batch did not create duplicates. The founder confirmed these results in writing. The work did not test whether the partner's detector finds real attacks.",
    evidenceStatus: "Partner-verified: identity attribution, replay behavior and setup. Not assessed: detector effectiveness, production deployment.",
    sections: [
      ["Context", "Cerberus is an early-stage company that analyzes how API credentials behave after they authenticate. The MCP Agent Security Gateway sits between AI agents and the tools they call. The founder and I tested whether the gateway could act as a telemetry source for Cerberus."],
      ["Partner problem", "Cerberus accepts a closed event schema and rejects unknown fields. It needs a stable identity for each credential and fingerprints of the source address, but it must never receive the raw key or raw address."],
      ["Intended users", "Security teams that route AI agents through the gateway and want a second system to watch how each agent credential behaves over time."],
      ["My responsibility", "I mapped gateway telemetry to the partner schema, configured the gateway to send events, troubleshot connectivity, ran the attribution and replay tests, and wrote setup notes and limitations. Cerberus owned its ingestion service, schema and detector."],
      ["Constraints", "Credentials and addresses had to be fingerprinted with HMAC-SHA256 under a salt held by the customer. The identity set had to stay the same across gateway restarts so the partner could build a per-credential history. The test environment had little source diversity."],
      ["Decisions", "I kept the telemetry adapter vendor-neutral instead of writing a Cerberus-only module, so another partner could reuse the same contract. When the partner's SDK and the gateway produced different fingerprints, I changed the gateway to decode the partner's canonical hex salt and kept the earlier behavior for development salts (PR #111)."],
      ["Implementation", "Privacy-preserving fingerprints for credentials and source networks, a stable event identifier for safe retries, and a fixed three-credential identity set that persists across restarts."],
      ["Results", "Attribution verified for three authenticated gateway identities. Resending the same test batch created no duplicate records. Setup verified for three persistent identities."],
      ["Onboarding notes", "Agree on fingerprint encoding with a shared test vector before sending live events. Keep the credential set fixed across restarts. Treat a rejected field as a schema mismatch to fix, not an error to suppress."],
      ["Limitations", "This verified test-event delivery and identity mapping only. The partner's detector was not evaluated because the environment lacked enough source diversity. Cerberus was not a paying customer, and this was not a production deployment."],
      ["Lessons learned", "The salt-encoding mismatch surfaced only after events were flowing. A shared fingerprint test vector at the start of an integration would have caught it before the first test run."],
      ["Next step", "Run an onboarding session with a second integrator. Record the time to a matching fingerprint and check whether the setup guide resolves an encoding mismatch without assistance."]
    ],
    evidence: [
      { label: "Fingerprint parity fix (PR #111)", href: gateway + "/pull/111" },
      { label: "Telemetry adapter source", href: gateway + "/blob/ab944059ec13bd78e49321407220131d6b237689/src/mcp_monitor/production/identity_telemetry.py" },
      { label: "External collaboration verification available upon request." }
    ]
  },
  {
    id: "delivery",
    label: "Product execution and delivery",
    title: "Shipping client web and API releases on schedule",
    organization: "Private Company (Confidential Employer)",
    role: "Technical Program Manager · Associate Technical Project Coordinator & Software Engineer",
    dates: "Jan 2021 – Jul 2024",
    summary: "Over three and a half years at one company, I moved from writing Python and SQL for client APIs to running delivery for client-facing web, cloud and API applications. As Technical Program Manager, I managed roadmap priorities, scope and release schedules with U.S. and India stakeholders across 12+ engineering, QA and design professionals. I report that over 92% of milestones shipped on time and post-release defects fell by 30%.",
    evidenceStatus: "Candidate-reported. The employer is confidential and no internal records are published. Employment verification is available during an authorized background check.",
    sections: [
      ["Context", "A services company building web, cloud and API applications for clients. I worked there full-time from January 2021 to July 2024, first as Associate Technical Project Coordinator & Software Engineer, then as Technical Program Manager."],
      ["Customer problem", "Clients wanted features added while releases were already planned. Engineering capacity was fixed, integrations had dependencies, and some requests carried security risk."],
      ["My responsibility", "Requirements, backlog coordination, schedules, dependency tracking, user acceptance testing and release readiness. In the earlier role I also wrote backend code."],
      ["Decisions", "When customer requests competed with planned work, I negotiated phased rollouts and recommended what to ship first using engineering capacity, integration dependencies and security risk. I recommended release order; I do not claim final approval authority over client priorities."],
      ["Quality", "I added API security reviews, root-cause analysis and CI/CD release gates, and worked with QA and engineering on release readiness."],
      ["Results", "Over 92% of milestones delivered on time and a 30% reduction in reported post-release defects during my time as Technical Program Manager. Both figures are self-reported. The baseline and calculation records are not available for publication."],
      ["Limitations", "No client names, contract values or internal reports can be shared. These outcomes should be discussed and verified in interview, not taken as independently established."],
      ["Retrospective recommendation", "For the next release I would compare deferring a request with splitting it into two milestones. I would ask engineering to estimate capacity and QA to identify release risks before recommending a date to the client."]
    ],
    evidence: [
      { label: "Employer name and verification provided during an authorized background check." }
    ]
  },
  {
    id: "gateway",
    label: "AI agent security",
    title: "Can an integration team prove a blocked action never ran?",
    organization: "Independent product and simulated integration",
    role: "Developer of MCP Agent Security Gateway",
    dates: "December 2026",
    summary: "An agent can discover a sensitive tool without permission to use it. I built a local gateway and a simulated connector so an engineer can test a permitted lookup, a denied action and an approved retry against the connector’s own records.",
    evidenceStatus: "Synthetic demonstration only. No Microsoft affiliation, tenant deployment, endorsement or production approval.",
    sections: [
      ["Intended users", "Integration engineers need to distinguish a denied request from a failed connector and decide who owns the fix."],
      ["My responsibility", "I implemented the gateway and an onboarding lab with synthetic incident data. I defined the allowed tools and the checks for replay and self-approval."],
      ["Acceptance criteria", "A denied request must leave no downstream receipt. An approved action must match its original arguments and cannot reuse its ticket."],
      ["Trade-off, retrospective", "A live tenant would exercise real permissions but require credentials and tenant access. A local connector lets reviewers repeat the denial and inspect the receipts without either dependency."],
      ["Results", "In the local partner demo the connector recorded both permitted calls and received zero of the one denied call. This measures the fixture’s behavior."],
      ["Limitations", "Sentinel, Graph and Security Copilot scenarios are simulations. Approvers are actor labels. An authenticated approval service and independent custody of the logs remain open."],
      ["Next step", "Ask an integration engineer to run the lab unassisted. Measure setup time and record which policy errors require help."]
    ],
    evidence: [
      { label: "Simulated partner lab", href: gateway + "/tree/ff2072a4608cd524b51ff15da849ef38efd9a05d/labs/partner_enablement" },
      { label: "Reproduce the routing test", href: gateway + "/blob/ff2072a4608cd524b51ff15da849ef38efd9a05d/scripts/partner_demo.py" }
    ]
  },
  {
    id: "discovery",
    label: "Customer discovery and product strategy",
    title: "Turning aviation security interviews into a proposed product plan",
    organization: "Honeywell Aerospace × Arizona State University",
    role: "Business & Compliance Lead",
    dates: "Aug 2025 – Dec 2025",
    summary: "In an ASU Technology Innovation Lab externship with Honeywell Aerospace as the industry client, my four-person team worked on protecting connected aviation systems from outside attackers. I interviewed four of the twelve industry participants, turned their concerns into proposed requirements, compared four commercial platforms, and built a $120,000 proposed first-year implementation plan. We presented to industry evaluators three times. This was a proposal; nothing was implemented or funded.",
    evidenceStatus: "Candidate-reported: interviews, platform comparison, cost plan. Course structure (four-person teams, three presentations) matches the course syllabus. Original decks and models not yet located.",
    sections: [
      ["Context", "The externship ran as a semester course with Honeywell Aerospace acting as the client. Teams chose a problem statement from the client. Ours was cybersecurity for connected commercial aviation: booking systems, mobile apps, in-flight connectivity and ground-to-air links."],
      ["Problem", "Airlines depend on connected software, and public-facing systems can become a route into more sensitive networks. Any solution had to align with aviation security standards such as DO-326A and DO-355, as well as NIST guidance or ISO/IEC 27001."],
      ["Intended stakeholders", "Airline and aviation IT security teams, compliance owners, and the vendors whose systems connect to them."],
      ["My responsibility", "As Business & Compliance Lead, I owned the stakeholder interviews I conducted, the requirements that came out of them, the platform comparison and the cost plan. Teammates owned other parts of the solution design."],
      ["Discovery method", "I interviewed four of the twelve industry participants about their security needs. I grouped what they said into four requirement areas: API authorization, encryption, audit logging and vendor risk."],
      ["Options considered", "I compared four commercial platforms against the security, technical and cost requirements. The platform names and scoring sheet are not published here."],
      ["Proposed plan", "A $120,000 proposed first-year implementation plan with a phased 12-month roadmap. This is a planning estimate. It is not an approved budget, actual spending, funding received or savings."],
      ["Presentations", "We presented business, security and implementation recommendations to industry evaluators in three presentations."],
      ["Limitations", "This was an academic proposal. Honeywell did not adopt or fund it, and nothing was built. The interview, platform and cost figures are self-reported because the original records have not been located."],
      ["Lessons learned", "Four interviews cover a third of the participant group. Before treating these requirements as validated, the next step would be to test them with the remaining participants and with an airline security owner."]
    ],
    evidence: [
      { label: "Course syllabus confirms team size, client role and three presentations (available on request)." },
      { label: "Interview notes, platform comparison and cost model: not yet located." }
    ]
  },
  {
    id: "governance",
    label: "Product direction and security governance",
    title: "Writing acceptance criteria for AI agent governance research",
    organization: "EPS Research",
    role: "AI Security & Governance (Contributor)",
    dates: "Nov 2026 – Present",
    summary: "EPS Research is an independent research group. As a contributor, I turn AI agent governance requirements into security features and acceptance criteria, recommend which implementation issues to address first based on risk and feasibility, and report test results and unresolved risks to the principal investigator. The research itself is unpublished, so this summary describes my role and method only.",
    evidenceStatus: "Role listed publicly on the EPS Research site. Responsibilities candidate-reported. Results, methods and data are unpublished and not described.",
    sections: [
      ["Context", "EPS Research studies how AI agents can be governed and secured. I joined as a contributor in November 2026."],
      ["My responsibility", "Translate governance requirements into security features and acceptance criteria that engineering work can be checked against. Review design alternatives with research and governance colleagues. Verify engineering deliverables and report results, open risks and limitations."],
      ["Prioritization", "When several implementation issues compete, I recommend an order based on security risk and feasibility. The principal investigator decides."],
      ["Confidentiality", "Findings, experimental methods, metrics and internal discussions are unpublished. They are not summarized here and will not be until EPS Research approves publication."],
      ["Limitations", "This is a contributor role in an ongoing research collaboration, not employment or a leadership position. A reviewer can confirm the role on the EPS Research site, but cannot inspect the work itself until it is published."],
      ["Lessons learned", "Agreeing on how a result will be measured before engineering starts keeps a later finding from being explained away by a change in the test. I now write the acceptance criteria and the measurement plan together."],
      ["Public outcome", "The contributor listing is public. There is no approved result or adoption metric to report."],
      ["Retrospective recommendation", "Before expanding scope, I would ask the principal investigator to choose between an additional requirement and stronger verification of the current one. Publication requires separate approval."]
    ],
    evidence: [
      { label: "EPS Research contributor listing", href: "https://www.eps-research.com/about/" }
    ]
  }
];

export const outcomes: Outcome[] = [
  { value: "3", label: "Authenticated identities verified in a partner integration", evidence: "Partner-verified", note: "Confirmed in writing by the Cerberus founder. No duplicate records on replay.", caseStudy: "partner" },
  { value: ">92%", label: "Milestones delivered on time as TPM", evidence: "Candidate-reported", note: "Confidential employer, Aug 2023 – Jul 2024.", caseStudy: "delivery" },
  { value: "30%", label: "Fewer reported post-release defects", evidence: "Candidate-reported", note: "Same role and period.", caseStudy: "delivery" },
  { value: "4 of 12", label: "Industry participants I interviewed", evidence: "Candidate-reported", note: "Honeywell Aerospace × ASU externship.", caseStudy: "discovery" },
  { value: "4", label: "Commercial platforms compared", evidence: "Candidate-reported", note: "Against security, technical and cost requirements.", caseStudy: "discovery" },
  { value: "$120,000", label: "Proposed first-year implementation plan", evidence: "Candidate-reported", note: "A proposal only. Not a budget, spending, funding or savings.", caseStudy: "discovery" }
];

export const resume = {
  name: "Pooja Kiran",
  headline: "Security Product Management | AI Security, Identity & Access Management (IAM) | Architecture & Product Decisions",
  positioning: "Security product management focus, supported by 3+ years of industry experience in software engineering, project coordination and technical program management. I evaluate security requirements, architecture, delivery risks and validation evidence.",
  intro: "I turn complex security problems into product decisions that balance customer protection, technical feasibility and delivery commitments. Explore my work in agent authorization, cloud identity, model supply chain security and threat detection, alongside evidence from technical program delivery.",
  location: "Tempe, AZ, USA",
  phone: "+1 480-776-7745",
  email: "poojakiranbhardwaj@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/poojakiran",
    github: "https://github.com/poojakira",
    orcid: "https://orcid.org/0009-0004-2010-9350",
    portfolio: "https://poojakira.github.io/Pooja_Kiran_Portfolio_Website"
  },
  experience: [
  {
    "role": "AI Security & Governance (Contributor)",
    "dates": "Nov 2026 – Present",
    "organization": "EPS Research",
    "detail": "Research collaboration",
    "location": "Remote",
    "bullets": [
      "Turn AI agent governance requirements into security features and **acceptance criteria** for research engineering.",
      "Review design alternatives with research and governance colleagues; recommend which implementation issues to address first based on security risk and feasibility.",
      "Verify engineering deliverables and report test results, unresolved risks and limitations to the principal investigator."
    ]
  },
  {
    "role": "Technical Collaborator",
    "dates": "Sep 2026 – Oct 2026",
    "organization": "Cerberus",
    "detail": "Short-term technical collaboration · partner-verified",
    "location": "Remote",
    "bullets": [
      "Worked directly with a cybersecurity startup founder to integrate an AI agent security gateway with Cerberus, mapping gateway telemetry to the partner's event schema.",
      "Resolved connectivity and event ingestion issues, verified attribution for **3 authenticated identities**, and confirmed that replaying the same test batch created no duplicate records.",
      "Documented setup instructions, test results and deployment limitations to help the partner configure and validate the integration."
    ]
  },
  {
    "role": "Technical Program Manager – Software & Security Delivery",
    "dates": "Aug 2023 – Jul 2024",
    "organization": "Private Company (Confidential Employer)",
    "detail": "Full-time · outcomes are candidate-reported",
    "location": "India (remote)",
    "bullets": [
      "Led delivery of client-facing web, cloud and API applications. Coordinated roadmap priorities, scope and release schedules with U.S. and India stakeholders, with **over 92% of milestones on time** by my estimate.",
      "Negotiated phased rollouts when customer requests competed with planned work. Used engineering capacity, integration dependencies and security risks to recommend what to ship first.",
      "Reduced reported post-release defects by **30%** through API security reviews, root-cause analysis and CI/CD release gates; worked with QA and engineering on release readiness."
    ]
  },
  {
    "role": "Associate Technical Project Coordinator & Software Engineer",
    "dates": "Jan 2021 – Jul 2023",
    "organization": "Private Company (Confidential Employer)",
    "detail": "Full-time",
    "location": "India (remote)",
    "bullets": [
      "Gathered client requirements, mapped requests to sprint tasks, coordinated **user acceptance testing** and documented release sign-offs for web and API applications.",
      "Built Python services and SQL queries for REST APIs; clarified functional requirements and tracked defects from testing through deployment.",
      "Standardized project trackers, onboarding guides and API checklists to clarify task ownership, outstanding issues and QA handoffs."
    ]
  },
  {
    "role": "Business & Compliance Lead",
    "dates": "Aug 2025 – Dec 2025",
    "organization": "Honeywell Aerospace × Arizona State University",
    "detail": "Technology Innovation Lab externship · proposal, not an approved or managed budget",
    "location": "Tempe, AZ",
    "bullets": [
      "Interviewed **4 of 12 industry participants** about aviation security needs and turned findings into proposed requirements for API authorization, encryption, audit logging and vendor risk.",
      "Compared **4 commercial platforms** against security, technical and cost requirements; developed a **$120,000 proposed first-year implementation plan**.",
      "Coordinated a 4-member team and presented business, security and implementation recommendations to industry evaluators in **3 presentations**."
    ]
  },
  {
    "role": "Student Worker III – IT Grader",
    "dates": "Jan 2025 – May 2026",
    "organization": "Arizona State University",
    "detail": "Part-time",
    "location": "Mesa, AZ",
    "bullets": [
      "Reviewed code and project submissions for approximately 85 undergraduate students per semester, assessing work against course requirements.",
      "Evaluated 52 graduate cybersecurity assignments, identifying weaknesses in risk assessment, compliance and infrastructure security.",
      "Explained technical issues in grading feedback, clarified requirements with instructors and escalated exceptions for review."
    ]
  }
] satisfies ExperienceItem[],
  projects: [
      {
          "id": "mcp",
          "label": "Agent → Tool Security",
          "name": "MCP Agent Security Gateway",
          "stack": [
              "Python",
              "MCP/JSON-RPC 2.0",
              "Policy engine",
              "Browser workbench"
          ],
          "dates": "Oct 2025 - Oct 2026",
          "problem": "Agent developers need to distinguish a policy decision from an action that actually ran when reviewing tool permissions.",
          "solution": "A local browser workbench sends bounded requests through the canonical policy engine and stdio proxy to a fixed first-party server in a disposable workspace, then exposes receipts, state and execution outcomes.",
          "architecture": [
              "Local request editor",
              "Loopback input boundary",
              "PolicyEngine and StdioMCPProxy",
              "Fixed first-party tool child",
              "Tool receipts and state comparison",
              "Execution report with provenance"
          ],
          "bullets": [
              "Enabled inspectable tool-permission reviews, verified by 834 passing candidate regression tests and 81.80% statement coverage, by connecting a local request editor to the actual policy engine, proxy and disposable tool server.",
              "Made permission changes observable by rerunning the same write request with the guard enabled and disabled, comparing actual receipts and tool-side state instead of relying on a decision badge.",
              "Preserved uncertainty in exported evidence with NOT_INVOKED, confirmed success/failure and UNKNOWN outcomes; documented remaining protocol, identity and containment gaps."
          ],
          "metrics": [
              "834 passed · 0 skipped",
              "81.80% statement coverage",
              "Actual guarded/unguarded execution",
              "PARTIAL · reviewed candidate"
          ],
          "testing": "November 18, 2026 verification: 834 passed, 0 skipped, 0 failures/errors; 81.80446084185813% local statement coverage at the unchanged 77% gate. Actual browser, installed-wheel and current hosted acceptance checks passed for the linked candidate.",
          "limitations": "Fixed first-party fixture execution is not OS isolation for arbitrary servers. Complete MCP conformance, credential lifecycle, response PII filtering and durable external-effect reconciliation remain missing or unverified. No production or public-service approval.",
          "repository": "https://github.com/poojakira/mcp-agent-security-gateway",
          "caseStudy": "https://github.com/poojakira/mcp-agent-security-gateway/blob/4f83f01a3ed8aca5639143fe2179afb0f864f46e/release-evidence/RELEASE_ASSESSMENT.md",
          "review": "https://github.com/poojakira/mcp-agent-security-gateway/pull/194",
          "architectureUrl": "https://github.com/poojakira/mcp-agent-security-gateway/blob/d2e7b6ea7c1a1f9cb0fb71f73d0a692d8fa0410c/docs/ARCHITECTURE.md",
          "notebook": "https://colab.research.google.com/github/poojakira/mcp-agent-security-gateway/blob/codex/local-workbench-20261116/notebooks/try_product.ipynb",
          "sourceCommit": "d2e7b6ea7c1a1f9cb0fb71f73d0a692d8fa0410c",
          "verificationDate": "2026-11-18",
          "releaseStatus": "PARTIAL",
          "history": "Original project period: Oct 2025 - Oct 2026. Verification snapshot: November 18, 2026, reviewed candidate d2e7b6ea7c1a. This candidate was not merged into main."
      },
      {
          "id": "iam",
          "label": "Identity → Authority Security",
          "name": "AWS Agent Identity Guard",
          "stack": [
              "Python",
              "IAM policy analysis",
              "SARIF 2.1.0",
              "Browser studio"
          ],
          "dates": "Apr 2025 - Oct 2026",
          "problem": "Cloud reviewers need evidence for a proposed IAM change without treating a static pattern match as proof of effective access or exploitability.",
          "solution": "A local permission-review studio analyzes supplied identity and optional trust-policy JSON, links findings to exact statements, shows a before/after delta and exports a schema-validated SARIF review without AWS credentials.",
          "architecture": [
              "Supplied identity/trust JSON",
              "Strict bounded parsing",
              "24 static checks",
              "Exact statement evidence",
              "Edit and compare findings",
              "SARIF and human review export"
          ],
          "bullets": [
              "Made proposed IAM changes reviewable, verified by 272 passing candidate tests and 77.15% statement coverage, by connecting a browser editor to the actual identity/trust scanners and statement-level evidence.",
              "Enabled a bounded before/after review by rescanning edited policies and exporting SARIF 2.1.0 results validated against the official schema in acceptance tests.",
              "Separated 24 static checks from the additional live-context boundary check; retained 3 absent legacy rules-module skips and explicit UNKNOWN effective-permission conclusions."
          ],
          "metrics": [
              "272 passed · 3 legacy-module skips",
              "77.15% statement coverage",
              "24 static checks · SARIF 2.1.0",
              "PARTIAL · no AWS credentials"
          ],
          "testing": "November 18, 2026 verification: 272 passed, 3 skipped, 0 failures/errors; 77.14791851195749% local statement coverage. The skips concern the absent legacy TestRulesModule, not credential-dependent AWS checks. Browser review, official SARIF validation and current hosted acceptance passed for the linked candidate.",
          "limitations": "Static findings are review signals, not proven exploit paths or effective-permission decisions. Complete Deny/SCP/boundary/session/resource-policy evaluation, live AWS context and authenticated public hosting remain missing or unverified.",
          "repository": "https://github.com/poojakira/aws-agent-identity-guard",
          "caseStudy": "https://github.com/poojakira/aws-agent-identity-guard/blob/a396433a4070a0ddc68aa83f9b1093e87fc3224f/release-evidence/RELEASE_ASSESSMENT.md",
          "review": "https://github.com/poojakira/aws-agent-identity-guard/pull/75",
          "architectureUrl": "https://github.com/poojakira/aws-agent-identity-guard/blob/abe1c0a1e5953b18eae762a5c41f400ff677adb2/docs/ARCHITECTURE.md",
          "notebook": "https://colab.research.google.com/github/poojakira/aws-agent-identity-guard/blob/codex/local-workbench-20261116/notebooks/try_product.ipynb",
          "sourceCommit": "abe1c0a1e5953b18eae762a5c41f400ff677adb2",
          "verificationDate": "2026-11-18",
          "releaseStatus": "PARTIAL",
          "history": "Original project period: Apr 2025 - Oct 2026. Verification snapshot: November 18, 2026, reviewed candidate abe1c0a1e595. This candidate was not merged into main."
      },
      {
          "id": "supply",
          "label": "Artifact → Runtime Security",
          "name": "HF Model Provenance Scanner | AI Model Trust Inspector",
          "stack": [
              "Python",
              "SafeTensors / GGUF",
              "Static artifact inspection",
              "Bounded Linux worker"
          ],
          "dates": "Nov 2024 - Oct 2026",
          "problem": "ML reviewers need to compare supported artifacts and inspect suspicious structures before loading a model, while keeping unknown publisher and behavioral properties visible.",
          "solution": "A local browser inspector passes one or two bounded artifacts to the actual sealed static worker, compares file, metadata and structure hashes, and exports findings without executing or deserializing model code.",
          "architecture": [
              "One or two local artifacts",
              "Upload and format bounds",
              "Sealed static worker",
              "Hashes, metadata and structures",
              "Side-by-side comparison",
              "Checksummed findings and limits"
          ],
          "bullets": [
              "Made supported model artifacts comparable without model loading, verified by 317 passing candidate tests and 76.08% statement coverage, by connecting a local browser inspector to the sealed static worker.",
              "Demonstrated actual SafeTensors comparison with identical files, changed weights and changed metadata, verifying real hashes, structure differences and downloaded report checksums.",
              "Reported 3 skips and 6 passing native subtests separately from the 317-test total; kept independent closing security review BLOCKED and avoided model-safety or field-detection claims."
          ],
          "metrics": [
              "317 passed · 3 skipped",
              "6 separate native subtests passed",
              "76.08% statement coverage",
              "PARTIAL · independent closure BLOCKED"
          ],
          "testing": "November 18, 2026 verification: 317 individual tests passed, 3 skipped, 0 failures/errors; 6 native subtests passed separately; 76.08318890814559% local statement coverage at the unchanged 75% gate. Actual binary-file browser comparison and current hosted acceptance passed. Independent closing security review remains BLOCKED.",
          "limitations": "Static inspection does not establish publisher identity, training lineage, semantic equivalence, behavioral safety or absence of backdoors. Large artifacts, full GGUF payload validation and hostile public hosting remain unsupported or unverified. Independent closing security review is BLOCKED.",
          "repository": "https://github.com/poojakira/hf-model-provenance-scanner",
          "caseStudy": "https://github.com/poojakira/hf-model-provenance-scanner/blob/ed25d66b72e374f86e2975930b0ed83b9acf3c09/release-evidence/RELEASE_ASSESSMENT.md",
          "review": "https://github.com/poojakira/hf-model-provenance-scanner/pull/103",
          "architectureUrl": "https://github.com/poojakira/hf-model-provenance-scanner/blob/ab26ad5cd6fe28ae1b0986e20da46be9ebb2f27a/docs/ARCHITECTURE.md",
          "notebook": "https://colab.research.google.com/github/poojakira/hf-model-provenance-scanner/blob/codex/local-workbench-20261116/notebooks/try_product.ipynb",
          "sourceCommit": "ab26ad5cd6fe28ae1b0986e20da46be9ebb2f27a",
          "verificationDate": "2026-11-18",
          "releaseStatus": "PARTIAL",
          "history": "Original project period: Nov 2024 - Oct 2026. Verification snapshot: November 18, 2026, reviewed candidate ab26ad5cd6fe. This candidate was not merged into main."
      },
      {
          "id": "automotive",
          "label": "Telemetry → Investigation",
          "name": "Attack Detection Engine | Aegis HealthSec",
          "stack": [
              "Python / FastAPI",
              "FHIR AuditEvent subset",
              "PostgreSQL",
              "React / TypeScript"
          ],
          "dates": "Aug 2026 - Oct 2026",
          "problem": "Analysts need to inspect why a rule fired, challenge its threshold and retain reproducible evidence for the same clinical-access dataset.",
          "solution": "A local React/FastAPI workbench ingests bounded synthetic FHIR AuditEvent data, runs the actual detector and correlation engine, persists cases and run evidence in PostgreSQL, then supports threshold changes, reruns and report export.",
          "architecture": [
              "Synthetic FHIR AuditEvent JSON",
              "Bounded normalization",
              "Clinical detector and correlation",
              "PostgreSQL cases and run evidence",
              "Same-dataset threshold challenge",
              "Reload and checksummed export"
          ],
          "bullets": [
              "Delivered a reproducible investigation workflow, verified by 332 passing candidate tests and 82.47% line coverage, by connecting React and authenticated FastAPI to the canonical clinical detector, correlation engine and PostgreSQL.",
              "Made rule decisions challengeable by rerunning the same 30-event synthetic dataset: a threshold change from 25 to 40 removed the observed bulk-access finding, with retained run evidence and checksum-verified export.",
              "Verified saved-case reload and actual API restart through an installed wheel; reproduced the candidate regression in hosted CI on December 1 and distinguished batch investigation from continuous monitoring or real hospital validation."
          ],
          "metrics": [
              "332 passed · 0 skipped",
              "82.47% line coverage",
              "Persisted same-dataset rerun evidence",
              "PARTIAL · hosted regression passed Dec 1"
          ],
          "testing": "November 18, 2026 verification: 332 passed, 0 skipped, 0 failures/errors; 82.47183565275017% local line coverage at the unchanged 53% gate. Nine browser observations and seven installed-wheel/restart checks passed separately. The original hosted run was unverified; the separate December 1 hosted regression reproduced 332 passing tests (82.47% coverage).",
          "limitations": "Synthetic inputs only. This is offline batch investigation, not continuous monitoring, complete FHIR conformance, proof of malicious access or HIPAA approval. The December 1 hosted regression establishes test reproduction only. Hard parser/detector process isolation, production privacy, recovery and load approval remain incomplete.",
          "repository": "https://github.com/poojakira/attack-detection-engine",
          "caseStudy": "https://github.com/poojakira/attack-detection-engine/blob/875299dd6a7ed061df792d1150371c688383fc05/release-evidence/RELEASE_ASSESSMENT.md",
          "review": "https://github.com/poojakira/attack-detection-engine/pull/58",
          "architectureUrl": "https://github.com/poojakira/attack-detection-engine/blob/aa45efd2f9f7e229a0ae7b7f8d77adac18d96e83/docs/ARCHITECTURE.md",
          "notebook": "https://colab.research.google.com/github/poojakira/attack-detection-engine/blob/codex/local-workbench-20261116/notebooks/try_product.ipynb",
          "sourceCommit": "aa45efd2f9f7e229a0ae7b7f8d77adac18d96e83",
          "verificationDate": "2026-11-18",
          "releaseStatus": "PARTIAL",
          "history": "Original project period: Aug 2026 - Oct 2026. November 18 reviewed candidate aa45efd2f9f7; separate December 1 hosted regression reproduced 332 passing tests. This does not establish main or production approval."
      }
  ] satisfies ProjectItem[],
  education: [
    { school: "Arizona State University", location: "Tempe, AZ, USA", degree: "Master of Science in Information Technology", dates: "Aug 2024 – May 2026" },
    { school: "M. S. Ramaiah University of Applied Sciences", location: "Bengaluru, Karnataka, India", degree: "B.Tech., Computer Science & Engineering", dates: "Aug 2019 – Aug 2023" }
  ],
  securityLearning: "Security-related academic work, listed separately from the degree title: AWS Academy Cloud Security Foundations; graduate cybersecurity grading at ASU; and the Honeywell Aerospace × ASU aviation cybersecurity externship.",
  academicParticipation: {
    title: "Generative AI Learning Assistant Initiative",
    role: "Student Participant",
    dates: "2025",
    organization: "Arizona State University · Principled Innovation-Infused Learning Engineering",
    description: "Participated in an ASU Principled Innovation-infused Learning Engineering initiative involving a Generative AI learning assistant designed to support personalized education.",
    scope: "Educational participation; separate from professional employment, internship, and research-service appointments."
  },
  certifications: [
    "AWS Academy Graduate - Cloud Architecting (Apr 2025)",
    "AWS Academy Graduate - Cloud Security Foundations (Nov 2025)"
  ]
} as const;

export const trustChain = ["IDENTITY", "CAPABILITY", "AUTHORIZATION", "EXECUTION", "TELEMETRY", "EVIDENCE"] as const;
export const resumeDownloads = [
  {
    "title": "Product Management, AI Security & Partner Enablement",
    "filename": "Pooja_Kiran_Product_Manager_Resume.pdf",
    "className": "role-option-security",
    "description": "Primary resume · customer discovery, partner integration, delivery and AI security"
  }
] as const;

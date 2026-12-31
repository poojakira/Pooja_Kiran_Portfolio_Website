"use client";

import { caseStudies, outcomes, resume, resumeDownloads, trustChain, type ProjectItem } from "@/data/resume";
import ArchitectureExplorer from "@/components/ArchitectureExplorer";

const basePath = process.env.NODE_ENV === "production" ? "/Pooja_Kiran_Portfolio_Website" : "";
const asset = (path: string) => `${basePath}/${path.replace(/^\//, "")}`;
const primaryResumeUrl = asset(resumeDownloads[0].filename);

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h13M13 6l6 6-6 6" />
    </svg>
  );
}

const navigation = [
  ["#case-studies", "Case Studies"], ["#work", "Security Products"], ["#experience", "Experience"],
  ["#research", "Research"], ["#resume", "Resume"], ["#contact", "Contact"]
] as const;

function Header() {
  return (
    <header className="site-header hero-header leadership-header">
      <a className="brand" href="#home">
        <span className="brand-mark" aria-hidden="true">PK</span>
        <span><strong>POOJA KIRAN</strong><small>SECURITY PRODUCT MANAGEMENT</small></span>
      </a>
      <nav className="site-nav" aria-label="Primary navigation">
        {navigation.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
      </nav>
      <a className="resume-pill hero-talk" href={primaryResumeUrl} target="_blank" rel="noopener noreferrer">Resume</a>
      <details className="mobile-navigation" onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}>
        <summary>Menu <span aria-hidden="true">☰</span></summary>
        <nav aria-label="Mobile navigation">
          {navigation.map(([href, label]) => <a key={href} href={href} onClick={(event) => {
            event.currentTarget.closest("details")?.removeAttribute("open");
            const section = document.getElementById(href.slice(1));
            section?.focus({ preventScroll: true });
          }}>{label}</a>)}
        </nav>
      </details>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero hero-reference leadership-hero" id="home" tabIndex={-1}>
      <div className="hero-copy-reference">
        <p className="hero-overline">POOJA KIRAN · TEMPE, ARIZONA</p>
        <h1 className="hero-dual-heading">{resume.headline.split(" | ")[0]}</h1>
        <p className="hero-role-line">{resume.headline.split(" | ").slice(1).join(" · ")}</p>
        <p className="hero-reference-subtitle">{resume.intro}</p>
        <div className="hero-reference-actions">
          <a className="hero-primary" href={primaryResumeUrl} target="_blank" rel="noopener noreferrer">View primary resume <ArrowIcon /></a>
          <a className="hero-secondary" href={`mailto:${resume.email}`}>Email Pooja</a>
        </div>
        <div className="hero-role-links" aria-label="Selected case studies">
          {caseStudies.map((study) => <a key={study.id} href={`#case-${study.id}`}>{study.label}</a>)}
        </div>
      </div>
      <figure className="hero-photo-reference">
        <div className="hero-photo-frame">
          <img src={asset("pooja-portrait.webp")} alt="Pooja Kiran" width="900" height="1100" fetchPriority="high" />
        </div>
      </figure>
    </section>
  );
}

function Capabilities() {
  return (
    <section className="outcomes-section capabilities" aria-labelledby="capabilities-title">
      <h2 id="capabilities-title">How I make security decisions</h2>
      <ul className="outcomes-grid">
        <li><h3>Customer and stakeholder requirements</h3><p>I translate interviews and partner constraints into testable requirements. Cerberus needed to recognize a returning credential without receiving its raw key.</p></li>
        <li><h3>Security product decisions</h3><p>I identify which component can stop an action. My gateway can block a routed tool call, while an HTTP inspection only returns a decision.</p></li>
        <li><h3>Execution and validation</h3><p>I weigh scope, dependencies and engineering capacity before recommending release order. I check the result against independent evidence where available.</p></li>
      </ul>
    </section>
  );
}

function OutcomesSection() {
  return (
    <section className="outcomes-section" id="outcomes" tabIndex={-1} aria-labelledby="outcomes-heading">
      <div className="delivery-case-heading">
        <h2 id="outcomes-heading">Partner validation, delivery and discovery</h2>
        <p className="outcomes-intro">Cerberus confirmed the integration results. I reported the delivery and academic figures.</p>
      </div>
      <ul className="outcomes-grid">
        {outcomes.map((item) => (
          <li key={item.label}>
            <span className="outcome-group">{{partner: "Partner validation", delivery: "Professional execution", discovery: "Customer discovery", gateway: "Agent security", governance: "Governance"}[item.caseStudy]}</span>
            <strong>{item.value}</strong>
            <span className="outcome-label">{item.label}</span>
            <span className={`evidence-tag evidence-${item.evidence === "Partner-verified" ? "verified" : "reported"}`}>{item.evidence}</span>
            <span className="outcome-note">{item.note} <a href={`#case-${item.caseStudy}`}>Case study</a></span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function CaseStudiesSection() {
  return (
    <section className="delivery-case case-studies" id="case-studies" tabIndex={-1} aria-labelledby="case-studies-heading">
      <div className="delivery-case-heading">
        <h2 id="case-studies-heading">Product case studies</h2>
        <p className="outcomes-intro">Each case explains what I decided, how I checked the result and what still needs testing.</p>
      </div>
      <nav aria-label="Case study questions">
        <ol className="decision-map">
          {(["discovery", "gateway", "delivery", "partner", "governance"] as const).map((id) => {
            const study = caseStudies.find((item) => item.id === id)!;
            return <li key={id}><a href={`#case-${id}`}>
              <strong>{study.label}</strong>
              <span>{study.question}</span>
            </a></li>;
          })}
        </ol>
      </nav>
      {caseStudies.map((study) => (
        <article className="delivery-case-layout case-study" id={`case-${study.id}`} key={study.id} tabIndex={-1} aria-labelledby={`case-${study.id}-title`}>
          <dl className="delivery-case-facts">
            <div><dt>Focus</dt><dd>{study.label}</dd></div>
            <div><dt>Organization</dt><dd>{study.organization}</dd></div>
            <div><dt>Role</dt><dd>{study.role}</dd></div>
            <div><dt>When</dt><dd>{study.dates}</dd></div>
          </dl>
          <div className="delivery-case-copy">
            <h3 id={`case-${study.id}-title`} className="case-study-title">{study.title}</h3>
            <p>{study.summary}</p>
            <p className="delivery-case-note"><strong>Evidence status:</strong> {study.evidenceStatus}</p>
            <details className="case-study-details">
              <summary>Context, decisions, results and limitations</summary>
              <dl className="case-study-sections">
                {study.sections.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}
              </dl>
              <ul className="case-study-evidence" aria-label="Supporting evidence">
                {study.evidence.map((item) => <li key={item.label}>{item.href ? <a href={item.href} target="_blank" rel="noopener noreferrer">{item.label} ↗</a> : item.label}</li>)}
              </ul>
            </details>
          </div>
        </article>
      ))}
    </section>
  );
}

function ResumeSection() {
  const [primary] = resumeDownloads;
  const renderResume = ({ title, filename, className, description }: (typeof resumeDownloads)[number]) => (
    <article key={filename} className={`role-option ${className}`}>
      <h3>{title}</h3>
      <p>{description}</p><p>The December PDF retains my earlier headline. The publisher lists me as the sole author of Smart Charge Pro, correcting the credit in this copy. <a href="#research">See the publication record</a>.</p><span className="resume-document-meta">2 pages · PDF · December 2026</span>
      <a className="role-option-action" href={asset(filename)} target="_blank" rel="noopener noreferrer"
         aria-label={`View Resume PDF, ${title} (opens in a new tab)`}>View Resume PDF <ArrowIcon /></a>
    </article>
  );
  return (
    <section className="role-chooser" id="resume" tabIndex={-1} aria-labelledby="role-chooser-title">
      <div className="role-chooser-intro"><h2 id="role-chooser-title">Resume</h2></div>
      <div className="role-chooser-grid primary-resume-grid">{renderResume(primary)}</div>
    </section>
  );
}

const projectValue: Record<ProjectItem["id"], string> = {
  mcp: "Agent developers can block a denied call on the stdio route. In my local lab, I compared the policy decision with connector receipts and workspace changes. HTTP inspection alone cannot prevent an external call or confirm execution.",
  iam: "Cloud reviewers can decide which IAM grants to narrow before deployment. A controlled policy edit reduced static findings from 17 to zero. Effective access still depends on the AWS account and other policy layers.",
  supply: "Model reviewers can hold a download before loading it. Static checks flag dangerous serialization, incomplete inspection and changes from a trusted baseline. A clean result cannot establish model behavior. Release still depends on resolving gaps in format coverage and resource limits.",
  automotive: "Analysts can challenge a rule by rerunning the same 30 synthetic events. Raising the threshold from 25 to 40 removed the bulk-access finding. A higher threshold can also miss real incidents, so fewer alerts alone cannot justify the change."
};

function ProjectScene({ project }: { project: ProjectItem }) {
  return (
    <article className="project-scene leadership-project" id={project.id} tabIndex={-1}>
      <div className="project-summary">
        <div className="project-title-block">
          <h3>{project.name}</h3>
          <p className="project-value">{projectValue[project.id]}</p>
          <p className="project-status">Independent project · dated assessment PARTIAL · release pending</p>
          <div className="project-quick-links">
            <a href={project.caseStudy} target="_blank" rel="noopener noreferrer">Dated verification report <ArrowIcon /></a>
            <a href={project.repository} target="_blank" rel="noopener noreferrer">Repository <ArrowIcon /></a>
          </div>
        </div>
      </div>
      <details className="project-details">
        <summary>Technical strategy, architecture &amp; verification evidence</summary>
        <ArchitectureExplorer project={project} />
        <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
        <div className="project-metrics">{project.metrics.map((metric) => <span key={metric}>{metric}</span>)}</div>
        <div className="project-detail-grid">
          <section className="proof-panel proof-career">
            <h4>Engineering decisions and measured results</h4><p>{project.solution}</p>
            <ul>{project.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
          </section>
          <section className="proof-panel proof-builder">
            <h4>Architecture and evidence flow</h4>
            <div className="builder-sequence">{project.architecture.map((step, i) => <div key={step}><span>{String(i + 1).padStart(2, "0")}</span><strong>{step}</strong></div>)}</div>
          </section>
        </div>
        <div className="scope-line">
          <span>Evidence boundary</span><p>{project.history}</p><p>{project.testing}</p><p>{project.limitations}</p>
          <div className="scope-actions">
            <a href={project.review} target="_blank" rel="noopener noreferrer">Reviewed candidate</a>
            <a href={project.architectureUrl} target="_blank" rel="noopener noreferrer">Detailed architecture</a>
            <a href={project.notebook} target="_blank" rel="noopener noreferrer">Guided notebook</a>
          </div>
          <p>Notebook cells ran locally from fresh public checkouts; hosted Colab execution remains unverified. Choose the free CPU runtime.</p>
        </div>
      </details>
    </article>
  );
}

function WorkSection() {
  return (
    <section className="work-section" id="work" tabIndex={-1}>
      <div className="section-intro light" data-reveal>
        <h2>Security products</h2>
        <p>I built these projects to help developers and reviewers decide when to stop an action, narrow access or request more evidence. The reports describe specific test revisions. They do not establish current release readiness, customer adoption or production effectiveness.</p>

      </div>
      <div className="project-list">
        {resume.projects.map((project) => (
          <ProjectScene project={project} key={project.id} />
        ))}
      </div>
      <details className="secondary-resources" id="additional-projects">
        <summary>Dated verification evidence for all four products</summary>
        <p className="work-proof">The November 18, 2026 record counts 1,755 individual passing tests across separate candidate suites. Each assessment remains partial. <a href="https://github.com/poojakira/Pooja_Kiran_Portfolio_Website/blob/main/docs/ENGINEERING_EVIDENCE.md" target="_blank" rel="noopener noreferrer">Review the evidence register</a>.</p>
      </details>
    </section>
  );
}

function InvestigationCaseStudy() {
  const project = resume.projects.find(project => project.id === "automotive")!;
  const phases = [
    ["01 · Import", "Supply bounded synthetic FHIR AuditEvent JSON to the authenticated local API; unsupported or missing semantics stay explicit."],
    ["02 · Detect", "The canonical clinical detector evaluates the imported events using the case's allowed threshold."],
    ["03 · Correlate", "Findings group by organization, identity or resource fallback, and a fixed time bucket; grouping is not proof of malicious intent."],
    ["04 · Persist", "PostgreSQL retains the case, dataset and immutable run reports for later inspection."],
    ["05 · Challenge", "Review source and normalized evidence, change the threshold and rerun the same retained dataset."],
    ["06 · Compare", "Inspect the findings delta, reload the saved case and export a checksummed report with explicit uncertainty."]
  ] as const;
  return (
    <section className="investigation-case-study" id="investigation-case-study" aria-labelledby="investigation-heading">
      <div className="section-intro" data-reveal>
        <p className="eyebrow">Engineering case study · reviewed local candidate</p>
        <h2 id="investigation-heading">Investigate, challenge the rule, and reinvestigate.</h2>
        <p>To make a rule's conclusion reviewable, I connected synthetic event import, canonical detection and correlation, persisted run evidence, and a same-dataset threshold comparison. This illustration explains the actual local workflow.</p>
      </div>
      <div className="investigation-flow" aria-label="Six stages in the security investigation pipeline" data-reveal>
        {phases.map(([name, detail]) => <article key={name}><h3>{name}</h3><p>{detail}</p></article>)}
      </div>
      <div className="investigation-verification" data-reveal>
        <p><strong>Measured result:</strong> {project.testing}</p>
        <p><strong>Data and release boundary:</strong> {project.limitations}</p>
        <nav aria-label="Investigation platform engineering evidence">
          <a href={project.review} target="_blank" rel="noopener noreferrer">Review PR #58</a>
          <a href={project.caseStudy} target="_blank" rel="noopener noreferrer">Exact-source verification report</a>
          <a href={project.architectureUrl} target="_blank" rel="noopener noreferrer">Detailed architecture</a>
        </nav>
      </div>
    </section>
  );
}

function SecurityReviewCaseStudy() {
  const project = resume.projects.find(project => project.id === "mcp")!;
  const controls = [
    ["Local operator boundary", "Loopback binding and exact Host/Origin checks constrain the browser workbench to its documented local operator."],
    ["Authorization", "PolicyEngine and StdioMCPProxy evaluate permitted tools before invoking the fixed first-party fixture."],
    ["Constrained target", "Each run uses a disposable workspace; an operator cannot select a server executable, host path or outbound destination."],
    ["Failure visibility", "Timeout, crash and denied-operation checks preserve explicit non-invocation, failure and UNKNOWN outcomes."],
    ["Execution evidence", "Receipts and tool-side state distinguish a local decision from an action observed at the first-party target."],
    ["Remaining controls", "Arbitrary-server OS containment, complete MCP conformance, credential lifecycle and external-effect reconciliation remain incomplete."]
  ] as const;
  return (
    <section className="security-review-section" id="security-review">
      <div className="section-intro" data-reveal>
        <p className="eyebrow">Application security case study</p>
        <h2>Reviewing a bounded agent-to-tool execution path.</h2>
        <p>To make authorization claims inspectable, I connected the actual policy and proxy code to a fixed test server and checked receipts, state changes, negative paths and exported uncertainty.</p>
      </div>
      <div className="security-review-grid" data-reveal>
        {controls.map(([title, detail]) => <article key={title}><h3>{title}</h3><p>{detail}</p></article>)}
      </div>
      <div className="security-review-outcome" data-reveal>
        <div><span className="panel-label">Assessment boundary</span><p>{project.testing} These are bounded repository checks; current-source independent adversarial closure and production deployment approval are not established.</p></div>
        <a className="button button-dark" href={project.caseStudy} target="_blank" rel="noopener noreferrer">Read the source-scoped review</a>
      </div>
    </section>
  );
}

function DecisionPath() {
  return (
    <section className="decision-section">
      <div className="decision-copy" data-reveal>
        <p className="eyebrow">How I think</p>
        <h2>How I trace an action from request to evidence</h2>
        <p>
          I check who made the request, which tools they could reach, which action was authorized and what the system recorded.
        </p>
      </div>
      <div className="decision-track" data-reveal>
        {trustChain.map((item, index) => (
          <div key={item}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <strong>{item}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section className="experience-section" id="experience" tabIndex={-1}>
      <div className="section-intro" data-reveal>
        <h2>Experience</h2>
      </div>
      <div className="experience-list">
        {resume.experience.map((item) => (
          <article className="experience-row" key={item.role + item.dates} data-reveal>
            <div className="experience-time">
              <time>{item.dates}</time>
              <span>{item.location}</span>
            </div>
            <div className="experience-main">
              <h3>{item.role}</h3>
              <p className="experience-org">{item.organization}</p>
              {item.detail && <p className="experience-detail">{item.detail}</p>}
              <ul>{item.bullets.map((bullet) => <li key={bullet}>{bullet.split(/(\*\*[^*]+\*\*)/g).map((segment, partIndex) => segment.startsWith("**") && segment.endsWith("**") ? <strong key={partIndex}>{segment.slice(2, -2)}</strong> : segment)}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function EducationSection() {
  return (
    <section className="education-section" id="education" tabIndex={-1}>
      <div className="section-intro" data-reveal>
        <h2>Education</h2>
      </div>
      <div className="education-grid">
        {resume.education.map((item) => (
          <article key={item.school} data-reveal>
            <time>{item.dates}</time>
            <h3>{item.school}</h3>
            <p>{item.degree}</p>
            <span>{item.location}</span>
          </article>
        ))}
      </div>
      <p className="education-note">{resume.securityLearning}</p>
      <ul className="education-credentials">
        {resume.certifications.map((cert) => <li key={cert}>{cert}</li>)}
        <li>{resume.academicParticipation.role}, {resume.academicParticipation.title} ({resume.academicParticipation.dates}). {resume.academicParticipation.scope}</li>
      </ul>
    </section>
  );
}

function ResearchSection() {
  return (
    <section className="academic-section" id="research" tabIndex={-1} aria-labelledby="research-heading">
      <div className="section-intro" data-reveal>
        <h2 id="research-heading">Research and publications</h2>
      </div>
      <div className="academic-layout">
        <article className="academic-card" data-reveal>
          <span className="panel-label">EPS Research · Nov 2026 – Present · Contributor</span>
          <h3>AI agent security and governance</h3>
          <p>I write security requirements and acceptance criteria for governance research on AI agents, and report test results and open risks. The work is unpublished. <a href="#case-governance">Read the role summary</a>.</p>
          <a href="https://www.eps-research.com/about/" target="_blank" rel="noopener noreferrer">EPS Research contributors ↗</a>
        </article>
        <article className="academic-card" data-reveal>
          <span className="panel-label">IEEE INDICON 2023 · First-listed author</span>
          <h3>A Personalized E-Learning System Using Reinforcement Learning Through Satellite</h3>
          <p>Pooja Kiran, B K Swathi Prasad and Jayahar Sivasubramanian. 2023 IEEE 20th India Council International Conference (INDICON), pp. 800–805.</p>
          <a href="https://ieeexplore.ieee.org/document/10440852" target="_blank" rel="noopener noreferrer">IEEE publication ↗</a>
        </article>
        <div className="academic-credentials" data-reveal>
          <span className="panel-label">Sponsored undergraduate research</span>
          <h3>KSCST 46th Series · 2023</h3>
          <p>KSCST sanctioned ₹6,000 for team project 46S_BE_5506. I was one of three student contributors. I worked on adaptive learning software and coordinated research documentation under Dr. Jayahar Sivasubramanian.</p>
          <a href="https://www.kscst.org.in/spp/46_series/07_46S_SPP_Sanctioned_Projects.pdf#page=111" target="_blank" rel="noopener noreferrer">KSCST project record (PDF) ↗</a>
        </div>
        <article className="academic-card">
          <span className="panel-label">IOSR-JCE · July–August 2023 · Author</span>
          <h3>Smart Charge Pro: Empowering Future Mobility With Advanced Safety And Efficiency In Electric Vehicle Charging Infrastructure</h3>
          <p>Pooja Kiran. Volume 25, issue 4, series I, pp. 1–8.</p>
          <p>DOI 10.9790/0661-2504010108</p>
          <a href="https://www.iosrjournals.org/iosr-jce/papers/Vol25-issue4/Ser-1/A2504010108.pdf" target="_blank" rel="noopener noreferrer">Publisher PDF ↗</a>
        </article>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="contact-section" id="contact" tabIndex={-1}>
      <div className="contact-copy recruiter-contact" data-reveal>
        <h2>Contact Pooja</h2>
        <p>
          I&apos;m looking for full-time security product management and related technical product roles in AI security and identity. I&apos;m based in Arizona and open to relocating for on-site or hybrid roles.
        </p>
      </div>
      <div className="contact-actions" data-reveal>
        <a className="button button-dark" href={`mailto:${resume.email}`}>Email Pooja <ArrowIcon /></a>
        <a className="button button-light" href="#resume">View Resume</a>
        <a href={resume.links.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        <a href={resume.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        <a href={resume.links.orcid} target="_blank" rel="noopener noreferrer">ORCID ↗</a>
        <div>
          <span>{resume.email}</span>
          <span>{resume.location}</span>
        </div>
      </div>
    </section>
  );
}

export default function Portfolio() {
  return (
    <div className="portfolio-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <OutcomesSection />
        <Capabilities />
        <CaseStudiesSection />
        <WorkSection />
        <div className="technical-deep-dives"><details><summary>Two detailed technical walkthroughs and my security review framework</summary><InvestigationCaseStudy /><SecurityReviewCaseStudy /><DecisionPath /></details></div>
        <ExperienceSection />
        <EducationSection />
        <ResearchSection />
        <ResumeSection />
        <ContactSection />
      </main>
      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Pooja Kiran</span>
      </footer>
    </div>
  );
}

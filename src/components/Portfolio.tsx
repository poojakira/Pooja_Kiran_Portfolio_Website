"use client";

import { resume, resumeDownloads, trustChain, type ProjectItem } from "@/data/resume";
import ArchitectureExplorer from "@/components/ArchitectureExplorer";

const basePath = process.env.NODE_ENV === "production" ? "/Pooja_Kiran_Portfolio_Website" : "";
const asset = (path: string) => `${basePath}/${path.replace(/^\//, "")}`;
const tpmResumeUrl = asset(resumeDownloads[0].filename);

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h13M13 6l6 6-6 6" />
    </svg>
  );
}

const navigation = [
  ["#delivery", "Delivery"], ["#experience", "Experience"], ["#work", "Projects"],
  ["#research", "Research"],
  ["#explore", "Resumes"], ["#contact", "Contact"]
] as const;

const leadershipMetrics = [
  { value: "12+", label: "Engineering, QA and design professionals" },
  { value: ">92%", label: "Milestones delivered on time" },
  { value: "30%", label: "Lower post-release defect escape rate" }
] as const;

function Header() {
  return (
    <header className="site-header hero-header leadership-header">
      <a className="brand" href="#home" aria-label="Pooja Kiran home">
        <span className="brand-mark" aria-hidden="true">PK</span>
        <span><strong>POOJA KIRAN</strong><small>TECHNICAL PROGRAM MANAGEMENT</small></span>
      </a>
      <nav className="site-nav" aria-label="Primary navigation">
        {navigation.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
      </nav>
      <a className="resume-pill hero-talk" href="#contact">Contact</a>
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
        <h1 className="hero-dual-heading">Technical Program Manager</h1>
        <p className="hero-role-line">Software delivery · Cross-functional engineering · API security</p>
        <p className="hero-reference-subtitle">I coordinate software and API releases, translate customer requirements into delivery plans, manage dependencies and release risk, and work directly with engineering and QA. My software engineering background helps me make informed technical trade-offs.</p>
        <div className="hero-reference-actions">
          <a className="hero-primary" href={tpmResumeUrl} target="_blank" rel="noopener noreferrer">View TPM resume <ArrowIcon /></a>
          <a className="hero-secondary" href={`mailto:${resume.email}`}>Email Pooja</a>
        </div>
        <div className="hero-role-links">
          <a href="#explore">Resumes by role</a>
          <a href="#delivery">Delivery case study</a>
        </div>
        <div className="hero-proof-strip" id="impact" aria-label="Professional delivery scope and outcomes">
          {leadershipMetrics.map((metric) => <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}
          <small>Professional delivery outcomes from my Aug 2023 to Jul 2024 TPM role (owner-reported).</small>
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

function DeliveryCase() {
  return (
    <section className="delivery-case" id="delivery" tabIndex={-1} aria-labelledby="delivery-case-heading">
      <div className="delivery-case-heading">
        <p className="eyebrow">Professional case study</p>
        <h2 id="delivery-case-heading">Coordinating software releases and reducing release risk</h2>
      </div>
      <div className="delivery-case-layout">
        <dl className="delivery-case-facts">
          <div><dt>Role</dt><dd>Technical Program Manager</dd></div>
          <div><dt>When</dt><dd>Aug 2023 – Jul 2024</dd></div>
          <div><dt>Scope</dt><dd>Software, cloud, and API delivery</dd></div>
          <div><dt>Stakeholders</dt><dd>Client teams in the U.S. and India</dd></div>
        </dl>
        <div className="delivery-case-copy">
          <h3>Planning and stakeholder decisions</h3>
          <p>I turned roadmaps into sprint commitments and resource plans. I tracked dependencies across engineering, QA, and design, and used weekly reports on delivery pace, capacity, and risk to align client teams on phased releases.</p>
          <h3>Release readiness and risk management</h3>
          <p>I added API security reviews, threat modeling, and automated release checks. I also used root-cause analysis to follow up on defects. During this period, over 92% of milestones were delivered on time and the post-release defect escape rate fell by 30%.</p>
          <p className="delivery-case-note">Employer name is confidential; outcomes are owner-reported. This describes delivery across the stated role, not a single named product launch.</p>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="about-section" id="about" tabIndex={-1} aria-labelledby="about-heading">
      <div className="about-intro" data-reveal>
        <h2 id="about-heading">{resume.about.title}</h2>
      </div>
      <div className="about-copy" data-reveal>
        {resume.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </section>
  );
}

function ResumeSection() {
  return (
    <section className="role-chooser" id="explore" tabIndex={-1} aria-labelledby="role-chooser-title">
      <div className="role-chooser-intro" data-reveal>
        <h2 id="role-chooser-title">Resume</h2><p>Start with my Technical Program Manager resume. Additional versions are available for specialized roles.</p>
      </div>

      <div className="role-chooser-grid">
        {resumeDownloads.slice(0, 1).map(({ title, filename, className, description }) => (
          <article key={filename} className={`role-option ${className}`} data-reveal>
            <h3>{title}</h3>
            <p>{description}</p><span className="resume-document-meta">2 pages · PDF · December 2026</span>
            <a className="role-option-action" href={asset(filename)} target="_blank" rel="noopener noreferrer"
               aria-label={`View the ${title} resume PDF in a new tab`}>
              View Resume PDF <ArrowIcon />
            </a>
          </article>
        ))}
      </div>
      <details className="resume-alternatives"><summary>Additional role-specific resumes</summary>
        <div className="role-chooser-grid">
          {resumeDownloads.slice(1).map(({ title, filename, className, description }) => (
            <article key={filename} className={`role-option ${className}`}>
              <h3>{title}</h3><p>{description}</p><span className="resume-document-meta">2 pages · PDF · December 2026</span>
              <a className="role-option-action" href={asset(filename)} target="_blank" rel="noopener noreferrer" aria-label={`View the ${title} resume PDF in a new tab`}>View Resume PDF <ArrowIcon /></a>
            </article>
          ))}
        </div>
      </details>
    </section>
  );
}

const projectValue: Record<ProjectItem["id"], string> = {
  mcp: "Did the agent’s tool call actually run? The gateway lets a reviewer compare the policy decision, the tool’s receipt, and what changed in a test workspace.",
  iam: "Help cloud teams review IAM changes and identify policy risks before granting broader access.",
  supply: "Surface model artifact risks without executing the downloaded artifact.",
  automotive: "Help investigators challenge a detection rule against the same retained synthetic dataset."
};

function ProjectScene({ project }: { project: ProjectItem }) {
  return (
    <article className="project-scene leadership-project" id={project.id} tabIndex={-1}>
      <div className="project-summary">
        <div className="project-title-block">
          <h3>{project.name}</h3>
          <p className="project-value">{projectValue[project.id]}</p>
          <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
          <p>Independent engineering candidate · partial release assessment</p>
          <div className="project-quick-links">
            <a href={project.caseStudy} target="_blank" rel="noopener noreferrer">Verification report <ArrowIcon /></a>
            <a href={project.repository} target="_blank" rel="noopener noreferrer">Repository <ArrowIcon /></a>
          </div>
        </div>
      </div>
      <details className="project-details">
        <summary>Architecture, test results and limitations</summary>
        <div className="project-metrics">{project.metrics.map((metric) => <span key={metric}>{metric}</span>)}</div>
        <ArchitectureExplorer project={project} />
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
        <h2>Independent security engineering</h2>
        <p>I built tools for reviewing AI agent actions, cloud permissions, model files, and security alerts. Each project includes an architecture walkthrough and a report on what I verified.</p>
        <p className="work-proof">These are independent engineering candidates, not commercial deployments. All four release assessments remain partial. <a href="https://github.com/poojakira/Pooja_Kiran_Portfolio_Website/blob/main/docs/ENGINEERING_EVIDENCE.md" target="_blank" rel="noopener noreferrer">See what the tests covered</a>.</p>
      </div>
      <div className="project-list">
        {resume.projects.filter((project) => project.id === "mcp" || project.id === "supply").map((project) => (
          <ProjectScene project={project} key={project.id} />
        ))}
        <details className="additional-projects"><summary>Additional engineering projects: IAM policy review and security investigation</summary>
          {resume.projects.filter((project) => project.id === "iam" || project.id === "automotive").map((project) => <ProjectScene project={project} key={project.id} />)}
        </details>
      </div>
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
        <h2>Security is a chain of decisions, not a decorative layer.</h2>
        <p>
          Whether I am thinking as an engineer or as a builder, I keep the same spine: identity, authority, execution,
          telemetry, and evidence.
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

function SkillsSection() {
  return (
    <section className="skills-section" id="skills" tabIndex={-1}>
      <div className="section-intro" data-reveal>
        <h2>Skills</h2>
      </div>
      <div className="skills-grid">
        {resume.skillGroups.map((group) => (
          <article key={group.label} data-reveal>
            <h3>{group.label}</h3>
            <div>{group.items.map((item) => <span key={item}>{item}</span>)}</div>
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
            <strong>{item.score}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}

function AcademicParticipationSection() {
  const item = resume.academicParticipation;

  return (
    <section className="academic-section" id="academic-participation">
      <div className="section-intro" data-reveal>
        <h2>Academic projects and credentials</h2>
      </div>
      <div className="academic-layout">
        <article className="academic-card" data-reveal>
          <span className="panel-label">{item.role} · {item.dates}</span>
          <h3>{item.title}</h3>
          <p className="academic-org">{item.organization}</p>
          <p>{item.description}</p>
          <p className="academic-scope"><strong>Participation scope:</strong> {item.scope}</p>
          <div className="academic-tags" aria-label="Academic participation focus areas">
            {item.tags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
        </article>
        <aside className="academic-credentials" data-reveal>
          <span className="panel-label">Credentials</span>
          {resume.certifications.map((cert) => <p key={cert}>{cert}</p>)}
        </aside>
      </div>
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
          <span className="panel-label">IEEE INDICON 2023 · First-listed author</span>
          <h3>A Personalized E-Learning System Using Reinforcement Learning Through Satellite</h3>
          <p>Adaptive mathematics learning using Q-learning, evaluated across three learner scenarios and ten episodes each.</p>
          <a href="https://ieeexplore.ieee.org/document/10440852" target="_blank" rel="noopener noreferrer">IEEE publication ↗</a>
        </article>
        <aside className="academic-credentials" data-reveal>
          <span className="panel-label">Sponsored undergraduate research</span>
          <h3>KSCST 46th Series · 2023</h3>
          <p>Contributed adaptive learning software to KSCST-funded project 46S_BE_5506 and coordinated research documentation within a three-student team.</p>
          <a href={resume.links.orcid} target="_blank" rel="noopener noreferrer">Research record on ORCID ↗</a>
        </aside>
        <article className="academic-card"><span className="panel-label">IOSR-JCE · 2023 · Co-author</span><h3>Smart Charge Pro</h3><p>Research on electric vehicle charging infrastructure.</p><a href={resume.links.orcid} target="_blank" rel="noopener noreferrer">Research profile on ORCID ↗</a></article>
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
          I&apos;m seeking full-time U.S. technical program management and technical project management roles, particularly software delivery and security-related programs. Open to relocation for on-site or hybrid work.
        </p>
      </div>
      <div className="contact-actions" data-reveal>
        <a className="button button-dark" href={`mailto:${resume.email}`}>Email Pooja <ArrowIcon /></a>
        <a className="button button-light" href="#explore">View Resumes</a>
        <a href={resume.links.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        <a href={resume.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        <a href={resume.links.orcid} target="_blank" rel="noopener noreferrer">ORCID ↗</a>
        <div>
          <span>{resume.email}</span>
          <span>{resume.phone}</span>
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
        <DeliveryCase />
        <AboutSection />
        <ExperienceSection />
        <ResumeSection />
        <WorkSection />
        <div className="technical-deep-dives"><details><summary>Explore two detailed technical case studies and my decision framework</summary><InvestigationCaseStudy /><SecurityReviewCaseStudy /><DecisionPath /></details></div>
        <ResearchSection />
        <SkillsSection />
        <EducationSection />
        <AcademicParticipationSection />
        <ContactSection />
      </main>
      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Pooja Kiran</span>
      </footer>
    </div>
  );
}

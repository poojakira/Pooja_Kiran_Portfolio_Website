"use client";

import { resume, resumeDownloads, trustChain, type ProjectItem } from "@/data/resume";

const basePath = process.env.NODE_ENV === "production" ? "/Pooja_Kiran_Portfolio_Website" : "";
const asset = (path: string) => `${basePath}/${path.replace(/^\//, "")}`;

const projectPosters: Record<ProjectItem["id"], string> = {
  mcp: asset("mcp-reviewed-evidence.svg"),
  iam: asset("iam-reviewed-evidence.svg"),
  supply: asset("supply-reviewed-evidence.svg"),
  automotive: asset("automotive-reviewed-evidence.svg"),
};

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h13M13 6l6 6-6 6" />
    </svg>
  );
}

const navigation = [
  ["#about", "About"], ["#experience", "Experience"], ["#work", "Projects"],
  ["#research", "Research"], ["#skills", "Skills"], ["#education", "Education"],
  ["#explore", "Resumes"], ["#contact", "Contact"]
] as const;

const leadershipMetrics = [
  { value: ">92%", label: "On-time milestones", detail: "Reported delivery outcome at Vanguard Sourcing" },
  { value: "30%", label: "Fewer defect escapes", detail: "Reported reduction in post-release defect escape rates" },
  { value: "12+", label: "Technical professionals", detail: "3 cross-functional engineering, QA and design squads" },
  { value: "1,755", label: "Passing candidate tests", detail: "Four November 18, 2026 reviewed engineering candidates" }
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
        <h1 className="hero-dual-heading">Turning complex technology into measurable outcomes.</h1>
        <p className="hero-role-line">Technical Program Manager · AI Governance · Cybersecurity · Engineering Delivery</p>
        <p className="hero-reference-subtitle">5+ years of combined experience in engineering, technical program management and applied research, including 3+ years of full-time professional experience and one year as a TPM.</p>
        <div className="hero-reference-actions">
          <a className="hero-primary" href="#explore">View Resumes <ArrowIcon /></a>
          <a className="hero-secondary" href="#experience">Professional Experience <ArrowIcon /></a>
          <a className="hero-secondary" href="#work">Engineering Work</a>
        </div>
        <div className="hero-proof-strip" aria-label="Selected professional and engineering outcomes">
          {leadershipMetrics.map((metric) => <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}
          <small>Employment outcomes are owner-reported. Test counts are scoped to reviewed candidates, not production deployments.</small>
        </div>
      </div>
      <figure className="hero-photo-reference">
        <div className="hero-photo-frame">
          <img src={asset("pooja-portrait.webp")} alt="Pooja Kiran" width="900" height="1100" fetchPriority="high" />
        </div>
        <figcaption className="hero-signature-quote"><span>Technical strategy. Engineering judgment. Accountable delivery.</span></figcaption>
      </figure>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="about-section" id="about" tabIndex={-1} aria-labelledby="about-heading">
      <div className="about-intro" data-reveal>
        <p className="eyebrow">About me</p>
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
        <p className="eyebrow">For recruiters &amp; hiring teams</p>
        <h2 id="role-chooser-title">Resumes</h2>
      </div>

      <div className="role-chooser-grid">
        {resumeDownloads.map(({ title, filename, className, description }) => (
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
    </section>
  );
}

function LeadershipHighlights() {
  return (
    <section className="leadership-highlights" id="impact" aria-labelledby="leadership-highlights-heading" tabIndex={-1}>
      <div className="leadership-highlights-intro">
        <p className="eyebrow">Professional delivery & engineering evidence</p>
        <h2 id="leadership-highlights-heading">Results, not just responsibilities.</h2>
      </div>
      <div className="leadership-highlights-grid">
        {leadershipMetrics.map((metric) => <article key={metric.label}>
          <span className="leadership-highlight-number">{metric.value}</span>
          <h3>{metric.label}</h3><p>{metric.detail}</p>
        </article>)}
      </div>
      <p className="impact-note">The delivery and quality percentages are reported employment outcomes. The engineering total is 834 + 272 + 317 + 332 passing individual tests, excluding skipped tests and separate native subtests.</p>
      <a className="leadership-highlights-link" href="#experience">Read the full experience <ArrowIcon /></a>
    </section>
  );
}

const projectValue: Record<ProjectItem["id"], string> = {
  mcp: "Make agent-tool authorization decisions and actual execution reviewable before relying on automation.",
  iam: "Help cloud teams review IAM changes and identify policy risks before granting broader access.",
  supply: "Surface model artifact risks without executing the downloaded artifact.",
  automotive: "Help investigators challenge a detection rule against the same retained synthetic dataset."
};

function ProjectScene({ project, index }: { project: ProjectItem; index: number }) {
  return (
    <article className="project-scene leadership-project" id={project.id} tabIndex={-1}>
      <div className="project-summary">
        <div className="project-title-block">
          <p className="eyebrow">Selected engineering work {String(index + 1).padStart(2, "0")}</p>
          <h3>{project.name}</h3>
          <p className="project-value">{projectValue[project.id]}</p>
          <p>{project.problem}</p>
          <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
          <div className="project-metrics">{project.metrics.map((metric) => <span key={metric}>{metric}</span>)}</div>
          <div className="project-quick-links">
            <a href={project.caseStudy} target="_blank" rel="noopener noreferrer">Verification report <ArrowIcon /></a>
            <a href={project.repository} target="_blank" rel="noopener noreferrer">Repository <ArrowIcon /></a>
          </div>
        </div>
        <div className="poster-object">
          <div className="poster-frame"><img src={projectPosters[project.id]} loading="lazy" alt={project.name + " November 18, 2026 reviewed candidate evidence poster"} /></div>
          <span className="poster-caption">November 18, 2026 reviewed candidate · PARTIAL · not default-branch CI</span>
        </div>
      </div>
      <details className="project-details">
        <summary>Technical strategy, architecture &amp; verification evidence</summary>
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
        <p className="eyebrow">Four security trust boundaries</p>
        <h2>Engineering solutions for trustworthy technology.</h2><p>Four independent builds, each with a defined problem, architecture, measured results and explicit limitations. These are reviewed candidates, not production releases.</p>
      </div>
      <div className="project-list">
        {resume.projects.map((project, index) => (
          <ProjectScene project={project} index={index} key={project.id} />
        ))}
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
        <p className="eyebrow">Professional delivery and independent research</p><h2>Experience &amp; career progression</h2><p>Full-time employment, part-time academic work, short-term collaboration and independent research are identified separately.</p>
      </div>
      <div className="experience-list">
        {resume.experience.map((item, index) => (
          <article className="experience-row" key={item.role + item.dates} data-reveal>
            <div className="experience-time">
              <span className="experience-index">{String(index + 1).padStart(2, "0")}</span>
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
        <p className="eyebrow">Capabilities</p>
        <h2>Capabilities for complex technology programs.</h2>
      </div>
      <div className="skills-grid">
        {resume.skillGroups.map((group, index) => (
          <article key={group.label} data-reveal>
            <span className="skill-index">0{index + 1}</span>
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
        <p className="eyebrow">Education & credentials</p>
        <h2>Information technology, computer science foundations, and cloud training.</h2>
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
        <p className="eyebrow">Academic &amp; AI participation</p>
        <h2>Additional academic participation &amp; credentials.</h2>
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
        <p className="eyebrow">Research &amp; publications</p>
        <h2 id="research-heading">Applied research with traceable evidence.</h2>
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
        <p className="eyebrow">Recruiting &amp; collaboration</p>
        <h2>Building complex technology programs?</h2>
        <p>
          I&apos;m interested in U.S.-based technical program management, engineering program leadership, AI and security programs, and research program management. Open to relocation and on-site or hybrid opportunities.
        </p>
      </div>
      <div className="contact-actions" data-reveal>
        <a className="button button-dark" href={`mailto:${resume.email}`}>Contact Pooja <ArrowIcon /></a>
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
        <LeadershipHighlights />
        <AboutSection />
        <ExperienceSection />
        <WorkSection />
        <div className="technical-deep-dives"><details><summary>Explore two detailed technical case studies and my decision framework</summary><InvestigationCaseStudy /><SecurityReviewCaseStudy /><DecisionPath /></details></div>
        <ResearchSection />
        <SkillsSection />
        <EducationSection />
        <AcademicParticipationSection />
        <ResumeSection />
        <ContactSection />
      </main>
      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Pooja Kiran</span>
        <span>Technical Program Management × Engineering × AI Research</span>
      </footer>
    </div>
  );
}

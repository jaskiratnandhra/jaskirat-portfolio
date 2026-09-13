import Interactions from "./interactions";

const experience = [
  {
    dates: "Sep 2026 — Present",
    company: "Solar Turbines",
    location: "San Diego, CA",
    role: "GenAI Developer",
    current: true,
    summary:
      "Building enterprise conversational agents that make complex operational information easier for internal business teams to access and understand.",
    highlights: [
      "Developing agent experiences across Snowflake and AWS Bedrock.",
      "Working with structured data and unstructured technical content, including documents, drawings, agreements, and bills of materials.",
      "Enabling agents to retrieve knowledge, query governed databases, call tools, and produce decision-ready answers.",
    ],
    skills: ["AI Agents", "Snowflake", "AWS Bedrock", "Python"],
  },
  {
    dates: "Apr 2025 — Aug 2026",
    company: "Solar Turbines",
    location: "San Diego, CA",
    role: "Data Engineer",
    summary:
      "Built enterprise data pipelines, manufacturing models, and operational analytics used by engineering and business teams.",
    highlights: [
      "Developed Snowflake and Matillion pipelines integrating manufacturing and enterprise data.",
      "Created production scoreboards, labor-utilization analytics, and planning models across operational workflows.",
      "Improved reporting reliability and reduced manual work through reusable data models and automation.",
    ],
    skills: ["Snowflake", "Matillion", "SQL", "Oracle", "AWS", "Tableau"],
  },
  {
    dates: "Oct 2024 — Apr 2025",
    company: "Fluidra North America",
    location: "Carlsbad, CA",
    role: "Customer Data Specialist",
    summary:
      "Connected customer, sales, and operational data to executive analytics, forecasting, and automated business workflows.",
    highlights: [
      "Built approximately 50 data-quality KPIs across CRM and enterprise systems.",
      "Automated recurring processes, saving approximately 12 hours of manual work each month.",
      "Developed forecasting models and analytics that supported North American operations.",
    ],
    skills: ["Snowflake", "Power BI", "Python", "Salesforce", "Power Automate"],
  },
  {
    dates: "Jun 2024 — Oct 2024",
    company: "SamTrans",
    location: "San Carlos, CA",
    role: "IT Summer Intern",
    summary:
      "Created operational analytics and automation for public-transportation business processes.",
    highlights: [
      "Built Power BI reporting from Excel, Power Apps, and SharePoint sources.",
      "Used Python, OCR, and Power Automate to reduce repetitive work by approximately 15 hours per month.",
    ],
    skills: ["Power BI", "Python", "Power Automate", "OCR"],
  },
  {
    dates: "May 2023 — Aug 2023",
    company: "Solar Turbines",
    location: "San Diego, CA",
    role: "Finance Services Technician — Analytics Intern",
    summary:
      "Supported analytics and data initiatives spanning graph visualization, Snowflake data preparation, and predictive maintenance.",
    highlights: [],
    skills: ["AWS Neptune", "Snowflake", "Excel", "Analytics"],
  },
  {
    dates: "2021 — 2022",
    company: "Lectrix E-Vehicle · ResoluteAI",
    location: "India",
    role: "Data Science & Machine Learning Intern",
    summary:
      "Built my foundation through recommendation systems, IoT analysis, computer vision datasets, automation, and machine-learning prototypes.",
    highlights: [],
    skills: ["Python", "Machine Learning", "Computer Vision", "MongoDB"],
  },
];

const projects = [
  {
    label: "Healthcare Data Engineering",
    title: "ClaimFlow Claims Intelligence",
    description:
      "An end-to-end platform processing 857K+ synthetic CMS claim records through Airflow orchestration, privacy-aware modeling, quality validation, and explainable peer benchmarking.",
    tech: "Python · Airflow · DuckDB · Parquet · Docker · Next.js",
    demo: "https://claimflow-healthcare-claims-intelli.vercel.app/",
    github:
      "https://github.com/jaskiratnandhra/claimflow-healthcare-claims-intelligence",
    flow: ["CMS claims", "Airflow pipeline", "Analytics"],
  },
  {
    label: "AWS Lakehouse",
    title: "Multi-Source Iceberg Lakehouse",
    description:
      "An AWS data platform integrating IoT, ERP, and CRM-style sources into incremental Apache Iceberg tables and analytics-ready marts.",
    tech: "AWS · Iceberg · Glue · Spark · Athena · Step Functions",
    demo:
      "https://multi-source-integration-to-iceberg-lakehouse-marts.streamlit.app/",
    github:
      "https://github.com/jaskiratnandhra/Multi-Source-Integration-to-Iceberg-Lakehouse-Marts",
    flow: ["IoT · ERP · CRM", "Iceberg lakehouse", "Data marts"],
  },
  {
    label: "Machine Learning",
    title: "Azure Predictive Maintenance",
    description:
      "A predictive-maintenance application that turns equipment telemetry into failure-risk insights and practical maintenance recommendations.",
    tech: "Azure · Python · Machine Learning · Streamlit",
    demo: "https://microsoft-azure-predictive-maintenance-2026.streamlit.app/",
    github:
      "https://github.com/jaskiratnandhra/Microsoft-Azure-Predictive-Maintenance",
    flow: ["Sensor data", "ML model", "Risk insight"],
  },
];

const skillGroups = [
  ["Agent & AI", "Snowflake AI · AWS Bedrock · Agent workflows · Retrieval · Machine learning"],
  ["Data Engineering", "Snowflake · Matillion · Airflow · Spark · dbt · Iceberg · ETL/ELT"],
  ["Languages & Cloud", "Python · SQL · JavaScript · AWS · Azure · Docker · Git"],
  ["Analytics", "Tableau · Power BI · Power Query · Pandas · scikit-learn"],
];

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
      <path
        d="M3 13 13 3m0 0H6m7 0v7"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ExternalLink({
  href,
  children,
  primary = false,
}: {
  href: string;
  children: React.ReactNode;
  primary?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={primary ? "button button-primary" : "button button-secondary"}
    >
      {children} <Arrow />
    </a>
  );
}

export default function Home() {
  return (
    <main id="top">
      <Interactions />
      <div className="scroll-progress" aria-hidden="true" />
      <nav className="navigation">
        <div className="container nav-content">
          <a className="brand" href="#top">
            Jaskirat<span>.</span>
          </a>
          <div className="nav-links">
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#about">About</a>
          </div>
          <a className="resume-link" href="/resume.pdf" target="_blank">
            Résumé <Arrow />
          </a>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="container hero-layout">
          <div className="hero-main" data-reveal>
            <p className="eyebrow">Hello, I&apos;m</p>
            <h1>Jaskirat Singh Nandhra.</h1>
            <p className="hero-role">
              GenAI Developer at <strong>Solar Turbines</strong>
            </p>
            <p className="hero-description">
              I build enterprise AI agents and trusted data platforms that help
              teams move from complex information to useful answers.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#experience">
                View my experience
              </a>
              <ExternalLink href="https://www.linkedin.com/in/-jaskirat-singh-nandhra/">
                LinkedIn
              </ExternalLink>
            </div>
          </div>

          <aside className="profile-card" data-reveal data-tilt>
            <div className="profile-status">
              <span />
              Professional snapshot
            </div>
            <h2>Enterprise AI + Data</h2>
            <p>Building practical systems for real business operations.</p>
            <dl>
              <div>
                <dt>Current</dt>
                <dd>GenAI Developer</dd>
              </div>
              <div>
                <dt>Company</dt>
                <dd>Solar Turbines</dd>
              </div>
              <div>
                <dt>Platforms</dt>
                <dd>Snowflake · Bedrock</dd>
              </div>
              <div>
                <dt>Credential</dt>
                <dd>SnowPro Core</dd>
              </div>
            </dl>
          </aside>
        </div>

        <div className="container career-strip" aria-label="Career progression">
          {[
            ["2021", "Machine Learning"],
            ["2022", "Data Science"],
            ["2025", "Data Engineering"],
            ["2026", "GenAI Development"],
          ].map(([year, label], index) => (
            <div key={year} className="career-step" data-reveal style={{ "--delay": `${index * 90}ms` } as React.CSSProperties}>
              <span>{year}</span>
              <strong>{label}</strong>
              {index < 3 && <i aria-hidden="true">→</i>}
            </div>
          ))}
        </div>
      </header>

      <section id="experience" className="section">
        <div className="container">
          <div className="section-heading" data-reveal>
            <div>
              <p className="eyebrow">Professional experience</p>
              <h2>Where I&apos;ve worked.</h2>
            </div>
            <p>
              A career built from machine learning and analytics into enterprise
              data engineering — and now GenAI development.
            </p>
          </div>

          <div className="experience-list">
            {experience.map((job, index) => (
              <article
                className={`experience-item${index >= 4 ? " earlier-role" : ""}`}
                key={job.dates + job.role}
                data-reveal
              >
                <div className="experience-meta">
                  <p>{job.dates}</p>
                  <span>{job.location}</span>
                </div>
                <div className="experience-body">
                  <div className="job-heading">
                    <div>
                      <h3>{job.company}</h3>
                      <p>{job.role}</p>
                    </div>
                    {job.current && <span className="current-badge">Current</span>}
                  </div>
                  <p className="job-summary">{job.summary}</p>
                  {job.highlights.length > 0 && (
                    <ul>
                      {job.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  )}
                  <div className="tags">
                    {job.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="section section-alt">
        <div className="container">
          <div className="section-heading" data-reveal>
            <div>
              <p className="eyebrow">Selected projects</p>
              <h2>What I&apos;ve built.</h2>
            </div>
            <p>
              Public projects that demonstrate practical data architecture,
              analytics, and machine-learning engineering.
            </p>
          </div>

          <div className="professional-work" data-reveal data-tilt>
            <div className="professional-label">
              <span>Professional work</span>
              <p>Details intentionally generalized</p>
            </div>
            <div>
              <p className="project-type">Enterprise GenAI · Solar Turbines</p>
              <h3>AI agents for business and operational knowledge</h3>
              <p>
                Building agents across Snowflake and AWS Bedrock that work with
                governed databases and technical documents, call analytical
                tools, and give internal teams faster access to contextual
                answers.
              </p>
            </div>
          </div>

          <div className="project-grid">
            {projects.map((project, index) => (
              <article
                className="project-card"
                key={project.title}
                data-reveal
                data-tilt
                style={{ "--delay": `${index * 90}ms` } as React.CSSProperties}
              >
                <div>
                  <div className="project-topline">
                    <div className="project-number">0{index + 1}</div>
                    <span>Architecture preview</span>
                  </div>
                  <div className="project-flow" aria-label={`${project.title} architecture`}>
                    {project.flow.map((step, stepIndex) => (
                      <div key={step}>
                        <span>{step}</span>
                        {stepIndex < project.flow.length - 1 && (
                          <i aria-hidden="true">→</i>
                        )}
                      </div>
                    ))}
                  </div>
                  <p className="project-type">{project.label}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                </div>
                <div>
                  <p className="project-tech">{project.tech}</p>
                  <div className="project-links">
                    <ExternalLink href={project.demo} primary>
                      Live demo
                    </ExternalLink>
                    <ExternalLink href={project.github}>GitHub</ExternalLink>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="more-projects" data-reveal>
            <p>More work</p>
            <div>
              <a
                href="https://iot-sensor-real-time-streaming-analytics.streamlit.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Real-Time IoT Sensor Analytics <Arrow />
              </a>
              <a
                href="https://batch-sensor-upload-to-bronze-silver-gold-lakehouse-aws.streamlit.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Bronze / Silver / Gold Sensor Lakehouse <Arrow />
              </a>
              <a
                href="https://github.com/jaskiratnandhra"
                target="_blank"
                rel="noopener noreferrer"
              >
                View all projects on GitHub <Arrow />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container about-layout" data-reveal>
          <div>
            <p className="eyebrow">About me</p>
            <h2>
              Data engineer by foundation.
              <span>GenAI developer by direction.</span>
            </h2>
          </div>
          <div className="about-body">
            <p>
              I&apos;m a GenAI Developer and Data Engineer based in San Diego.
              My background spans machine learning, analytics, automation,
              cloud data platforms, and enterprise manufacturing systems.
            </p>
            <p>
              Today, I bring those layers together to build AI agents that are
              grounded in reliable data, useful business context, and systems
              people can actually trust.
            </p>

            <div className="credentials">
              <div>
                <span>Education</span>
                <strong>M.S. Computer Science</strong>
                <p>San Diego State University · 2024</p>
              </div>
              <div>
                <span>Certification</span>
                <strong>SnowPro Core Certified</strong>
                <p>Snowflake · 2026</p>
              </div>
              <div>
                <span>Speaking</span>
                <strong>San Diego Python Users Group</strong>
                <p>Your AI Agent Is Only as Good as Your Data Platform</p>
              </div>
            </div>
          </div>
        </div>

        <div className="container skills" data-reveal>
          {skillGroups.map(([title, items]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{items}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="container contact-content" data-reveal>
          <p className="eyebrow">Contact</p>
          <h2>Let&apos;s build something useful.</h2>
          <p>
            I&apos;m always interested in thoughtful conversations about
            enterprise AI, data platforms, and practical technology.
          </p>
          <div className="hero-actions">
            <a
              className="button button-primary"
              href="mailto:jaskiratnandhra@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Email me <Arrow />
            </a>
            <ExternalLink href="https://www.linkedin.com/in/-jaskirat-singh-nandhra/">
              LinkedIn
            </ExternalLink>
            <ExternalLink href="https://github.com/jaskiratnandhra">
              GitHub
            </ExternalLink>
          </div>
        </div>
      </section>

      <footer>
        <div className="container footer-content">
          <p>© 2026 Jaskirat Singh Nandhra</p>
          <p>GenAI Developer · Data Engineer · San Diego</p>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}

export default function Home() {
  const solarSkills = [
    "Snowflake",
    "Python",
    "SQL",
    "Matillion",
    "AWS",
    "Tableau",
    "Power BI",
  ];

  const fluidraSkills = [
    "Snowflake",
    "Power BI",
    "Python",
    "Machine Learning",
    "Power Automate",
  ];

  const samtransSkills = [
    "Power BI",
    "Python",
    "Power Automate",
    "OCR",
    "Analytics",
  ];

  const projects = [
    {
      number: "02",
      category: "Healthcare Data Engineering",
      title: "ClaimFlow",
      subtitle: "Claims Intelligence",
      tech: "Python · Apache Airflow · DuckDB · Parquet · Next.js · Docker",
      description:
        "An end-to-end healthcare claims platform processing 857K+ synthetic CMS claim records through privacy-aware canonical modeling, data-quality validation, payment intelligence, and explainable peer benchmarking across 759K+ claims.",
      demo:
        "https://claimflow-healthcare-claims-intelli.vercel.app/",
      github:
        "https://github.com/jaskiratnandhra/claimflow-healthcare-claims-intelligence",
      glow: "bg-teal-500/20",
    },
    {
      number: "03",
      category: "Lakehouse Architecture",
      title: "Multi-Source",
      subtitle: "Iceberg Lakehouse",
      tech: "AWS · S3 · Glue · Iceberg · Athena · Step Functions",
      description:
        "A multi-source data platform integrating operational datasets into an Apache Iceberg lakehouse architecture for scalable analytics and curated data marts.",
      demo:
        "https://multi-source-integration-to-iceberg-lakehouse-marts.streamlit.app/",
      github:
        "https://github.com/jaskiratnandhra/Multi-Source-Integration-to-Iceberg-Lakehouse-Marts",
      glow: "bg-blue-500/20",
    },
    {
      number: "04",
      category: "Real-Time Analytics",
      title: "Real-Time IoT",
      subtitle: "Sensor Analytics",
      tech: "Python · Streaming · IoT · Sensor Data",
      description:
        "A real-time analytics application for ingesting, processing, and exploring IoT sensor data through an interactive Streamlit interface.",
      demo:
        "https://iot-sensor-real-time-streaming-analytics.streamlit.app/",
      github:
        "https://github.com/jaskiratnandhra/IoT-Sensor-Real-Time-Streaming-Analytics",
      glow: "bg-cyan-500/20",
    },
    {
      number: "05",
      category: "Machine Learning",
      title: "Azure Predictive",
      subtitle: "Maintenance",
      tech: "Microsoft Azure · Python · Machine Learning · Streamlit",
      description:
        "A predictive maintenance application designed to identify equipment failure risk and surface model-driven maintenance insights.",
      demo:
        "https://microsoft-azure-predictive-maintenance-2026.streamlit.app/",
      github:
        "https://github.com/jaskiratnandhra/Microsoft-Azure-Predictive-Maintenance",
      glow: "bg-purple-500/20",
    },
    {
      number: "06",
      category: "AWS Data Engineering",
      title: "Bronze · Silver · Gold",
      subtitle: "Sensor Lakehouse",
      tech: "AWS · Lakehouse · Medallion Architecture · Streamlit",
      description:
        "A batch sensor data pipeline demonstrating Bronze, Silver, and Gold data layers for transforming raw operational data into analytics-ready datasets.",
      demo:
        "https://batch-sensor-upload-to-bronze-silver-gold-lakehouse-aws.streamlit.app/",
      github:
        "https://github.com/jaskiratnandhra/Batch-Sensor-Upload-to-Bronze_Silver_Gold-Lakehouse-AWS",
      glow: "bg-emerald-500/20",
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-black text-white">
      {/* Navigation */}
      <nav className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-black/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-10">
          <a
            href="#"
            className="text-sm font-semibold tracking-tight transition-opacity hover:opacity-60"
          >
            Jaskirat.
          </a>

          <div className="flex items-center gap-4 text-xs text-zinc-400 sm:gap-6 sm:text-sm">
            <a href="#work" className="transition-colors hover:text-white">
              Work
            </a>

            <a
              href="#experience"
              className="transition-colors hover:text-white"
            >
              Experience
            </a>

            <a href="#about" className="transition-colors hover:text-white">
              About
            </a>

            <a href="#contact" className="transition-colors hover:text-white">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative flex min-h-screen items-center justify-center px-6 pt-16">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/[0.05] blur-[150px]" />

        <div className="relative mx-auto w-full max-w-7xl">
          <p className="animate-fade-up mb-6 text-sm font-medium uppercase tracking-[0.25em] text-zinc-500">
            Data Engineer · AI Builder
          </p>

          <h1 className="animate-fade-up-delay-1 max-w-6xl text-5xl font-semibold leading-[0.95] tracking-[-0.05em] sm:text-7xl md:text-8xl lg:text-9xl">
            I build data systems
            <span className="block text-zinc-500">
              that turn complexity
            </span>
            into decisions.
          </h1>

          <div className="animate-fade-up-delay-2 mt-10 flex max-w-3xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <p className="max-w-xl text-lg leading-8 text-zinc-400 md:text-xl">
              Data Engineer building cloud data platforms, manufacturing
              analytics, and AI-powered applications with Snowflake, Python,
              SQL, and AWS.
            </p>

            <a
              href="#work"
              className="group inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-all duration-300 hover:scale-[1.03] hover:bg-zinc-200"
            >
              View my work
              <span className="transition-transform duration-300 group-hover:translate-y-1">
                ↓
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="border-t border-white/10 px-6 py-24 md:py-32">
        <div className="mx-auto max-w-7xl">
          <p className="mb-12 text-sm font-medium uppercase tracking-[0.25em] text-zinc-500">
            Impact
          </p>

          <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
            {[
              ["10+", "Data pipelines built"],
              ["80%", "Less manual reporting"],
              ["60%", "Faster dashboard refresh"],
              ["30+", "Engineers supported"],
            ].map(([number, label]) => (
              <div
                key={label}
                className="group transition-transform duration-300 hover:-translate-y-1"
              >
                <p className="text-5xl font-semibold tracking-tight transition-colors group-hover:text-zinc-300 md:text-6xl">
                  {number}
                </p>

                <p className="mt-3 text-sm text-zinc-500">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work */}
      <section
        id="work"
        className="scroll-mt-16 border-t border-white/10 px-6 py-24 md:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14">
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-zinc-500">
              Selected Work
            </p>

            <h2 className="max-w-4xl text-4xl font-semibold tracking-[-0.04em] sm:text-5xl md:text-7xl">
              Data engineering built
              <span className="block text-zinc-500">
                for the real world.
              </span>
            </h2>
          </div>

          {/* Professional Work */}
          <div className="group relative mb-6 min-h-[560px] overflow-hidden rounded-[32px] border border-white/10 bg-zinc-950 p-8 transition-all duration-500 hover:-translate-y-1 hover:border-white/20 md:p-12">
            <div className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-blue-500/20 blur-[120px] transition-all duration-700 group-hover:scale-125 group-hover:bg-blue-500/30" />

            <div className="relative z-10 flex min-h-[470px] flex-col justify-between">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
                  01 · Enterprise Data
                </p>

                <span className="rounded-full border border-white/10 px-4 py-2 text-xs text-zinc-400">
                  Professional Work
                </span>
              </div>

              <div>
                <p className="mb-4 text-sm text-zinc-500">
                  Snowflake · Matillion · Python · Oracle · AWS
                </p>

                <h3 className="max-w-4xl text-4xl font-semibold tracking-[-0.04em] sm:text-5xl md:text-7xl">
                  Manufacturing
                  <span className="block text-zinc-500">
                    Data Platform
                  </span>
                </h3>

                <p className="mt-7 max-w-2xl text-base leading-7 text-zinc-400 md:text-lg">
                  Building scalable pipelines and centralized data models that
                  transform manufacturing and enterprise data into reliable,
                  decision-ready analytics.
                </p>

                <div className="mt-8">
                  <span className="inline-flex rounded-full border border-white/10 px-5 py-2.5 text-sm text-zinc-500">
                    Enterprise case study · Internal systems protected
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Public Projects */}
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.number}
                className="group relative min-h-[520px] overflow-hidden rounded-[32px] border border-white/10 bg-zinc-950 p-8 transition-all duration-500 hover:-translate-y-1 hover:border-white/20 md:p-10"
              >
                <div
                  className={`absolute -right-32 -top-32 h-[430px] w-[430px] rounded-full ${project.glow} blur-[115px] transition-transform duration-700 group-hover:scale-125`}
                />

                <div className="relative z-10 flex min-h-[440px] flex-col justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
                      {project.number} · {project.category}
                    </p>
                  </div>

                  <div>
                    <p className="mb-4 text-sm leading-6 text-zinc-500">
                      {project.tech}
                    </p>

                    <h3 className="text-4xl font-semibold tracking-[-0.04em] md:text-5xl">
                      {project.title}
                      <span className="block text-zinc-500">
                        {project.subtitle}
                      </span>
                    </h3>

                    <p className="mt-6 max-w-xl leading-7 text-zinc-400">
                      {project.description}
                    </p>

                    <div className="mt-8 flex flex-wrap gap-3">
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-all duration-300 hover:scale-105 hover:bg-zinc-200"
                      >
                        Live Demo ↗
                      </a>

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:border-white/30 hover:bg-white hover:text-black"
                      >
                        GitHub ↗
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section
        id="experience"
        className="scroll-mt-16 border-t border-white/10 px-6 py-24 md:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-zinc-500">
            Experience
          </p>

          <h2 className="mb-20 max-w-5xl text-4xl font-semibold tracking-[-0.04em] sm:text-5xl md:text-7xl">
            Building systems
            <span className="block text-zinc-500">
              people actually use.
            </span>
          </h2>

          {/* Solar */}
          <div className="grid gap-8 border-t border-white/10 py-12 transition-colors hover:border-white/20 md:grid-cols-[1fr_2fr] md:py-16">
            <div>
              <p className="text-sm text-zinc-500">
                Apr 2025 — Present
              </p>

              <p className="mt-2 text-sm text-zinc-600">
                San Diego, California
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-semibold tracking-tight md:text-4xl">
                Solar Turbines
              </h3>

              <p className="mt-2 text-lg text-zinc-500">
                Data Engineer
              </p>

              <p className="mt-6 max-w-3xl text-base leading-8 text-zinc-400 md:text-lg">
                Designing enterprise data pipelines and analytics solutions
                across manufacturing systems using Snowflake, Matillion,
                Python, SQL, Oracle and AWS.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {solarSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 px-4 py-2 text-xs text-zinc-400 transition-colors hover:border-white/30 hover:text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Fluidra */}
          <div className="grid gap-8 border-t border-white/10 py-12 transition-colors hover:border-white/20 md:grid-cols-[1fr_2fr] md:py-16">
            <div>
              <p className="text-sm text-zinc-500">
                Oct 2024 — Apr 2025
              </p>

              <p className="mt-2 text-sm text-zinc-600">
                Carlsbad, California
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-semibold tracking-tight md:text-4xl">
                Fluidra North America
              </h3>

              <p className="mt-2 text-lg text-zinc-500">
                Customer Data Specialist
              </p>

              <p className="mt-6 max-w-3xl text-base leading-8 text-zinc-400 md:text-lg">
                Built Snowflake data pipelines, executive analytics,
                automation workflows and machine-learning forecasting
                solutions supporting North American operations.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {fluidraSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 px-4 py-2 text-xs text-zinc-400 transition-colors hover:border-white/30 hover:text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* SamTrans */}
          <div className="grid gap-8 border-y border-white/10 py-12 transition-colors hover:border-white/20 md:grid-cols-[1fr_2fr] md:py-16">
            <div>
              <p className="text-sm text-zinc-500">
                Jun 2024 — Oct 2024
              </p>

              <p className="mt-2 text-sm text-zinc-600">
                San Jose, California
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-semibold tracking-tight md:text-4xl">
                San Mateo County Transit District
              </h3>

              <p className="mt-2 text-lg text-zinc-500">
                Data Engineer
              </p>

              <p className="mt-6 max-w-3xl text-base leading-8 text-zinc-400 md:text-lg">
                Developed operational analytics and automated business
                processes using Power BI, Python, Power Automate and OCR
                technologies.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {samtransSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 px-4 py-2 text-xs text-zinc-400 transition-colors hover:border-white/30 hover:text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="scroll-mt-16 border-t border-white/10 px-6 py-24 md:py-40"
      >
        <div className="mx-auto max-w-7xl">
          <p className="mb-10 text-sm font-medium uppercase tracking-[0.25em] text-zinc-500">
            About Me
          </p>

          <div className="grid gap-16 md:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl md:text-7xl">
                Data is useful
                <span className="block text-zinc-500">
                  when it changes a decision.
                </span>
              </h2>
            </div>

            <div className="flex flex-col justify-end">
              <p className="text-lg leading-8 text-zinc-400">
                I&apos;m Jaskirat, a Data Engineer based in San Diego. I enjoy
                taking messy, disconnected data and turning it into systems
                that people can actually trust and use.
              </p>

              <p className="mt-6 text-lg leading-8 text-zinc-400">
                My work sits at the intersection of data engineering,
                analytics, cloud platforms and applied AI — from building
                enterprise pipelines in Snowflake to experimenting with
                intelligent data applications.
              </p>

              <p className="mt-6 text-lg leading-8 text-zinc-400">
                I hold a Master&apos;s degree in Computer Science from San
                Diego State University and I&apos;m especially interested in
                the future of AI-powered data engineering.
              </p>
            </div>
          </div>

          {/* About Cards */}
          <div className="mt-24 grid gap-6 md:grid-cols-3">
            {[
              {
                label: "Focus",
                title: "Data Engineering",
                text: "Building scalable, reliable pipelines and data platforms.",
              },
              {
                label: "Exploring",
                title: "AI + Data Agents",
                text: "Creating intelligent interfaces between people and enterprise data.",
              },
              {
                label: "Based In",
                title: "San Diego, CA",
                text: "Building data products at the intersection of technology and real-world operations.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="group rounded-[28px] border border-white/10 bg-zinc-950 p-8 transition-all duration-500 hover:-translate-y-1 hover:border-white/20 hover:bg-zinc-900"
              >
                <p className="text-sm uppercase tracking-[0.2em] text-zinc-600">
                  {card.label}
                </p>

                <p className="mt-12 text-2xl font-semibold">
                  {card.title}
                </p>

                <p className="mt-3 leading-7 text-zinc-500 transition-colors group-hover:text-zinc-400">
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="relative scroll-mt-16 border-t border-white/10 px-6 py-24 md:py-40"
      >
        <div className="pointer-events-none absolute bottom-0 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-blue-500/[0.05] blur-[150px]" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-8 text-sm font-medium uppercase tracking-[0.25em] text-zinc-500">
            Contact
          </p>

          <h2 className="max-w-5xl text-5xl font-semibold leading-[0.95] tracking-[-0.05em] sm:text-6xl md:text-8xl">
            Let&apos;s build
            <span className="block text-zinc-500">
              something useful.
            </span>
          </h2>

          <p className="mt-10 max-w-2xl text-lg leading-8 text-zinc-400 md:text-xl">
            Interested in data engineering, cloud platforms, analytics, or
            AI-powered data products? Let&apos;s connect.
          </p>

          <div className="mt-12 flex flex-wrap gap-4">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=jaskiratnandhra@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-all duration-300 hover:scale-105 hover:bg-zinc-200"
            >
              Email ↗
            </a>

            <a
              href="https://www.linkedin.com/in/-jaskirat-singh-nandhra/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-white hover:text-black"
            >
              LinkedIn ↗
            </a>

            <a
              href="https://github.com/jaskiratnandhra"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-white hover:text-black"
            >
              GitHub ↗
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-white hover:text-black"
            >
              Resume ↗
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Jaskirat Singh Nandhra</p>

          <a href="#" className="transition-colors hover:text-white">
            Back to top ↑
          </a>
        </div>
      </footer>
    </main>
  );
}

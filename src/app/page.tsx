export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex flex-col items-center px-6 lg:px-0">
        <div className="w-full max-w-[1200px]">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Education />
          <Skills />
        </div>
      </main>
      <Footer />
    </>
  );
}

/* ════════════════════════════════════════════════════
   NAV
   ════════════════════════════════════════════════════ */
function Nav() {
  return (
    <header className="sticky top-0 z-50 flex justify-center px-4 py-4">
      <nav className="w-full max-w-[900px] glass-card flex items-center justify-between rounded-[50px] px-8 py-4 border border-border-light">
        <a
          href="#"
          className="flex items-center gap-2.5 group"
        >
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-bg font-bold text-sm group-hover:scale-110 transition-transform">
            R
          </div>
          <span className="font-semibold text-text text-base tracking-tight">
            Rifqi
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-text-secondary">
          {[
            ["About", "#about"],
            ["Experience", "#experience"],
            ["Projects", "#projects"],
            ["Contact", "#contact"],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="hover:text-accent transition-colors duration-200 text-sm font-medium tracking-widest uppercase"
            >
              {label}
            </a>
          ))}
        </div>

        <a
          href="mailto:rifqisigwannugraha@gmail.com"
          className="hidden md:inline-flex bg-accent text-bg px-5 py-2 rounded-full text-sm font-semibold hover:bg-accent-light transition-all duration-200 shadow-lg shadow-accent/20"
        >
          Let&apos;s Connect
        </a>
      </nav>
    </header>
  );
}

/* ════════════════════════════════════════════════════
   HERO
   ════════════════════════════════════════════════════ */
function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-[90vh] pt-28 pb-20 text-center">
      <div className="glow-orb glow-orb-emerald w-[700px] h-[700px] -top-40 -right-40" />
      <div className="glow-orb glow-orb-teal w-[500px] h-[500px] -bottom-32 -left-32" />

      <div className="relative z-10 flex flex-col items-center gap-6 max-w-[800px]">
        {/* Label */}
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/30 bg-accent/5">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="text-accent text-xs font-semibold tracking-[0.3em] uppercase">
            Data Scientist
          </span>
        </div>

        {/* HEY */}
        <p className="text-text-secondary text-[1.5rem] md:text-[2rem] font-light tracking-tight">
          HEY,
        </p>

        {/* I&apos;m Name */}
        <h1 className="text-text-secondary text-[1.5rem] md:text-[2rem] font-light tracking-tight -mt-2">
          I&apos;m{" "}
          <span
            className="font-[family-name:var(--font-vast-shadow)] bg-gradient-to-b from-accent-light via-accent to-accent-glow bg-clip-text text-transparent text-hero block md:inline"
          >
            Rifqi Sigwan Nugraha
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-text-secondary text-lg md:text-xl max-w-[600px] leading-relaxed">
          Results-driven IT graduate from Telkom University and Bank Indonesia
          Scholarship Awardee. Building AI-powered systems, robust data
          pipelines, and scalable backend architectures.
        </p>

        {/* CTAs */}
        <div className="flex gap-4 mt-4">
          <a
            href="#contact"
            className="inline-flex bg-accent text-bg px-7 py-3 rounded-full text-base font-semibold hover:bg-accent-light transition-all duration-200 shadow-lg shadow-accent/25"
          >
            Let&apos;s Connect
          </a>
          <a
            href="https://www.linkedin.com/in/rifqi-sigwan-nugraha-b927971a0"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex border border-border-light text-text-secondary px-7 py-3 rounded-full text-base font-semibold hover:border-accent hover:text-accent transition-all duration-200"
          >
            LinkedIn ↗
          </a>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-10 mt-14">
          {[
            ["3.80", "GPA / 4.00"],
            ["6+", "Projects Shipped"],
            ["300+", "Households Impacted"],
            ["2×", "Innovillage Finalist"],
          ].map(([num, label]) => (
            <div key={label} className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-accent-light">
                {num}
              </p>
              <p className="text-sm text-text-muted mt-1">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs tracking-widest uppercase text-text-muted">
          Scroll
        </span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          className="text-accent"
        >
          <path
            d="M8 3v8M4 9l4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════
   ABOUT
   ════════════════════════════════════════════════════ */
function About() {
  return (
    <section id="about" className="py-24 lg:py-32">
      <SectionHeader label="About" title="Professional Summary" />

      <div className="bg-surface border border-border rounded-[40px] p-10 lg:p-16">
        <div className="max-w-[800px] mx-auto">
          <p className="text-text-secondary text-lg leading-relaxed">
            Information Technology graduate from{" "}
            <span className="text-accent font-semibold">Telkom University</span>{" "}
            and{" "}
            <span className="text-accent font-semibold">
              Bank Indonesia Scholarship Awardee
            </span>{" "}
            with a strong foundation in data science, artificial intelligence,
            and backend engineering. Experienced in architecting robust data
            pipelines, integrating machine learning models, and developing
            scalable AI-powered systems.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {[
              {
                icon: "🧠",
                title: "AI & ML",
                desc: "Video analytics, predictive models, intelligent assessment platforms",
              },
              {
                icon: "⚡",
                title: "Data Pipelines",
                desc: "ETL architecture, PostgreSQL optimization, real-time processing",
              },
              {
                icon: "🔧",
                title: "Full-Stack",
                desc: "Python, Next.js, PHP — API design to frontend delivery",
              },
            ].map(({ icon, title, desc }) => (
              <div
                key={title}
                className="bg-surface-light border border-border rounded-2xl p-6 flex flex-col gap-3 hover:border-accent/30 transition-colors duration-300"
              >
                <span className="text-3xl">{icon}</span>
                <h3 className="font-semibold text-text">{title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════
   EXPERIENCE
   ════════════════════════════════════════════════════ */
function Experience() {
  const experiences = [
    {
      role: "Co-Founder",
      org: "Plus The Site",
      period: "2025 – Present",
      achievements: [
        "Directed end-to-end digital platform development, aligning product roadmap with market requirements",
        "Synchronized team collaboration across design, development, and marketing workstreams",
        "Selected as participant of SIAP 2025 Acceleration Program by Kemenekraf",
      ],
    },
    {
      role: "Research Assistant",
      org: "Hardware & Embedded System Lab — Telkom University",
      period: "Sep 2024 – Jan 2026",
      achievements: [
        "Orchestrated research project timelines and data workflows for Embedded Systems, AI, and IoT applications",
        "Controlled end-to-end IoT deployment for water monitoring and flood detection impacting ~300 households",
        "Optimized BUMDes-PDAM administrative workflow by redesigning it into a user-centered web platform",
      ],
    },
    {
      role: "Backend Engineer Intern",
      org: "AI Surveillance Dashboard",
      period: "Jul 2025 – Aug 2025",
      achievements: [
        "Developed backend services, robust data pipelines, and RESTful API endpoints",
        "Controlled deployment schedules and monitored performance metrics for uptime",
      ],
    },
  ];

  return (
    <section id="experience" className="py-24 lg:py-32">
      <SectionHeader label="Career" title="Work Experience" />

      <div className="flex flex-col gap-6">
        {experiences.map((exp, i) => (
          <div
            key={i}
            className="bg-surface border border-border rounded-[40px] p-8 lg:p-12 hover:border-accent/20 transition-colors duration-300 group"
          >
            <div className="flex flex-col md:flex-row md:items-start gap-6">
              {/* Timeline dot */}
              <div className="flex items-center gap-4 md:flex-col md:items-center md:gap-2 md:min-w-[160px]">
                <div className="w-3 h-3 rounded-full bg-accent group-hover:scale-125 transition-transform" />
                <div className="hidden md:block w-px h-full bg-border" />
                <span className="text-text-muted text-sm font-mono whitespace-nowrap">
                  {exp.period}
                </span>
              </div>

              <div className="flex-1">
                <h3 className="text-xl font-bold text-text">{exp.role}</h3>
                <p className="text-accent font-medium mt-1">{exp.org}</p>
                <ul className="mt-4 space-y-2">
                  {exp.achievements.map((item, j) => (
                    <li
                      key={j}
                      className="text-text-secondary text-sm leading-relaxed flex gap-2"
                    >
                      <span className="text-accent mt-1 flex-shrink-0">▹</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════
   PROJECTS
   ════════════════════════════════════════════════════ */
function Projects() {
  const projects = [
    {
      name: "Qoffea — AI Coffee Assessment",
      period: "Sep – Nov 2025",
      role: "Backend Engineer",
      desc: "AI-powered coffee assessment platform (qoffea.cloud) for Ayo Beraksi 2025 by PT Telkom Indonesia.",
      tech: ["Python", "AI/ML", "FastAPI", "PostgreSQL"],
    },
    {
      name: "Dashboard MSU",
      period: "Nov 2025 – Jan 2026",
      role: "Full-Stack Developer",
      desc: "Full-stack Dashboard ecosystem for Mosque & University. Architected centralized Admin Control Page.",
      tech: ["Next.js", "PostgreSQL", "TypeScript", "Tailwind"],
    },
    {
      name: "AI Surveillance Dashboard",
      period: "Jul – Aug 2025",
      role: "Backend Developer",
      desc: "Video analytics and alert pipeline backend supporting real-time surveillance monitoring.",
      tech: ["Python", "Flask", "SQL", "WebSocket"],
    },
    {
      name: "Tel-U Great Planner Academic",
      period: "Jun 2025",
      role: "Solo Developer",
      desc: "Academic planning app with GPA computation and predictive grade projections. Copyright registered (Reg: 000925616).",
      tech: ["Python", "Tkinter", "SQLite", "Algorithms"],
    },
    {
      name: "Sigwan ATK POS System",
      period: "Jan – Apr 2026",
      role: "Full-Stack Developer",
      desc: "Point-of-Sale retail system enabling inventory tracking, transactions, and sales reporting.",
      tech: ["PHP", "JavaScript", "MySQL", "Bootstrap"],
    },
    {
      name: "Innovillage — Rewana",
      period: "Oct 2023 – Feb 2024",
      role: "IoT Engineer",
      desc: "IoT-based flood early-warning system. Top 163 Finalist nationally, held by PT Telkom Indonesia.",
      tech: ["C++", "IoT", "HES", "PHP"],
    },
  ];

  return (
    <section id="projects" className="py-24 lg:py-32">
      <SectionHeader label="Portfolio" title="Project Experiences" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((p, i) => (
          <div
            key={i}
            className="bg-surface border border-border rounded-[32px] p-6 lg:p-8 flex flex-col gap-4 hover:border-accent/30 transition-all duration-300 group hover:-translate-y-1"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-text text-lg group-hover:text-accent transition-colors">
                  {p.name}
                </h3>
                <p className="text-accent text-sm font-medium mt-0.5">
                  {p.role}
                </p>
              </div>
              <span className="text-text-muted text-xs font-mono whitespace-nowrap">
                {p.period}
              </span>
            </div>

            <p className="text-text-secondary text-sm leading-relaxed flex-1">
              {p.desc}
            </p>

            <div className="flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 bg-accent/10 border border-accent/20 rounded-full text-xs text-accent font-mono"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════
   EDUCATION
   ════════════════════════════════════════════════════ */
function Education() {
  return (
    <section className="py-24 lg:py-32">
      <SectionHeader label="Education" title="Academic Background" />

      <div className="flex flex-col gap-6">
        {[
          {
            school: "Telkom University",
            degree: "Bachelor of Information Technology",
            period: "Sep 2022 – Jan 2026",
            gpa: "3.80 / 4.00",
            highlights: [
              "Bank Indonesia Scholarship Awardee (2024-2026)",
              "National Finalist: Innovillage (2023 & 2024)",
              "Computer Program Copyright: Tel-U Great Planner Academic",
            ],
          },
          {
            school: "MAN Insan Cendekia Jambi",
            degree: "Senior High School — Natural Science",
            period: "Jul 2019 – Jun 2022",
            gpa: "93.00 / 100.00",
            highlights: [
              "Provincial Finalist — National Science Olympiad (Astronomy)",
            ],
          },
        ].map((edu, i) => (
          <div
            key={i}
            className="bg-surface border border-border rounded-[40px] p-8 lg:p-12"
          >
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2">
              <div>
                <h3 className="text-xl font-bold text-text">{edu.school}</h3>
                <p className="text-accent font-medium mt-1">{edu.degree}</p>
              </div>
              <div className="text-right">
                <p className="text-text-muted text-sm font-mono">
                  {edu.period}
                </p>
                <p className="text-accent-light text-lg font-bold mt-1">
                  {edu.gpa}
                </p>
              </div>
            </div>
            <ul className="mt-6 space-y-2">
              {edu.highlights.map((h, j) => (
                <li
                  key={j}
                  className="text-text-secondary text-sm flex gap-2"
                >
                  <span className="text-accent mt-1 flex-shrink-0">✦</span>
                  {h}
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Leadership section — compact */}
        <div className="mt-8">
          <h3 className="text-lg font-bold text-text mb-4">
            Leadership & Organizations
          </h3>
          <div className="flex flex-wrap gap-3">
            {[
              "External Coordinator — HES Lab 2025-26",
              "Unit Head — UAM Syamsul 'Ulum 2024-25",
              "Advisory Board — GenBI 2025-26",
              "Chief Officer — PMB I-FEST 2024",
              "Public Relations — GenBI 2024-25",
              "Head of Ramadhan — PRADA 1445 H",
            ].map((role) => (
              <span
                key={role}
                className="px-4 py-2 bg-surface-light border border-border rounded-full text-sm text-text-secondary"
              >
                {role}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════
   SKILLS
   ════════════════════════════════════════════════════ */
function Skills() {
  return (
    <section id="skills" className="py-24 lg:py-32">
      <SectionHeader label="Stack" title="Skills & Technologies" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            title: "Technical & Development",
            skills: [
              "Python",
              "SQL / PostgreSQL",
              "Machine Learning",
              "Data Pipelines",
              "AI & IoT Systems",
              "C++",
              "Next.js",
              "PHP / JavaScript",
              "REST APIs",
              "FastAPI / Flask",
            ],
          },
          {
            title: "Data & Infrastructure",
            skills: [
              "ETL Architecture",
              "Video Analytics",
              "Real-time Processing",
              "Embedded Systems",
              "IoT Deployment",
              "PostgreSQL Optimization",
            ],
          },
          {
            title: "Management & Strategy",
            skills: [
              "Business Development",
              "Project Management",
              "External Relations",
              "Agile / Sprint Planning",
              "Cross-team Coordination",
              "Product Roadmapping",
            ],
          },
        ].map((group) => (
          <div
            key={group.title}
            className="bg-surface border border-border rounded-[32px] p-6 lg:p-8 flex flex-col gap-4"
          >
            <h3 className="font-bold text-text">{group.title}</h3>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1.5 bg-surface-light border border-border rounded-lg text-xs text-text-secondary hover:border-accent/40 hover:text-accent transition-all cursor-default"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════
   SECTION HEADER
   ════════════════════════════════════════════════════ */
function SectionHeader({
  label,
  title,
}: {
  label: string;
  title: string;
}) {
  return (
    <div className="mb-12 lg:mb-16">
      <span className="text-accent text-xs font-semibold tracking-[0.3em] uppercase">
        {label}
      </span>
      <h2 className="mt-2 font-bold text-section-title tracking-[-0.02em]">
        {title}
      </h2>
      <div className="mt-4 w-16 h-0.5 bg-accent rounded-full" />
    </div>
  );
}

/* ════════════════════════════════════════════════════
   FOOTER
   ════════════════════════════════════════════════════ */
function Footer() {
  return (
    <footer
      id="contact"
      className="relative w-full border-t border-border mt-24"
    >
      <div className="glow-orb glow-orb-emerald w-[400px] h-[400px] -bottom-20 left-1/2 -translate-x-1/2" />

      <div className="relative z-10 max-w-[900px] mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-bg font-bold text-sm group-hover:scale-110 transition-transform">
              R
            </div>
            <span className="font-semibold text-text">Rifqi Sigwan</span>
          </a>

          {/* Contact */}
          <div className="flex flex-col items-center gap-2 text-sm">
            <a
              href="mailto:rifqisigwannugraha@gmail.com"
              className="text-text-secondary hover:text-accent transition-colors"
            >
              rifqisigwannugraha@gmail.com
            </a>
            <a
              href="https://wa.me/6282246326670"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-accent transition-colors"
            >
              +62 822 4632 6670
            </a>
          </div>

          {/* Social */}
          <div className="flex gap-5">
            {[
              ["LinkedIn", "https://www.linkedin.com/in/rifqi-sigwan-nugraha-b927971a0"],
              ["GitHub", "https://github.com/karuqii9704"],
              ["Instagram", "https://instagram.com/rfqsn_"],
            ].map(([name, url]) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted text-sm hover:text-accent transition-colors"
              >
                {name}
              </a>
            ))}
          </div>
        </div>

        <p className="text-center text-text-muted text-xs mt-8">
          &copy; {new Date().getFullYear()} Rifqi Sigwan Nugraha
        </p>
      </div>
    </footer>
  );
}

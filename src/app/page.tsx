import Image from "next/image";

export default function Home() {
  return (
    <>
      {/* ── Navigation ── */}
      <Nav />

      <main className="flex flex-col items-center px-6 lg:px-0">
        <div className="w-full max-w-[1440px]">
          {/* ── Hero ── */}
          <Hero />

          {/* ── Divider ── */}
          {/* ── Zoom ── */}
          <Section
            icon="🔍"
            title="For Zoom"
            description="Use Ctrl + Scroll to zoom in and out of the canvas. On touchpad, pinch in and out to navigate smoothly."
          />

          {/* ── Handtool ── */}
          <Section
            icon="✋"
            title="For Handtool"
            description="Hold Spacebar and drag to pan around the canvas. Release to return to your previous tool."
          />

          {/* ── On Mobile ── */}
          <MobileSection />

          {/* ── On Desktop ── */}
          <DesktopSection />
        </div>
      </main>

      {/* ── Footer ── */}
      <Footer />
    </>
  );
}

/* ───────────────────────────────────────────────
   NAV
   ─────────────────────────────────────────────── */
function Nav() {
  return (
    <header className="sticky top-0 z-50 flex justify-center px-6 py-4">
      <div className="w-full max-w-[1298px] glass-card flex items-center justify-between rounded-[50px] px-10 py-5 border border-white/20">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-white font-bold text-sm">
            J
          </div>
          <span className="font-semibold text-dark-700 text-lg tracking-tight">
            JCREA
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-dark-600">
          {["Work", "About", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="hover:text-accent transition-colors duration-200 text-sm font-medium tracking-widest uppercase"
            >
              {item}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden md:inline-flex bg-accent text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-accent-400 transition-colors duration-200"
        >
          Let&apos;s Connect
        </a>
      </div>
    </header>
  );
}

/* ───────────────────────────────────────────────
   HERO
   ─────────────────────────────────────────────── */
function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-[90vh] pt-32 pb-20 text-center">
      {/* Decorative blur orbs */}
      <div className="blur-orb blur-orb-pink w-[800px] h-[800px] -top-40 -right-60" />
      <div className="blur-orb blur-orb-rose w-[500px] h-[500px] -bottom-20 -left-40" />

      <div className="relative z-10 flex flex-col items-center gap-8 max-w-[913px]">
        {/* Small label */}
        <span className="text-accent font-semibold tracking-[0.3em] uppercase text-sm">
          Product Designer
        </span>

        {/* HEY, */}
        <p className="text-dark-700 font-urbanist text-[2rem] md:text-[2.5rem] font-light tracking-tight">
          HEY,
        </p>

        {/* I Am */}
        <p className="text-dark-700 font-urbanist text-[2rem] md:text-[2.5rem] font-light tracking-tight -mt-4">
          I Am
        </p>

        {/* Jayesh Patil — Vast Shadow */}
        <h1
          className="font-display text-hero text-dark-800 leading-none max-w-full"
          style={{ fontFamily: "var(--font-vast-shadow)" }}
        >
          Jayesh
          <br />
          Patil
        </h1>

        {/* Subtitle */}
        <p className="text-dark-600 text-lg md:text-xl max-w-[600px] leading-relaxed">
          Seasoned UI designer with over 5 years of freelance experience,
          crafting visually stunning, user-centric interfaces for websites and
          apps.
        </p>

        {/* CTA */}
        <a
          href="#contact"
          className="inline-flex bg-accent text-white px-8 py-3 rounded-full text-base font-semibold hover:bg-accent-400 transition-all duration-200 shadow-lg shadow-accent/25 mt-4"
        >
          Let&apos;s Connect
        </a>

        {/* Stats / Trust badges */}
        <div className="flex flex-wrap gap-8 mt-12 text-dark-600">
          {[
            ["5+", "Years Experience"],
            ["100+", "Projects Delivered"],
            ["50+", "Happy Clients"],
          ].map(([num, label]) => (
            <div key={label} className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-dark-800">
                {num}
              </p>
              <p className="text-sm text-dark-600">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs tracking-widest uppercase text-dark-600">
          Scroll
        </span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          className="text-dark-600"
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

/* ───────────────────────────────────────────────
   GENERIC SECTION
   ─────────────────────────────────────────────── */
function Section({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <section className="flex flex-col items-stretch gap-16 py-16 lg:py-32">
      {/* Header */}
      <div className="flex items-center gap-8 lg:gap-16">
        <div className="flex-shrink-0 w-[105px] h-[105px] bg-gray-5 rounded-full flex items-center justify-center text-4xl">
          {icon}
        </div>
        <h2 className="flex-1 font-bold text-section-title text-dark-600 tracking-[-0.02em]">
          {title}
        </h2>
      </div>

      {/* Content card */}
      <div className="bg-white border border-gray-20 rounded-[40px] p-10 lg:p-16 flex flex-col items-center gap-10">
        <div className="flex flex-col gap-6 max-w-[600px] text-center">
          <div className="bg-gray-5 border border-gray-20 rounded-2xl p-6 inline-flex mx-auto">
            <span className="font-mono font-bold text-dark-700 text-lg">
              {title === "For Zoom"
                ? "Ctrl + Scroll"
                : "Hold Spacebar + Drag"}
            </span>
          </div>
          <p className="text-body text-dark-600">{description}</p>
        </div>

        {/* Placeholder visual */}
        <div className="w-full max-w-[873px] aspect-[873/873] bg-gray-5 rounded-[32px] border border-gray-20 flex items-center justify-center">
          <span className="text-gray-50 text-sm">
            {title} Preview
          </span>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────────────────────────
   MOBILE SECTION — phone mockups
   ─────────────────────────────────────────────── */
function MobileSection() {
  return (
    <section className="flex flex-col items-stretch gap-16 py-16 lg:py-32">
      {/* Header */}
      <div className="flex items-center gap-8 lg:gap-16">
        <div className="flex-shrink-0 w-[105px] h-[105px] bg-gray-5 rounded-full flex items-center justify-center text-4xl">
          📱
        </div>
        <h2 className="flex-1 font-bold text-section-title text-dark-600 tracking-[-0.02em]">
          On Mobile
        </h2>
      </div>

      {/* Content */}
      <div className="bg-white border border-gray-20 rounded-[40px] p-10 lg:p-16">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Phone mockups side */}
          <div className="flex gap-6">
            {/* Phone 1 */}
            <div className="w-[200px] lg:w-[270px] aspect-[9/19] bg-dark-900 rounded-[32px] border-2 border-dark-700 p-2 flex flex-col items-center justify-center gap-3">
              <span className="text-white/60 text-xs">Sign In</span>
              <div className="w-20 h-2 bg-accent rounded-full" />
              <span className="text-white/40 text-xs">Sign Up</span>
            </div>
            {/* Phone 2 */}
            <div className="w-[200px] lg:w-[270px] aspect-[9/19] bg-dark-900 rounded-[32px] border-2 border-dark-700 p-2 flex flex-col items-center justify-center gap-3">
              <span className="text-white/60 text-xs">Move to figure</span>
              <div className="w-16 h-16 bg-accent rounded-2xl" />
              <span className="text-white/40 text-xs">07:20 - 08:20</span>
            </div>
          </div>

          {/* Instructions */}
          <div className="flex flex-col gap-6 flex-1">
            <h3 className="font-bold text-heading text-dark-700">
              View on the go
            </h3>
            <ol className="list-decimal list-inside text-body text-dark-600 flex flex-col gap-4">
              <li>
                Open the prototype link on your mobile device browser
              </li>
              <li>
                Tap and swipe to interact with the design — fully
                responsive experience
              </li>
            </ol>
            <a
              href="#"
              className="inline-flex items-center gap-2 text-accent font-semibold hover:text-accent-400 transition-colors"
            >
              See live on Behance
              <span>↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────────────────────────
   DESKTOP SECTION
   ─────────────────────────────────────────────── */
function DesktopSection() {
  return (
    <section className="flex flex-col items-stretch gap-16 py-16 lg:py-32">
      {/* Header */}
      <div className="flex items-center gap-8 lg:gap-16">
        <div className="flex-shrink-0 w-[105px] h-[105px] bg-gray-5 rounded-full flex items-center justify-center text-4xl">
          🖥️
        </div>
        <h2 className="flex-1 font-bold text-section-title text-dark-600 tracking-[-0.02em]">
          On Desktop
        </h2>
      </div>

      {/* Content */}
      <div className="bg-gray-5 border border-gray-20 rounded-[40px] p-10 lg:p-16">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Sidebar mockup */}
          <div className="w-full max-w-[300px] bg-dark-900 rounded-2xl p-4 flex flex-col gap-3">
            <div className="flex items-center gap-2 text-white/60 text-xs mb-2">
              <span>Pages</span>
              <span className="ml-auto">+</span>
            </div>
            {[
              "DISCLAIMER",
              "SUIGEE",
              "Sugee Dashboard",
              "Balfour Grounds",
              "Resco Dashboard",
            ].map((item, i) => (
              <div
                key={item}
                className={`px-3 py-2 rounded-lg text-xs ${
                  i === 0
                    ? "bg-accent/20 text-accent"
                    : "text-white/50"
                }`}
              >
                {item}
              </div>
            ))}
            <div className="mt-4 pt-4 border-t border-white/10">
              <div className="flex items-center gap-2 text-white/40 text-xs">
                <span>🖼️</span> Frame 1
              </div>
              <div className="flex items-center gap-2 text-white/40 text-xs mt-1">
                <span>🖼️</span> Image 4
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="flex flex-col gap-6 flex-1">
            <h3 className="font-bold text-heading text-dark-700">
              Left side at top
            </h3>
            <p className="text-body text-dark-600 max-w-[500px]">
              Navigate through pages using the sidebar. Each page is
              auto-layout ready and fully editable. Modify, delete, or
              add components as needed — built for adaptability.
            </p>
            <div className="flex flex-wrap gap-3">
              {["Auto-layout", "Components", "Variants", "100% Editable"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-4 py-1.5 bg-white border border-gray-20 rounded-full text-xs text-dark-600"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────────────────────────
   FOOTER
   ─────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="relative w-full border-t border-gray-20 mt-32">
      <div className="blur-orb blur-orb-rose w-[400px] h-[400px] -bottom-20 -left-20" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-10 py-10 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-accent rounded flex items-center justify-center text-white font-bold text-xs">
            J
          </div>
          <span className="font-semibold text-dark-600">JCREA</span>
        </div>

        <p className="text-dark-600 text-sm">&copy; {new Date().getFullYear()} Jayesh Patil</p>

        <div className="flex gap-6 text-dark-600 text-sm">
          {["Behance", "Twitter", "LinkedIn"].map((platform) => (
            <a
              key={platform}
              href="#"
              className="hover:text-accent transition-colors"
            >
              {platform}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

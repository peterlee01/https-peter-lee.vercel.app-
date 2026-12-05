import Link from "next/link";
import GradientBackground from "@/components/GradientBackground";
import BackToTop from "@/components/BackToTop";
import MobileNav from "@/components/MobileNav";

const assets = {
  heroImage: "/images/hh-hero.png",
  heroImage1: "/images/hh-research.png",
  heroImage2: "/images/hh-strategy.png",
  heroImage3: "/images/hh-solutions.png",
  heroImage4: "/images/hh-screens.png",
};

function Nav() {
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-[1440px] mx-auto px-8 py-4 flex items-center justify-between relative">
        <Link href="/" className="py-4">
          <span className="text-2xl font-extrabold text-[#010101]" style={{ fontFamily: "var(--font-bricolage)" }}>Peter </span>
          <span className="text-2xl font-extrabold gradient-warm" style={{ fontFamily: "var(--font-bricolage)" }}>Lee</span>
        </Link>
        <div className="hidden md:flex items-center gap-2">
          {[
            { label: "Work", id: "work" },
            { label: "About", id: "about" },
            { label: "How I Operate", id: "how-i-operate" },
          ].map(({ label, id }) => (
            <Link key={id} href={`/#${id}`}
              className="px-4 py-3 text-[#6b7280] text-base tracking-wide hover:text-[#010101] transition-colors"
              style={{ fontFamily: "var(--font-jakarta)", fontWeight: 500 }}>
              {label}
            </Link>
          ))}
          <Link href="/#contact"
            className="ml-2 px-6 py-3 bg-black text-white rounded-full text-base tracking-wide hover:bg-[#7c5cff] transition-colors"
            style={{ fontFamily: "var(--font-jakarta)", fontWeight: 600 }}>
            Contact
          </Link>
        </div>
        <MobileNav />
      </div>
    </nav>
  );
}

const warmGradient = "linear-gradient(90deg, #7c5cff 19.231%, #ff6b9a 57.212%, #ffb070 87.019%)";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4">
      <div className="h-px w-8" style={{ background: warmGradient }} />
      <span className="text-[#7c5cff] text-sm tracking-[2px] whitespace-nowrap"
        style={{ fontFamily: "var(--font-jetbrains)", fontWeight: 500 }}>
        {children}
      </span>
    </div>
  );
}

function NumberedItem({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-8 items-start">
      <span className="text-[#7c5cff] text-2xl shrink-0 w-14"
        style={{ fontFamily: "var(--font-jetbrains)", fontWeight: 800 }}>{n}</span>
      <p className="text-[#6a6a6a] text-lg leading-7 max-w-[780px]"
        style={{ fontFamily: "var(--font-jakarta)", fontWeight: 500 }}>{children}</p>
    </div>
  );
}

function StatCard({ value, label, gradient }: { value: string; label: string; gradient: string }) {
  return (
    <div className="bg-white border border-[#d4d4d4] rounded-[20px] flex-1 min-w-[240px] max-w-[284px] h-[260px] flex flex-col items-center justify-center gap-2 p-6 text-center"
      style={{ boxShadow: "0 0 20px rgba(0,0,0,0.04)" }}>
      <span className={`text-[4.5rem] font-bold leading-none ${gradient}`}
        style={{ fontFamily: "var(--font-bricolage)" }}>{value}</span>
      <span className="text-[#6b7280] text-lg" style={{ fontFamily: "var(--font-jakarta)" }}>{label}</span>
    </div>
  );
}

function InsightCard({ title, accent, accentColor, children }: {
  title: string; accent: string; accentColor: string; children: React.ReactNode
}) {
  return (
    <div className="bg-white border border-[#d4d4d4] rounded-[20px] flex-1 min-w-[240px] max-w-[286px] p-6 flex flex-col gap-3"
      style={{ boxShadow: "0 0 20px rgba(0,0,0,0.04)" }}>
      <p className="text-[#010101] text-2xl font-bold" style={{ fontFamily: "var(--font-bricolage)" }}>{title}</p>
      <div className="text-[#6b7280] text-lg leading-7 flex-1" style={{ fontFamily: "var(--font-jakarta)", fontWeight: 500 }}>{children}</div>
      <span className="text-lg font-extrabold" style={{ fontFamily: "var(--font-jetbrains)", color: accentColor }}>{accent}</span>
    </div>
  );
}

const h2 = "text-[clamp(2.5rem,5vw,3.75rem)] font-extrabold leading-[1.15]";
const lead = "text-[#6a6a6a] text-lg leading-7 max-w-[780px]";
const jakarta = { fontFamily: "var(--font-jakarta)", fontWeight: 500 } as const;
const bricolage = { fontFamily: "var(--font-bricolage)" } as const;
const mono = { fontFamily: "var(--font-jetbrains)", fontWeight: 600 } as const;
const cardShadow = { boxShadow: "0 0 20px rgba(0,0,0,0.04)" } as const;
const hhYellow = "#f6bf00";

function Shot({ src, alt, caption, className = "" }: { src: string; alt: string; caption?: string; className?: string }) {
  return (
    <figure className={`flex flex-col gap-3 ${className}`}>
      <div className="w-full rounded-[16px] md:rounded-[24px] overflow-hidden border border-[#e5e5e5]"
        style={{ boxShadow: "0 10px 40px rgba(0,0,0,0.08)" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading="lazy" className="w-full h-auto block" />
      </div>
      {caption && <figcaption className="text-[#6b7280] text-base leading-6" style={jakarta}>{caption}</figcaption>}
    </figure>
  );
}

type Step = { title: string; note?: string; highlight?: boolean };

// A left-to-right process (top-to-bottom on phones), with one step optionally called out.
function Flow({ label, steps }: { label?: string; steps: Step[] }) {
  return (
    <div className="bg-white border border-[#d4d4d4] rounded-[20px] p-6 md:p-8 flex flex-col gap-5" style={cardShadow}>
      {label && <span className="text-[#7c5cff] text-sm tracking-[2px]" style={mono}>{label}</span>}
      <ol className="flex flex-col md:flex-row md:items-stretch gap-3">
        {steps.map((s, i) => (
          <li key={s.title} className="flex flex-col md:flex-row md:items-center gap-3 md:flex-1 min-w-0">
            <div className={`flex-1 rounded-[14px] px-4 py-4 flex flex-col gap-1 h-full ${s.highlight ? "border-2" : "border border-[#e5e5e5] bg-[#fafafa]"}`}
              style={s.highlight ? { borderColor: "#ff6b9a", background: "#fff4f7" } : undefined}>
              <span className="text-xs tracking-[1.5px] text-[#a3a3a3]" style={mono}>{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[#010101] text-lg font-bold leading-snug" style={bricolage}>{s.title}</span>
              {s.note && <span className={`text-sm leading-5 ${s.highlight ? "text-[#d6336c]" : "text-[#6b7280]"}`} style={jakarta}>{s.note}</span>}
            </div>
            {i < steps.length - 1 && (
              <span aria-hidden="true" className="self-center text-[#c4c4c4] text-xl leading-none rotate-90 md:rotate-0">→</span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

// The marketplace flywheel: four stages in a loop around the product.
function Flywheel({ stages }: { stages: { title: string; note: string }[] }) {
  const pos = ["md:col-start-2 md:row-start-1", "md:col-start-3 md:row-start-2", "md:col-start-2 md:row-start-3", "md:col-start-1 md:row-start-2"];
  return (
    <div className="bg-white border border-[#d4d4d4] rounded-[20px] p-6 md:p-10" style={cardShadow}>
      <div className="relative grid gap-3 md:grid-cols-3 md:grid-rows-3 md:gap-4 md:items-center">
        <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="hidden md:block absolute inset-[12%] w-[76%] h-[76%] pointer-events-none">
          <ellipse cx="50" cy="50" rx="46" ry="44" fill="none" stroke="#7c5cff" strokeOpacity="0.35" strokeWidth="0.6" strokeDasharray="2 1.6" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="hidden md:flex md:col-start-2 md:row-start-2 flex-col items-center justify-center text-center gap-1 rounded-full aspect-square w-40 mx-auto"
          style={{ background: hhYellow }}>
          <span className="text-[#010101] text-xl font-extrabold leading-tight" style={bricolage}>Hiring Hall</span>
          <span className="text-[#010101] text-sm" style={jakarta}>flywheel</span>
        </div>
        {stages.map((s, i) => (
          <div key={s.title} className={`relative bg-white border border-[#e5e5e5] rounded-[14px] px-4 py-4 flex gap-3 items-start ${pos[i]}`}>
            <span className="text-[#7c5cff] text-lg shrink-0" style={{ ...mono, fontWeight: 800 }}>{String(i + 1).padStart(2, "0")}</span>
            <div className="flex flex-col gap-1">
              <span className="text-[#010101] text-lg font-bold leading-snug" style={bricolage}>{s.title}</span>
              <span className="text-[#6b7280] text-sm leading-5" style={jakarta}>{s.note}</span>
            </div>
          </div>
        ))}
        <p className="md:hidden text-[#7c5cff] text-sm text-center" style={mono}>↻ and back to 01</p>
      </div>
    </div>
  );
}

function DecisionRow({ n, label, title, image, alt, reverse, children }: {
  n: string; label: string; title: string; image: string; alt: string; reverse?: boolean; children: React.ReactNode
}) {
  return (
    <li className="grid md:grid-cols-2 gap-8 md:gap-14 items-center py-12 border-t border-[#e5e5e5] first:border-t-0 first:pt-2">
      <div className={`flex flex-col gap-4 ${reverse ? "md:order-2" : ""}`}>
        <span className="text-[#7c5cff] text-sm tracking-[2px]" style={mono}>{n} — {label}</span>
        <h3 className="text-[#010101] text-[clamp(1.6rem,2.6vw,2.1rem)] font-extrabold leading-tight" style={bricolage}>{title}</h3>
        <p className="text-[#6a6a6a] text-lg leading-7" style={jakarta}>{children}</p>
      </div>
      <div className={`w-full md:w-[70%] rounded-[16px] overflow-hidden border border-[#e5e5e5] ${reverse ? "md:justify-self-start" : "md:justify-self-end"}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt={alt} loading="lazy" width={1600} height={1200} className="w-full h-auto block" />
      </div>
    </li>
  );
}

const roleRows = [
  { stage: "Research", owned: "User research, competitive analysis and customer interviews with 12 pros and 10 companies",
    how: "Shaped product direction and go-to-market positioning" },
  { stage: "Product & team", owned: "Founder: led a cross-functional team of 10 across Product, Engineering, QA and Sales",
    how: "16 weeks: 6 of discovery and research, 6 of design and testing" },
  { stage: "Design", owned: "End-to-end product design from concept to launch, as sole designer and researcher",
    how: "Mobile-first, shipped on Android" },
  { stage: "Design system", owned: "The UX, UI and design system behind every flow",
    how: "One visual and interaction language across the platform" },
];

const successDimensions = [
  { n: "01", title: "Problem validation", question: "Is hiring a real, costly pain for contractors and pros?" },
  { n: "02", title: "Solution validation", question: "Does on-demand matching solve it?" },
  { n: "03", title: "User desirability", question: "Would pros and companies adopt and trust it?" },
  { n: "04", title: "Commercial viability", question: "Would companies pay to hire this way?" },
  { n: "05", title: "Marketplace liquidity", question: "Are there enough pros for companies to find a match fast?" },
  { n: "06", title: "Growth opportunities", question: "What else can the network power?" },
];

const directions = [
  { name: "Job feed first", tag: "On-demand matching", chosen: true,
    loop: ["Company posts a need", "Nearby pros are matched", "Hire in hours"],
    outcome: "Chosen as the core loop: time-to-hire urgency was the #1 pain point." },
  { name: "Community first", tag: "Networking graph", chosen: false,
    loop: ["Pros build a network", "Connections and endorsements", "Work comes through the network"],
    outcome: "Became a growth lever after launch, not the core loop." },
];

const features = [
  { title: "On-demand hiring", accent: "24/7 matching" },
  { title: "Credential builder", accent: "Portable identity" },
  { title: "Work portfolio", accent: "Photo-first proof" },
  { title: "Dual-sided networking", accent: "Endorsements" },
  { title: "Flexible scheduling", accent: "Real-time availability" },
  { title: "Job discovery feed", accent: "Merit-based access" },
];

export default function HiringHall() {
  return (
    <div className="relative" style={{ overflowX: "clip" }}>
      <GradientBackground />

      <Nav />

      <main className="flex flex-col items-center gap-36 px-8 pb-0">
        {/* Hero image */}
        <section className="w-full max-w-[1200px] pt-10 flex flex-col gap-16">
          <div className="flex flex-col gap-[70px]">
            <Link href="/#work" className="inline-flex items-center gap-2 text-[#6b7280] text-base hover:text-[#7c5cff] transition-colors group"
              style={{ fontFamily: "var(--font-jakarta)", fontWeight: 500 }}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" className="transition-transform group-hover:-translate-x-1 duration-200">
                <path d="M11 14L6 9L11 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Back to Work
            </Link>
            <div className="w-full aspect-[1200/835] rounded-[10px] md:rounded-[30px] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={assets.heroImage} alt="Hiring Hall app" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Eyebrow + headline */}
          <div className="flex flex-col gap-7">
            <span className="text-[#7c5cff] text-lg tracking-[2px]"
              style={{ fontFamily: "var(--font-jetbrains)", fontWeight: 500 }}>
              CASE STUDY / HIRING HALL · 0→1 · FOUNDER · MARKETPLACE · AI
            </span>
            <h1 className="text-[clamp(2.5rem,5vw,3.75rem)] font-extrabold leading-[1.15]"
              style={{ fontFamily: "var(--font-bricolage)" }}>
              Re-imagining how the construction industry finds, hires, and connects talent -{" "}
              <span className="gradient-warm">cutting time-to-hire from weeks to hours.</span>
            </h1>
            <p className="text-[#4a5266] text-lg leading-7 max-w-[900px] tracking-wide"
              style={{ fontFamily: "var(--font-jakarta)" }}>
              Instantly connects construction companies with trusted pros. Similar to LinkedIn and Uber, we allow construction professionals to hire on demand, connect, build their credentials, and find jobs/workers.
            </p>
          </div>

          {/* Overview stat cards */}
          <div className="flex flex-wrap gap-4">
            <StatCard value="91%" label="Faster Hiring" gradient="gradient-warm" />
            <StatCard value="24/7" label="On-demand Hiring" gradient="gradient-cool" />
            <StatCard value="100%" label="Verified Credentials" gradient="gradient-warm-reverse" />
            <div className="bg-white border border-[#d4d4d4] rounded-[20px] flex-1 min-w-[240px] max-w-[284px] h-[260px] flex flex-col items-center justify-center gap-2 p-6 text-center"
              style={{ boxShadow: "0 0 20px rgba(0,0,0,0.04)" }}>
              <span className="text-[4rem] font-bold leading-none gradient-cool"
                style={{ fontFamily: "var(--font-bricolage)", lineHeight: "1" }}>80-<br />100%</span>
              <span className="text-[#6b7280] text-lg" style={{ fontFamily: "var(--font-jakarta)" }}>
                Access Beyond Word-of-Mouth Hiring
              </span>
            </div>
          </div>

          {/* Project details */}
          <div className="flex flex-wrap gap-4">
            {[
              { label: "COMPANY", value: "Hiring Hall" },
              { label: "ROLE", value: "Founder" },
              {
                label: "TEAM", value: "1 Founder/UX Lead\n1 Investor\n5 Developers\n1 QA Tester\n1 Product Manager\n1 Project Manager"
              },
              { label: "TIMELINE", value: "Overall: 16 weeks\nDiscovery & Research: 6 weeks\nDesign & Testing: 6 weeks" },
            ].map(({ label, value }) => (
              <div key={label} className="flex-1 min-w-[240px] max-w-[320px] px-6 pb-6 flex flex-col gap-1">
                <span className="text-xl font-bold text-[#010101]" style={{ fontFamily: "var(--font-jakarta)" }}>{label}</span>
                {value.split("\n").map((line) => (
                  <span key={line} className="text-xl text-[#6a6a6a]" style={{ fontFamily: "var(--font-jakarta)" }}>{line}</span>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* Context & Problem */}
        <section className="w-full max-w-[1200px] flex flex-col gap-10">
          <SectionLabel>CONTEXT &amp; PROBLEM</SectionLabel>
          <h2 className={h2} style={bricolage}>
            Construction hiring was{" "}
            <span className="gradient-warm">broken, biased, and decades behind</span>
          </h2>
          <p className={lead} style={jakarta}>
            Construction jobs still moved through word of mouth and union halls. Qualified pros were locked out, projects
            waited weeks for workers, and no purpose-built platform existed for on-demand construction hiring.
          </p>
          <Flow label="HIRING TODAY" steps={[
            { title: "A project needs a worker", note: "Hiring is the #1 challenge contractors cite" },
            { title: "Word of mouth & union halls", note: "Calls, favors and referrals" },
            { title: "Who you know wins", note: "Qualified pros locked out" },
            { title: "1–2 weeks to hire", note: "Project delays and budget overruns", highlight: true },
          ]} />
          <div className="flex flex-wrap gap-4 pt-4">
            <div className="bg-white border border-[#d4d4d4] rounded-[20px] flex-1 min-w-[240px] max-w-[284px] h-[260px] flex flex-col items-center justify-center gap-2 p-6 text-center"
              style={cardShadow}>
              <span className="text-[2.6rem] font-bold leading-tight gradient-warm whitespace-nowrap"
                style={bricolage}>$30B-$50B</span>
              <span className="text-[#6b7280] text-lg" style={{ fontFamily: "var(--font-jakarta)" }}>Lost From Hiring Inefficiencies</span>
            </div>
            <StatCard value="78%" label="Firms Struggle to Find Qualified Workers" gradient="gradient-cool" />
            <StatCard value="80%" label="Jobs Filled Through Word-of-mouth" gradient="gradient-warm-reverse" />
            <div className="bg-white border border-[#d4d4d4] rounded-[20px] flex-1 min-w-[240px] max-w-[284px] h-[260px] flex flex-col items-center justify-center gap-2 p-6 text-center"
              style={cardShadow}>
              <span className="text-[4rem] font-bold leading-none gradient-cool" style={bricolage}>1-2<br />Weeks</span>
              <span className="text-[#6b7280] text-lg" style={{ fontFamily: "var(--font-jakarta)" }}>To Hire Skilled Workers</span>
            </div>
          </div>
        </section>

        {/* Role & Approach */}
        <section className="w-full max-w-[1200px] flex flex-col gap-10">
          <SectionLabel>ROLE &amp; APPROACH</SectionLabel>
          <h2 className={h2} style={bricolage}>
            Define the product experience from{" "}
            <span className="gradient-cool">zero to launch</span>
          </h2>
          <div className="w-full bg-white border border-[#d4d4d4] rounded-[20px] overflow-hidden" style={{ ...cardShadow, ...jakarta }}>
            <div className="hidden md:grid grid-cols-[200px_1fr_1fr] gap-8 px-8 py-4 bg-[#fafafa] border-b border-[#e5e5e5]">
              {["STAGE", "WHAT I OWNED", "HOW IT SHAPED THE PRODUCT"].map((h) => (
                <span key={h} className="text-sm tracking-[2px] text-[#7c5cff]" style={mono}>{h}</span>
              ))}
            </div>
            {roleRows.map((r) => (
              <div key={r.stage} className="grid md:grid-cols-[200px_1fr_1fr] gap-2 md:gap-8 px-6 md:px-8 py-6 border-b border-[#e5e5e5] last:border-b-0">
                <p className="text-[#010101] text-xl font-bold" style={bricolage}>{r.stage}</p>
                <p className="text-[#4a5266] text-lg leading-7">
                  <span className="md:hidden text-xs tracking-[2px] text-[#7c5cff] block mb-1" style={mono}>WHAT I OWNED</span>
                  {r.owned}
                </p>
                <p className="text-[#6b7280] text-lg leading-7">
                  <span className="md:hidden text-xs tracking-[2px] text-[#7c5cff] block mb-1 mt-2" style={mono}>HOW IT SHAPED THE PRODUCT</span>
                  {r.how}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Validation Framework & Success */}
        <section className="w-full max-w-[1200px] flex flex-col gap-10">
          <SectionLabel>VALIDATION FRAMEWORK &amp; SUCCESS</SectionLabel>
          <h2 className={h2} style={bricolage}>
            How we define{" "}
            <span className="gradient-warm">success</span>
          </h2>
          <p className={lead} style={jakarta}>Six dimensions used to validate Hiring Hall&apos;s business and user value.</p>
          <ol className="bg-white border border-[#d4d4d4] rounded-[20px] grid md:grid-cols-2 gap-x-14 px-5 md:px-12 py-2 md:py-4" style={cardShadow}>
            {successDimensions.map((d) => (
              <li key={d.n} className="flex gap-4 md:gap-6 items-start py-6 md:py-7 border-b border-[#e5e5e5] last:border-b-0 md:[&:nth-last-child(2)]:border-b-0">
                <span className="text-[#7c5cff] text-xl md:text-2xl shrink-0 w-9 md:w-12 leading-tight" style={{ ...mono, fontWeight: 800 }}>{d.n}</span>
                <div className="flex flex-col gap-1">
                  <p className="text-[#010101] text-xl md:text-2xl font-bold leading-tight" style={bricolage}>{d.title}</p>
                  <p className="text-[#6a6a6a] text-lg leading-7" style={jakarta}>{d.question}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Research & Discovery */}
        <section className="w-full max-w-[1200px] flex flex-col gap-10">
          <SectionLabel>RESEARCH &amp; DISCOVERY</SectionLabel>
          <h2 className={h2} style={bricolage}>
            The real problem was{" "}
            <span className="gradient-warm">visibility and trust</span>
          </h2>
          <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
            <div className="flex flex-col items-center gap-2 text-center">
              <span className="text-[55px] font-bold leading-none text-[#2f6fe4]" style={bricolage}>22</span>
              <span className="text-[#010101] text-2xl font-bold max-w-[220px] leading-tight" style={bricolage}>
                Pros and companies interviewed
              </span>
            </div>
            <p className={`${lead} flex-1 min-w-[280px]`} style={jakarta}>
              I interviewed 12 construction pros and 10 companies. Skilled tradespeople had no credible way to present
              themselves, and companies had no reliable way to find them.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <InsightCard title="User needs" accent="12 pros, 10 companies" accentColor="#7c5cff">
              Users don&apos;t just want a job board; they want a digital handshake: a way to verify a person&apos;s reputation and work quality outside of their physical inner circle.
            </InsightCard>
            <InsightCard title="Funnel Analysis" accent="68% drop-off" accentColor="#ff6b9a">
              Analyzed user journeys revealing 68% of contractors dropped off during the job requirements step.
            </InsightCard>
            <InsightCard title='"I need work (or workers) fast, like today"' accent="Hours, not weeks" accentColor="#4fc3ff">
              <ul className="list-disc pl-5 space-y-1">
                <li>Hiring delays = lost income (workers)</li>
                <li>Hiring delays = project risk (companies)</li>
                <li>Weeks-long cycles didn&apos;t match job site reality</li>
              </ul>
            </InsightCard>
            <InsightCard title="Mobile Adoption" accent="80% job searches via mobile" accentColor="#4fc3ff">
              Majority of tradesmen and companies use mobile devices for finding jobs or workers.
            </InsightCard>
          </div>
          <Flow label="WHERE CONTRACTORS DROPPED OFF" steps={[
            { title: "Start a job post" },
            { title: "Job requirements step", note: "68% of contractors dropped off here", highlight: true },
            { title: "Post goes live" },
          ]} />
          <Shot src={assets.heroImage1} alt="Customer journey map for an electrician: his day from home to job sites, his thoughts, and opportunities for Hiring Hall"
            caption="Customer journey map: a day in the life of a part-time electrician." />
        </section>

        {/* Insights & Strategy */}
        <section className="w-full max-w-[1200px] flex flex-col gap-10">
          <SectionLabel>INSIGHTS &amp; STRATEGY</SectionLabel>
          <h2 className={h2} style={bricolage}>
            Build the LinkedIn + Uber for{" "}
            <span className="gradient-cool">skilled trades</span>
          </h2>
          <p className={lead} style={jakarta}>
            We stopped designing for hiring workflows and started designing for how work actually happens on job sites.
          </p>
          <Flywheel stages={[
            { title: "Verified pros join", note: "Credentials and work portfolios, not résumés" },
            { title: "Faster matches", note: "On-demand requests built for live job sites" },
            { title: "More companies hire", note: "Real-time availability for project-based work" },
            { title: "Reputation compounds", note: "Connections and endorsements grow with the network" },
          ]} />
          <Shot src={assets.heroImage2} alt="The digital Hiring Hall ecosystem: skills-first identity, fast on-demand matching, a growing network, and dynamic scheduling" />
        </section>

        {/* Validation & Prototyping */}
        <section className="w-full max-w-[1200px] flex flex-col gap-10">
          <SectionLabel>VALIDATION &amp; PROTOTYPING</SectionLabel>
          <h2 className={h2} style={bricolage}>
            Two directions, one question:{" "}
            <span className="gradient-warm">what&apos;s the core loop?</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {directions.map((d) => (
              <div key={d.name} className="bg-white rounded-[20px] p-6 md:p-8 flex flex-col gap-4"
                style={{ ...cardShadow, border: d.chosen ? "2px solid #7c5cff" : "1px solid #d4d4d4" }}>
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <p className="text-[#010101] text-2xl font-bold" style={bricolage}>{d.name}</p>
                  <span className={`text-xs tracking-[1.5px] px-3 py-1 rounded-full ${d.chosen ? "bg-[#7c5cff] text-white" : "bg-[#f3f3f3] text-[#6b7280]"}`} style={mono}>
                    {d.chosen ? "CHOSEN" : "GROWTH LEVER"}
                  </span>
                </div>
                <span className="text-[#7c5cff] text-sm tracking-[1.5px]" style={mono}>{d.tag.toUpperCase()}</span>
                <ol className="flex flex-col gap-2">
                  {d.loop.map((step, i) => (
                    <li key={step} className="flex items-center gap-3 text-[#4a5266] text-lg" style={jakarta}>
                      <span className="w-7 h-7 shrink-0 rounded-full bg-[#f4f0ff] text-[#7c5cff] text-sm flex items-center justify-center" style={mono}>{i + 1}</span>
                      {step}
                    </li>
                  ))}
                </ol>
                <p className="text-[#6b7280] text-base leading-6 pt-2 border-t border-[#efefef]" style={jakarta}>{d.outcome}</p>
              </div>
            ))}
          </div>
          <p className="text-[#010101] text-2xl font-bold pt-4" style={bricolage}>What we learned</p>
          <div className="flex flex-col gap-6">
            <NumberedItem n="01">Urgency beat community: time-to-hire was the #1 pain point, so on-demand matching became the core loop.</NumberedItem>
            <NumberedItem n="02">Pros needed to show verified credentials and real work, not résumés built for office jobs.</NumberedItem>
            <NumberedItem n="03">80% of job searches happen on a phone, so the product had to work on the job site.</NumberedItem>
            <NumberedItem n="04">The company job-posting flow needed more testing: it got 40% of the cycles the worker side did.</NumberedItem>
          </div>
        </section>

        {/* Design Decisions */}
        <section className="w-full max-w-[1200px] flex flex-col gap-10">
          <SectionLabel>DESIGN DECISIONS</SectionLabel>
          <h2 className={h2} style={bricolage}>
            The choices we made, and the ones{" "}
            <span className="gradient-warm">we deliberately didn&apos;t</span>
          </h2>
          <ol className="flex flex-col">
            <DecisionRow n="01" label="SPEED" title="Hire in hours, not weeks." image="/images/hh-dd-speed.jpg"
              alt="Map view of nearby jobs with pay rates, and a Carpenter job card at $75 an hour">
              On-demand requests and a live map put nearby, available work one tap away, with trade, rate and distance up
              front. No applications, no waiting.
            </DecisionRow>
            <DecisionRow n="02" label="TRUST" title="Make reputation visible." reverse image="/images/hh-dd-trust.jpg"
              alt="Feed of pros with their trade, union status, star ratings and contact buttons">
              Ratings, union status and verified credentials sit on every profile card, so a company can judge a pro
              without a referral from someone they know.
            </DecisionRow>
            <DecisionRow n="03" label="MOBILE-FIRST" title="Designed for the job site." image="/images/hh-dd-mobile.jpg"
              alt="Job details screen with the project photo, pay, distance, hiring manager and job description">
              80% of job searches happen on a phone, so we shipped Android first and cut desktop. Right for pros, though
              enterprise accounts managing many hires later needed desktop workflows.
            </DecisionRow>
            <DecisionRow n="04" label="BRAND" title="Built for the trades." reverse image="/images/hh-dd-brand.jpg"
              alt="Hiring Hall website hero in black and yellow: Instantly connecting contractors with trusted pros">
              Bold black and yellow, hard-hat imagery and plain language that feels like the job site, not an HR tool.
            </DecisionRow>
          </ol>
        </section>

        {/* Final Design */}
        <section className="w-full max-w-[1200px] flex flex-col gap-10">
          <SectionLabel>FINAL DESIGN</SectionLabel>
          <h2 className={h2} style={bricolage}>
            One app for{" "}
            <span className="gradient-cool">pros and companies</span>
          </h2>
          <Shot src={assets.heroImage3} alt="Three app screens: a map of nearby jobs, a feed of pros, and job details" />
          <div className="flex flex-col gap-4">
            <Flow label="FOR PROS" steps={[
              { title: "Sign up" },
              { title: "Build credentials & portfolio" },
              { title: "Set availability" },
              { title: "Get matched or browse the feed" },
              { title: "Work, get rated, get endorsed" },
            ]} />
            <Flow label="FOR COMPANIES" steps={[
              { title: "Sign up" },
              { title: "Request a pro on demand" },
              { title: "Review verified matches" },
              { title: "Hire and chat" },
              { title: "Rate and endorse" },
            ]} />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {features.map((f) => (
              <div key={f.title} className="bg-white border border-[#d4d4d4] rounded-[16px] px-5 py-4 flex flex-col gap-1" style={cardShadow}>
                <span className="text-[#010101] text-lg font-bold leading-snug" style={bricolage}>{f.title}</span>
                <span className="text-[#7c5cff] text-sm" style={mono}>{f.accent}</span>
              </div>
            ))}
          </div>
          <div className="w-full flex flex-col items-center gap-4 pt-6">
            <p className="text-sm tracking-[2px] text-[#a3a3a3] uppercase" style={{ fontFamily: "var(--font-jetbrains)", fontWeight: 500 }}>
              Interactive Prototype
            </p>
            <div style={{ width: 380, maxWidth: "100%", height: 730, borderRadius: 46, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.45)", flexShrink: 0, background: "#111" }}>
              <iframe src="/prototype/index.html" title="Hiring Hall Clickable Prototype"
                style={{ width: 380, height: 730, border: "none", display: "block" }} scrolling="no" />
            </div>
            <p className="text-sm text-[#6b7280] text-center max-w-[340px]" style={{ fontFamily: "var(--font-jakarta)" }}>
              Tap through 60 screens: full registration, job feed, chat, apply flow &amp; more
            </p>
          </div>
          <Shot src={assets.heroImage4} alt="Hiring Hall marketing website: hire qualified pros in seconds, benefits for pros and companies"
            caption="The marketing site." className="w-full max-w-[760px] self-center" />
        </section>

        {/* Impact, Learnings & Targets */}
        <section className="w-full max-w-[1200px] flex flex-col gap-10 pb-32">
          <SectionLabel>IMPACT, LEARNINGS &amp; TARGETS</SectionLabel>
          <h2 className={h2} style={bricolage}>
            From blueprint to launch,{" "}
            <span className="gradient-cool">modernizing how construction hires.</span>
          </h2>
          <div className="flex flex-wrap gap-4">
            <StatCard value="42%" label="User acquisition" gradient="gradient-warm" />
            <StatCard value="24%" label="Lift In Engagement" gradient="gradient-cool" />
            <StatCard value="80%" label="Reduction in Word-of-mouth dependency" gradient="gradient-warm-reverse" />
            <div className="bg-white border border-[#d4d4d4] rounded-[20px] flex-1 min-w-[240px] max-w-[284px] h-[260px] flex flex-col items-center justify-center gap-2 p-6 text-center"
              style={cardShadow}>
              <span className="text-[4rem] font-bold leading-none gradient-cool" style={bricolage}>-1<br />Hour</span>
              <span className="text-[#6b7280] text-lg" style={{ fontFamily: "var(--font-jakarta)" }}>To Hire Skilled Workers</span>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <NumberedItem n="01">Weight employer-side testing evenly from the start: the job-posting flow needed two more iteration cycles that ran after launch.</NumberedItem>
            <NumberedItem n="02">Worker-first supply seeding worked, the proven two-sided marketplace playbook, before driving employer demand.</NumberedItem>
            <NumberedItem n="03">Next: desktop workflows for enterprise accounts managing multiple hires.</NumberedItem>
          </div>
        </section>

        {/* Next Case Study */}
        <section className="w-full max-w-[1200px] flex flex-col items-center gap-6 pb-24">
          <span className="text-[#a3a3a3] text-sm tracking-[2px]" style={{ fontFamily: "var(--font-jetbrains)", fontWeight: 500 }}>NEXT CASE STUDY</span>
          <Link
            href="/contentdial"
            className="flex items-center gap-3 px-10 py-5 rounded-full border-2 border-[#7c5cff] text-[#7c5cff] text-xl font-medium hover:bg-[#7c5cff] hover:text-white transition-colors duration-200"
            style={{ fontFamily: "var(--font-jakarta)" }}
          >
            ContentDial: AI-Powered Content Intelligence
            <svg width="28" height="15" viewBox="0 0 28 15" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 7.5H26M26 7.5L20 1M26 7.5L20 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </section>
      </main>

      {/* Contact footer */}
      <footer id="contact" className="bg-black w-full flex justify-center px-8 mt-0">
        <div className="w-full max-w-[1200px] py-20 flex flex-col gap-16">
          <div className="flex items-center gap-4">
            <div className="h-px w-8" style={{ background: warmGradient }} />
            <span className="text-[#f0f0f0] text-sm tracking-[2px]"
              style={{ fontFamily: "var(--font-jetbrains)", fontWeight: 700 }}>CONTACT</span>
          </div>
          <h2 className="text-white text-[clamp(2.5rem,5vw,3.75rem)] font-extrabold leading-[1.2] max-w-[680px]"
            style={{ fontFamily: "var(--font-bricolage)" }}>
            Let&apos;s build something great together.
          </h2>
          <div className="flex flex-wrap gap-5 items-center">
            <a href="mailto:peterlee01@gmail.com"
              className="flex items-center gap-3 px-8 py-4 rounded-full text-white text-base font-medium hover:opacity-90 transition-opacity"
              style={{ fontFamily: "var(--font-jakarta)", background: "linear-gradient(90deg, #7c5cff 19.231%, #ff6b9a 57.212%, #ffb070 87.019%)" }}>
              peterlee01@gmail.com
            </a>
            <a href="https://www.linkedin.com/in/pldesigns/" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 rounded-full text-white text-base font-medium hover:opacity-90 transition-opacity"
              style={{ fontFamily: "var(--font-jakarta)", background: "linear-gradient(90deg, #4fc3ff, #7c5cff 73.792%)" }}>
              LinkedIn
            </a>
            <a href="/api/resume" download="Peter_Lee_Resume_090526.pdf"
              className="flex items-center gap-3 px-8 py-4 rounded-full text-white text-base font-medium hover:opacity-90 transition-opacity border border-white/30"
              style={{ fontFamily: "var(--font-jakarta)" }}>
              Download Resume
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M7 1v9M7 10L4 7m3 3 3-3M1 12h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>
      </footer>
      <BackToTop />
    </div>
  );
}

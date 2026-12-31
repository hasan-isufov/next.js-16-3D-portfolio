import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Atlas One — Global Intelligence Concept | Hasan Isufov",
  description:
    "A self-initiated 3D-inspired interface concept exploring global connectivity, mapping layers and route intelligence.",
  alternates: {
    canonical: "https://www.hasanisufov.co.uk/concept-projects/atlas-one",
  },
  openGraph: {
    title: "Atlas One — Global Intelligence Concept",
    description: "A fictional global intelligence interface concept by Hasan Isufov.",
    url: "https://www.hasanisufov.co.uk/concept-projects/atlas-one",
    type: "website",
  },
};

const capabilities = [
  {
    number: "01",
    title: "A global point of view",
    description:
      "A globe-led visual language gives complex, cross-border information a clear spatial context.",
  },
  {
    number: "02",
    title: "Layered information",
    description:
      "Independent data layers make it easier to move from a broad overview to a focused detail.",
  },
  {
    number: "03",
    title: "Designed for clarity",
    description:
      "Quiet typography, deliberate contrast and concise interface patterns keep attention on the task.",
  },
];

export default function AtlasOnePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#070b18] text-[#eef2ff]">
      <div className="pointer-events-none fixed inset-0 opacity-50 [background:radial-gradient(ellipse_at_50%_0%,rgba(67,91,190,0.28),transparent_48%)]" />
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-6 sm:px-8">
        <Link href="/concept-projects" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#8ca3ff]/30 bg-[#8ca3ff]/10 text-sm font-semibold text-[#a9baff]">A</span>
          <span className="text-sm font-semibold tracking-[0.24em]">ATLAS ONE</span>
        </Link>
        <nav className="hidden items-center gap-8 text-xs text-white/55 sm:flex">
          <a href="#platform" className="transition hover:text-white">Platform</a>
          <a href="#layers" className="transition hover:text-white">Layers</a>
          <a href="#about" className="transition hover:text-white">About</a>
        </nav>
        <Link href="/concept-projects" className="rounded-full border border-white/15 px-4 py-2 text-xs text-white/75 transition hover:border-white/40 hover:text-white">
          All concepts ↗
        </Link>
      </header>

      <section className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-20 pt-12 sm:px-8 lg:grid-cols-[0.86fr_1.14fr] lg:gap-4 lg:pb-28 lg:pt-16">
        <div className="relative z-10">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#8ca3ff]/25 bg-[#8ca3ff]/[0.08] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#aebdff]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#aebdff]" />
            Global intelligence · Concept interface
          </p>
          <h1 className="mt-8 max-w-2xl text-5xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-7xl xl:text-[5.8rem]">
            A wider view
            <span className="block text-[#879cff]">of the world.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-[#aab3ce] sm:text-lg">
            Atlas One is a fictional digital platform concept for exploring
            global connections. A calm, dimensional interface turns a complex
            world into something easier to navigate.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#platform" className="rounded-full bg-[#b8c5ff] px-6 py-3 text-sm font-semibold text-[#101a3a] transition hover:bg-white">
              Explore the concept <span className="ml-2">↗</span>
            </a>
            <Link href="/concept-projects" className="rounded-full border border-white/15 px-6 py-3 text-sm text-white/75 transition hover:border-white/40 hover:text-white">
              Back to showcase
            </Link>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-6 text-[10px] uppercase tracking-[0.18em] text-white/40">
            <span>Spatial UI</span>
            <span>3D visual direction</span>
            <span>Responsive concept</span>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[680px]">
          <div className="absolute inset-[10%] rounded-full bg-[#526bff]/15 blur-[70px]" />
          <div className="absolute inset-[7%] rounded-full border border-[#9aabff]/10" />
          <div className="absolute inset-[15%] rounded-full border border-dashed border-[#9aabff]/20" />
          <div className="absolute inset-[23%] rounded-full border border-[#9aabff]/10" />
          <svg viewBox="0 0 700 700" role="img" aria-label="Abstract glowing digital globe with orbital paths" className="relative h-full w-full drop-shadow-[0_25px_80px_rgba(53,82,220,0.25)]">
            <defs>
              <radialGradient id="atlasOcean" cx="34%" cy="28%" r="75%">
                <stop offset="0%" stopColor="#667eea" />
                <stop offset="48%" stopColor="#243c86" />
                <stop offset="100%" stopColor="#0b1538" />
              </radialGradient>
              <linearGradient id="atlasLand" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#d7e0ff" stopOpacity=".94" />
                <stop offset="100%" stopColor="#829bff" stopOpacity=".38" />
              </linearGradient>
              <radialGradient id="atlasGlow">
                <stop offset="0%" stopColor="#9eb0ff" stopOpacity=".38" />
                <stop offset="100%" stopColor="#9eb0ff" stopOpacity="0" />
              </radialGradient>
              <clipPath id="atlasClip"><circle cx="350" cy="350" r="206" /></clipPath>
            </defs>
            <circle cx="350" cy="350" r="270" fill="url(#atlasGlow)" />
            <ellipse cx="350" cy="350" rx="292" ry="92" fill="none" stroke="#8ea3ff" strokeOpacity=".22" strokeWidth="1.4" transform="rotate(-24 350 350)" />
            <ellipse cx="350" cy="350" rx="292" ry="92" fill="none" stroke="#8ea3ff" strokeOpacity=".18" strokeWidth="1.2" transform="rotate(34 350 350)" />
            <circle cx="350" cy="350" r="206" fill="url(#atlasOcean)" stroke="#a9baff" strokeOpacity=".45" strokeWidth="1.5" />
            <g clipPath="url(#atlasClip)" fill="none" stroke="#9bb0ff" strokeOpacity=".2">
              <ellipse cx="350" cy="350" rx="190" ry="70" />
              <ellipse cx="350" cy="350" rx="190" ry="132" />
              <ellipse cx="350" cy="350" rx="190" ry="180" />
              <ellipse cx="350" cy="350" rx="74" ry="205" />
              <ellipse cx="350" cy="350" rx="142" ry="205" />
              <path d="M144 350H556M165 275H535M165 425H535" />
            </g>
            <g clipPath="url(#atlasClip)" fill="url(#atlasLand)" stroke="#dce4ff" strokeOpacity=".3" strokeWidth="1">
              <path d="M206 223l30-22 39 3 20 18-12 22-28 7-9 29-22 14-14-22-24-8-12-22z" />
              <path d="M290 297l34 12 20 30-8 31-18 26-6 42-19 35-19-22 4-37-19-39 1-33z" />
              <path d="M350 201l35-24 49 7 31 24 42 4 27 26-14 22-33-3-17 21-38-5-22 23-41-10-31-27-19-29z" />
              <path d="M435 319l30-23 41 8 30 31-11 35-27 11-7 39-29 28-26-18-10-42-23-22z" />
              <path d="M523 465l27-9 31 18-8 27-40 7-22-18z" />
              <path d="M176 493l31-12 25 21-15 29-33-4-18-19z" />
            </g>
            <g fill="none" stroke="#c6d1ff" strokeWidth="2" strokeLinecap="round">
              <path d="M218 325Q350 175 485 315" strokeOpacity=".7" />
              <path d="M260 454Q365 250 500 400" strokeOpacity=".45" />
              <path d="M230 245Q350 430 485 260" strokeOpacity=".4" />
            </g>
            <g fill="#e5eaff">
              <circle cx="218" cy="325" r="5" /><circle cx="485" cy="315" r="5" />
              <circle cx="260" cy="454" r="4" /><circle cx="500" cy="400" r="4" />
              <circle cx="350" cy="175" r="4" />
            </g>
            <circle cx="584" cy="204" r="7" fill="#c0ccff" />
            <circle cx="584" cy="204" r="18" fill="#aebdff" fillOpacity=".12" />
            <circle cx="115" cy="432" r="5" fill="#94a7ff" />
            <circle cx="115" cy="432" r="15" fill="#94a7ff" fillOpacity=".12" />
          </svg>
          <div className="absolute left-[2%] top-[24%] rounded-2xl border border-white/10 bg-[#111a38]/90 px-4 py-3 shadow-xl backdrop-blur">
            <p className="text-[9px] uppercase tracking-[0.18em] text-[#8e9dc8]">View mode</p>
            <p className="mt-1 text-xs font-medium text-white">Global overview</p>
          </div>
          <div className="absolute bottom-[14%] right-[1%] rounded-2xl border border-white/10 bg-[#111a38]/90 px-4 py-3 shadow-xl backdrop-blur">
            <p className="text-[9px] uppercase tracking-[0.18em] text-[#8e9dc8]">Interface layer</p>
            <p className="mt-1 text-xs font-medium text-white">Connected systems</p>
          </div>
        </div>
      </section>

      <section id="platform" className="relative border-y border-white/10 bg-white/[0.025]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:py-20">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8fa2ff]">The platform idea</p>
            <h2 className="mt-5 max-w-md text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Complexity, given a clear shape.</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            {capabilities.map((item) => (
              <article key={item.number} className="rounded-2xl border border-white/10 bg-[#10172c] p-6">
                <p className="text-xs text-[#91a3ff]">{item.number}</p>
                <h3 className="mt-8 text-lg font-medium">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#aab3ce]">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="layers" className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8fa2ff]">Designed in layers</p>
          <h2 className="mt-5 text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">From the big picture to the finer detail.</h2>
          <p className="mt-6 max-w-xl leading-8 text-[#aab3ce]">The interface direction pairs a dimensional globe with a restrained information panel. The visualisation is illustrative, while the layout demonstrates hierarchy, navigation and responsive composition.</p>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-[#10172c] p-5 shadow-2xl sm:p-7">
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <div><p className="text-xs font-semibold tracking-[0.16em]">ATLAS / OVERVIEW</p><p className="mt-1 text-[10px] text-white/40">Illustrative workspace</p></div>
            <span className="rounded-full border border-[#93a7ff]/30 px-3 py-1.5 text-[9px] text-[#b7c4ff]">DEMO DATA</span>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_0.65fr]">
            <div className="relative flex min-h-48 items-center justify-center overflow-hidden rounded-2xl bg-[#19264e]">
              <div className="absolute h-40 w-40 rounded-full bg-[#637fff]/20 blur-2xl" />
              <div className="relative h-32 w-32 rounded-full border border-[#a8baff]/45 bg-[radial-gradient(circle_at_30%_25%,#7188e8,#253c82_58%,#101b42)] shadow-[0_0_55px_rgba(102,130,255,.2)]">
                <div className="absolute inset-4 rounded-full border border-white/20" />
                <div className="absolute left-4 right-4 top-1/2 h-px bg-white/20" />
                <div className="absolute bottom-4 left-1/2 top-4 w-px bg-white/20" />
              </div>
              <span className="absolute bottom-4 left-4 text-[9px] uppercase tracking-[0.18em] text-white/55">Global view / concept</span>
            </div>
            <div className="flex flex-col justify-between rounded-2xl bg-[#0b1226] p-4">
              <div><p className="text-[9px] uppercase tracking-[0.17em] text-white/40">Selected layer</p><p className="mt-2 text-sm font-medium">Network paths</p></div>
              <div className="space-y-3">
                <div className="h-1.5 rounded-full bg-white/10"><div className="h-1.5 w-3/4 rounded-full bg-[#94a7ff]" /></div>
                <div className="h-1.5 rounded-full bg-white/10"><div className="h-1.5 w-1/2 rounded-full bg-[#94a7ff]/65" /></div>
                <div className="h-1.5 rounded-full bg-white/10"><div className="h-1.5 w-2/3 rounded-full bg-[#94a7ff]/45" /></div>
              </div>
              <p className="text-[9px] leading-5 text-white/40">Illustrative visual layer — not connected to live services.</p>
            </div>
          </div>
        </div>
      </section>

      <footer id="about" className="border-t border-white/10 px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div><p className="text-sm font-semibold tracking-[0.2em]">ATLAS ONE</p><p className="mt-2 text-xs text-white/40">Independent concept demo by Hasan Isufov.</p></div>
          <p className="max-w-xl text-xs leading-6 text-white/40">Fictional brand and illustrative interface. No live mapping, tracking, route intelligence or third-party data integrations are connected.</p>
          <Link href="/concept-projects" className="text-xs text-[#aebdff] transition hover:text-white">← All concept projects</Link>
        </div>
      </footer>
    </main>
  );
}

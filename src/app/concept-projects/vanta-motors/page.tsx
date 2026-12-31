import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vanta Motors — Electric Mobility Concept | Hasan Isufov",
  description:
    "A self-initiated premium automotive landing-page concept with a sculptural electric vehicle visual and responsive editorial layout.",
  alternates: {
    canonical: "https://www.hasanisufov.co.uk/concept-projects/vanta-motors",
  },
  openGraph: {
    title: "Vanta Motors — Electric Mobility Concept",
    description: "A fictional electric mobility brand and interface concept by Hasan Isufov.",
    url: "https://www.hasanisufov.co.uk/concept-projects/vanta-motors",
    type: "website",
  },
};

const principles = [
  {
    number: "01 / FORM",
    title: "Purposeful surfaces",
    description: "A restrained silhouette and confident geometry form the centre of the product story.",
  },
  {
    number: "02 / DRIVE",
    title: "Electric by design",
    description: "The concept language puts quiet movement, considered details and a clean interface first.",
  },
  {
    number: "03 / DIGITAL",
    title: "A focused journey",
    description: "A clear hierarchy guides visitors from the first impression to the design details.",
  },
];

export default function VantaMotorsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#090d0d] text-[#f1f3eb]">
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-6 sm:px-8">
        <Link href="/concept-projects" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d4e3a5]/50 text-xs font-semibold text-[#d4e3a5]">V</span>
          <span className="text-sm font-semibold tracking-[0.25em]">VANTA MOTORS</span>
        </Link>
        <nav className="hidden items-center gap-8 text-[10px] uppercase tracking-[0.18em] text-white/50 sm:flex">
          <a href="#design" className="transition hover:text-white">Design</a>
          <a href="#details" className="transition hover:text-white">Details</a>
          <a href="#manifesto" className="transition hover:text-white">Manifesto</a>
        </nav>
        <Link href="/concept-projects" className="rounded-full border border-white/15 px-4 py-2 text-xs text-white/75 transition hover:border-[#d4e3a5]/60 hover:text-[#d4e3a5]">All concepts ↗</Link>
      </header>

      <section className="relative mx-auto max-w-7xl px-5 pb-20 pt-12 sm:px-8 lg:pb-28 lg:pt-16">
        <div className="absolute right-[-12%] top-[-4%] h-[600px] w-[600px] rounded-full bg-[#b6d36f]/[0.08] blur-[110px]" />
        <div className="relative z-10 grid items-end gap-10 lg:grid-cols-[0.78fr_1.22fr]">
          <div className="pb-7">
            <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.23em] text-[#c6df8c]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c6df8c]" />
              Electric mobility · Design concept
            </p>
            <h1 className="mt-8 text-5xl font-semibold leading-[0.95] tracking-[-0.065em] sm:text-7xl xl:text-[6.1rem]">
              The future
              <span className="block text-[#c6df8c]">has a form.</span>
            </h1>
            <p className="mt-7 max-w-lg text-base leading-8 text-white/55 sm:text-lg">
              Vanta is a fictional electric mobility brand exploring the
              meeting point of sculptural vehicle design and a refined digital
              launch experience.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#design" className="rounded-full bg-[#d4e3a5] px-6 py-3 text-sm font-semibold text-[#17200d] transition hover:bg-white">Discover the design ↗</a>
              <Link href="/concept-projects" className="rounded-full border border-white/15 px-6 py-3 text-sm text-white/75 transition hover:border-white/40 hover:text-white">Back to showcase</Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-x-[12%] bottom-[14%] h-20 rounded-full bg-[#b6d36f]/10 blur-3xl" />
            <svg viewBox="0 0 1000 520" role="img" aria-label="Sculptural concept electric sports car illustration" className="relative w-full drop-shadow-[0_30px_65px_rgba(0,0,0,0.55)]">
              <defs>
                <linearGradient id="vantaBody" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f0f2e9" />
                  <stop offset="25%" stopColor="#aab3a2" />
                  <stop offset="52%" stopColor="#56615a" />
                  <stop offset="78%" stopColor="#c5cdbd" />
                  <stop offset="100%" stopColor="#4b554e" />
                </linearGradient>
                <linearGradient id="vantaGlass" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#5b756b" />
                  <stop offset="100%" stopColor="#111b19" />
                </linearGradient>
                <linearGradient id="vantaFloor" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#d3e0a1" stopOpacity=".2" />
                  <stop offset="100%" stopColor="#d3e0a1" stopOpacity="0" />
                </linearGradient>
              </defs>
              <ellipse cx="510" cy="416" rx="390" ry="42" fill="url(#vantaFloor)" />
              <path d="M104 329C143 300 204 278 284 266L388 190C433 157 478 139 548 137L676 138C721 139 756 160 794 198L872 271C914 286 940 303 950 329L944 365C937 381 914 389 875 391L166 391C131 388 111 375 104 353Z" fill="url(#vantaBody)" stroke="#e9efdc" strokeOpacity=".6" strokeWidth="3" />
              <path d="M326 264L420 199C456 176 490 164 544 164L668 165C704 166 725 181 751 208L803 263Z" fill="url(#vantaGlass)" stroke="#d8e2d2" strokeOpacity=".42" strokeWidth="2" />
              <path d="M545 166L548 262M674 166L704 263" stroke="#d3dfd0" strokeOpacity=".45" strokeWidth="3" />
              <path d="M147 322C235 299 310 291 385 288L811 289C858 289 897 300 928 320" fill="none" stroke="#f0f3e7" strokeOpacity=".55" strokeWidth="3" />
              <path d="M125 346L208 344M855 342L926 342" stroke="#d7e69c" strokeWidth="7" strokeLinecap="round" />
              <path d="M353 278L415 270M725 278L785 279" stroke="#e6eadf" strokeOpacity=".5" strokeWidth="2" />
              <path d="M284 390C291 337 326 307 375 307C426 307 458 343 461 391M677 391C681 337 716 307 766 307C816 307 851 343 853 391" fill="#0a100e" stroke="#889388" strokeWidth="5" />
              <circle cx="374" cy="374" r="49" fill="#090d0d" stroke="#899387" strokeWidth="6" />
              <circle cx="374" cy="374" r="27" fill="#29332d" stroke="#d0d9c7" strokeWidth="3" />
              <circle cx="374" cy="374" r="9" fill="#cbd5b9" />
              <circle cx="766" cy="374" r="49" fill="#090d0d" stroke="#899387" strokeWidth="6" />
              <circle cx="766" cy="374" r="27" fill="#29332d" stroke="#d0d9c7" strokeWidth="3" />
              <circle cx="766" cy="374" r="9" fill="#cbd5b9" />
              <path d="M188 309L268 291M840 289L888 305" stroke="#fff" strokeOpacity=".25" strokeWidth="2" />
            </svg>
            <div className="absolute bottom-[5%] left-[7%] text-[9px] uppercase tracking-[0.22em] text-white/35">VANTA / Concept vehicle study 01</div>
          </div>
        </div>
        <div className="relative mt-14 grid grid-cols-2 gap-3 border-t border-white/10 pt-7 sm:grid-cols-4">
          <div><p className="text-[9px] uppercase tracking-[0.18em] text-white/35">Direction</p><p className="mt-2 text-sm">Electric mobility</p></div>
          <div><p className="text-[9px] uppercase tracking-[0.18em] text-white/35">Design language</p><p className="mt-2 text-sm">Sculptural minimalism</p></div>
          <div><p className="text-[9px] uppercase tracking-[0.18em] text-white/35">Digital experience</p><p className="mt-2 text-sm">Product storytelling</p></div>
          <div><p className="text-[9px] uppercase tracking-[0.18em] text-white/35">Project type</p><p className="mt-2 text-sm text-[#c6df8c]">Independent concept</p></div>
        </div>
      </section>

      <section id="design" className="border-y border-white/10 bg-[#101615]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#c6df8c]">Design philosophy</p>
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">Less noise. More intention.</h2>
            <p className="mt-5 leading-8 text-white/55">The concept pairs a high-contrast visual system with a simple editorial rhythm. Product details stay easy to scan, while the vehicle remains the focus.</p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {principles.map((item) => (
              <article key={item.number} className="rounded-2xl border border-white/10 bg-[#151d1a] p-7">
                <p className="text-[9px] tracking-[0.2em] text-[#c6df8c]">{item.number}</p>
                <h3 className="mt-8 text-xl font-medium">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/50">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="details" className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_0.9fr] lg:py-28">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#c6df8c]">A digital product story</p>
          <h2 className="mt-5 max-w-xl text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">A launch experience built around the object.</h2>
        </div>
        <div className="space-y-5 text-sm leading-8 text-white/55">
          <p>From the first hero frame to the final detail panel, the page is designed to create a clear sense of progression without overwhelming the visitor.</p>
          <p>Responsive sections, accessible navigation and a flexible type scale make the concept suitable for desktop and mobile presentation.</p>
          <p className="rounded-2xl border border-[#c6df8c]/20 bg-[#c6df8c]/[0.06] p-5 text-xs leading-6 text-[#d9e6b2]">The vehicle, brand, visual and all product details are fictional. Any dimensions, technical specifications, pricing or availability that might appear in a future extension would be illustrative sample content only.</p>
        </div>
      </section>

      <footer id="manifesto" className="border-t border-white/10 px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div><p className="text-sm font-semibold tracking-[0.22em]">VANTA MOTORS</p><p className="mt-2 text-xs text-white/35">Independent concept demo by Hasan Isufov.</p></div>
          <p className="max-w-xl text-xs leading-6 text-white/35">Fictional automotive brand and concept vehicle. This is not a real manufacturer, production car, sales offer or live configurator.</p>
          <Link href="/concept-projects" className="text-xs text-[#c6df8c] transition hover:text-white">← All concept projects</Link>
        </div>
      </footer>
    </main>
  );
}

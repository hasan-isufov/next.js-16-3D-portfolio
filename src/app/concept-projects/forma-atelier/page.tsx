import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Forma Atelier — Architecture Concept | Hasan Isufov",
  description:
    "A self-initiated architecture and interior design website concept with an editorial layout and dimensional architectural studies.",
  alternates: {
    canonical: "https://www.hasanisufov.co.uk/concept-projects/forma-atelier",
  },
  openGraph: {
    title: "Forma Atelier — Architecture Concept",
    description: "A fictional architecture studio website concept by Hasan Isufov.",
    url: "https://www.hasanisufov.co.uk/concept-projects/forma-atelier",
    type: "website",
  },
};

const studies = [
  {
    index: "01",
    name: "Courtyard House",
    type: "Residential study",
    description: "A sequence of quiet spaces arranged around a central garden.",
    tone: "bg-[#d8d1c3]",
  },
  {
    index: "02",
    name: "Stillness Pavilion",
    type: "Spatial study",
    description: "A light pavilion exploring shadow, proportion and material.",
    tone: "bg-[#c4c8bd]",
  },
  {
    index: "03",
    name: "House in Light",
    type: "Interior study",
    description: "An understated interior concept shaped by natural light.",
    tone: "bg-[#d5c7b7]",
  },
];

export default function FormaAtelierPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#eeeae1] text-[#272923]">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 sm:px-8">
        <Link href="/concept-projects" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center border border-[#55584f] text-[10px] font-semibold tracking-tight">FA</span>
          <span className="text-xs font-semibold tracking-[0.28em]">FORMA ATELIER</span>
        </Link>
        <nav className="hidden items-center gap-8 text-[10px] uppercase tracking-[0.18em] text-[#73746a] sm:flex">
          <a href="#approach" className="transition hover:text-[#272923]">Approach</a>
          <a href="#studies" className="transition hover:text-[#272923]">Studies</a>
          <a href="#studio" className="transition hover:text-[#272923]">Studio</a>
        </nav>
        <Link href="/concept-projects" className="border border-[#b9b6ab] px-4 py-2 text-[10px] uppercase tracking-[0.14em] transition hover:border-[#272923]">All concepts ↗</Link>
      </header>

      <section className="mx-auto grid max-w-7xl items-center gap-9 px-5 pb-20 pt-12 sm:px-8 lg:grid-cols-[0.84fr_1.16fr] lg:pb-28 lg:pt-16">
        <div className="relative z-10">
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8a725c]">Architecture · Spatial design · Concept studio</p>
          <h1 className="mt-8 max-w-2xl text-5xl font-medium leading-[0.98] tracking-[-0.065em] sm:text-7xl xl:text-[5.7rem]">
            Space to
            <span className="block font-serif italic text-[#8a725c]">feel more.</span>
          </h1>
          <p className="mt-7 max-w-lg text-base leading-8 text-[#696b61] sm:text-lg">
            Forma Atelier is a fictional architecture and interiors studio
            exploring a quieter way to present spaces, materials and ideas.
            The digital experience is as considered as the work it describes.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#studies" className="bg-[#292d27] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#f2eee5] transition hover:bg-[#59604f]">View selected studies ↗</a>
            <Link href="/concept-projects" className="border border-[#b9b6ab] px-6 py-3 text-xs uppercase tracking-[0.14em] text-[#55584f] transition hover:border-[#272923]">Back to showcase</Link>
          </div>
          <p className="mt-12 border-t border-[#c9c4b8] pt-5 text-[9px] uppercase tracking-[0.2em] text-[#88877c]">Independent portfolio concept / 2026</p>
        </div>

        <div className="relative mx-auto w-full max-w-[720px]">
          <div className="absolute inset-8 bg-[#b9ae9a]/40 blur-3xl" />
          <div className="relative overflow-hidden rounded-sm bg-[#d8d2c6] p-4 sm:p-7">
            <div className="flex items-center justify-between border-b border-[#aaa496] pb-3 text-[8px] uppercase tracking-[0.2em] text-[#66665c]">
              <span>Spatial composition / 001</span><span>Concept render</span>
            </div>
            <svg viewBox="0 0 760 560" role="img" aria-label="Abstract isometric architectural composition with courtyard blocks" className="mt-4 w-full">
              <defs>
                <linearGradient id="formaWallA" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#f4f0e6" /><stop offset="100%" stopColor="#b6b0a1" />
                </linearGradient>
                <linearGradient id="formaWallB" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#a9a99b" /><stop offset="100%" stopColor="#77796d" />
                </linearGradient>
                <linearGradient id="formaFloor" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#d6cbb9" /><stop offset="100%" stopColor="#b7ab98" />
                </linearGradient>
              </defs>
              <path d="M55 390L367 213L697 390L384 550Z" fill="url(#formaFloor)" />
              <path d="M90 371L365 215L646 365L374 520Z" fill="#e6e0d3" stroke="#b7af9f" strokeWidth="2" />
              <path d="M150 354L300 268L300 115L150 200Z" fill="#8e9285" />
              <path d="M300 268L410 329L410 176L300 115Z" fill="url(#formaWallB)" />
              <path d="M150 200L300 115L410 176L260 262Z" fill="#d9d5c9" />
              <path d="M410 329L560 244L560 93L410 176Z" fill="url(#formaWallA)" />
              <path d="M560 244L646 292L646 139L560 93Z" fill="#929588" />
              <path d="M410 176L560 93L646 139L496 224Z" fill="#f1ede2" />
              <path d="M260 262L410 176L496 224L346 310Z" fill="#b3b5a8" />
              <path d="M260 262L346 310L346 421L260 372Z" fill="#777b70" />
              <path d="M346 310L496 224L496 335L346 421Z" fill="#d8d2c5" />
              <path d="M496 224L582 272L582 383L496 335Z" fill="#8f9486" />
              <path d="M346 310L496 224L582 272L432 358Z" fill="#eee9dd" />
              <path d="M346 421L496 335L582 383L432 469Z" fill="#b9b3a5" />
              <path d="M150 354L260 292L260 372L150 434Z" fill="#686e64" />
              <path d="M150 200L260 262L260 292L150 230Z" fill="#e9e4d7" />
              <path d="M260 292L346 342L346 421L260 372Z" fill="#b0ad9f" opacity=".75" />
              <path d="M435 359L495 324L495 406L435 441Z" fill="#6f766a" />
              <path d="M150 445L260 507L375 442L265 380Z" fill="#c6bba8" opacity=".8" />
              <path d="M88 398L148 432M585 411L658 371" stroke="#8a806f" strokeWidth="2" />
              <path d="M178 218L178 335M203 203L203 321M228 187L228 307" stroke="#e3ded1" strokeWidth="3" opacity=".65" />
              <path d="M455 195L455 298M480 180L480 283M520 153L520 263" stroke="#9b9b8e" strokeWidth="2" opacity=".65" />
              <path d="M90 371L365 215L646 365M150 354L374 480L582 383" fill="none" stroke="#f8f5ec" strokeOpacity=".6" strokeWidth="2" />
            </svg>
            <div className="flex items-center justify-between border-t border-[#aaa496] pt-3 text-[8px] uppercase tracking-[0.18em] text-[#77776c]">
              <span>Light / texture / proportion</span><span>Forma study 01</span>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-3 hidden bg-[#eeeae1] px-4 py-3 text-[9px] uppercase tracking-[0.16em] text-[#77776c] shadow-lg sm:block">Built around human scale</div>
        </div>
      </section>

      <section id="approach" className="border-y border-[#c9c4b8] bg-[#e6e1d7]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:py-20">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#8a725c]">The approach</p>
            <h2 className="mt-5 max-w-md text-3xl font-medium tracking-[-0.045em] sm:text-4xl">A slower, more thoughtful digital rhythm.</h2>
          </div>
          <div className="grid gap-7 sm:grid-cols-3">
            <div><p className="text-2xl font-serif italic text-[#8a725c]">01</p><h3 className="mt-4 text-sm font-semibold">Observe</h3><p className="mt-2 text-xs leading-6 text-[#747368]">Start with light, context and the way a space is used.</p></div>
            <div><p className="text-2xl font-serif italic text-[#8a725c]">02</p><h3 className="mt-4 text-sm font-semibold">Compose</h3><p className="mt-2 text-xs leading-6 text-[#747368]">Bring form, material and proportion into balance.</p></div>
            <div><p className="text-2xl font-serif italic text-[#8a725c]">03</p><h3 className="mt-4 text-sm font-semibold">Refine</h3><p className="mt-2 text-xs leading-6 text-[#747368]">Remove distractions until the essential idea remains.</p></div>
          </div>
        </div>
      </section>

      <section id="studies" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div><p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#8a725c]">Selected explorations</p><h2 className="mt-4 text-4xl font-medium tracking-[-0.05em] sm:text-5xl">Studies in space.</h2></div>
          <p className="max-w-sm text-xs leading-6 text-[#77776c]">Three fictional visual studies created to demonstrate art direction and responsive presentation.</p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {studies.map((study) => (
            <article key={study.index} className="group">
              <div className={`relative flex aspect-[4/3] items-center justify-center overflow-hidden ${study.tone}`}>
                <div className="absolute inset-5 border border-[#8b8779]/35" />
                <div className="relative h-28 w-40 -skew-y-6 bg-[#8c8f82] shadow-xl transition duration-500 group-hover:-translate-y-2">
                  <div className="absolute -top-10 left-0 h-10 w-full origin-bottom skew-x-[-45deg] bg-[#f0eadc]" />
                  <div className="absolute right-0 top-0 h-full w-10 origin-left skew-y-[-45deg] bg-[#6f756a]" />
                  <div className="absolute left-7 top-5 h-12 w-9 bg-[#d8d1c1]" />
                  <div className="absolute bottom-0 left-0 h-7 w-full bg-[#5f685d]" />
                </div>
                <span className="absolute bottom-4 left-4 text-[8px] uppercase tracking-[0.18em] text-[#5e6057]">{study.index} / Forma study</span>
              </div>
              <div className="mt-5 flex items-start justify-between gap-3"><div><h3 className="text-lg font-medium">{study.name}</h3><p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-[#8a725c]">{study.type}</p></div><span className="text-sm text-[#8a725c]">↗</span></div>
              <p className="mt-3 max-w-sm text-xs leading-6 text-[#77776c]">{study.description}</p>
            </article>
          ))}
        </div>
      </section>

      <footer id="studio" className="border-t border-[#c9c4b8] px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div><p className="text-xs font-semibold tracking-[0.24em]">FORMA ATELIER</p><p className="mt-2 text-[10px] text-[#88877c]">Independent concept demo by Hasan Isufov.</p></div>
          <p className="max-w-xl text-[10px] leading-6 text-[#88877c]">Fictional studio and illustrative design studies. No real clients, commissioned architecture, built projects or professional services are represented.</p>
          <Link href="/concept-projects" className="text-[10px] uppercase tracking-[0.15em] text-[#8a725c] transition hover:text-[#272923]">← All concept projects</Link>
        </div>
      </footer>
    </main>
  );
}

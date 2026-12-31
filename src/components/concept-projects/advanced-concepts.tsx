import Link from "next/link";

const concepts = [
  {
    number: "04",
    name: "Atlas One",
    category: "Global intelligence / 3D interface",
    description:
      "A dimensional global platform concept exploring connected systems, mapping layers and spatial data storytelling.",
    href: "/concept-projects/atlas-one",
    tone: "bg-[#111a38]",
    accent: "text-[#aebdff]",
  },
  {
    number: "05",
    name: "Vanta Motors",
    category: "Premium electric mobility",
    description:
      "A fictional automotive brand with a sculptural vehicle visual and a focused digital product-launch experience.",
    href: "/concept-projects/vanta-motors",
    tone: "bg-[#111815]",
    accent: "text-[#d4e3a5]",
  },
  {
    number: "06",
    name: "Forma Atelier",
    category: "Architecture / spatial design",
    description:
      "An editorial studio concept for presenting fictional architecture studies, materials and spatial compositions.",
    href: "/concept-projects/forma-atelier",
    tone: "bg-[#d8d2c6]",
    accent: "text-[#8a725c]",
  },
];

function AtlasPreview() {
  return (
    <svg viewBox="0 0 400 250" role="img" aria-label="Abstract globe preview" className="h-full w-full">
      <defs>
        <radialGradient id="atlasPreview" cx="35%" cy="30%">
          <stop offset="0%" stopColor="#8096ff" />
          <stop offset="100%" stopColor="#172b68" />
        </radialGradient>
      </defs>
      <ellipse cx="200" cy="127" rx="175" ry="55" fill="none" stroke="#9badff" strokeOpacity=".25" transform="rotate(-22 200 127)" />
      <ellipse cx="200" cy="127" rx="175" ry="55" fill="none" stroke="#9badff" strokeOpacity=".18" transform="rotate(38 200 127)" />
      <circle cx="200" cy="127" r="84" fill="url(#atlasPreview)" stroke="#bbc7ff" strokeOpacity=".55" />
      <g fill="none" stroke="#b9c6ff" strokeOpacity=".25">
        <ellipse cx="200" cy="127" rx="77" ry="28" />
        <ellipse cx="200" cy="127" rx="77" ry="57" />
        <ellipse cx="200" cy="127" rx="29" ry="83" />
      </g>
      <g fill="#dce4ff" opacity=".85">
        <path d="M145 91l21-17 20 5 9 15-15 10-7 17-15-8-14-22z" />
        <path d="M192 140l21-5 15 18-11 30-13 11-9-29z" />
        <path d="M220 87l29-10 24 19-11 16-20-3-14 16-13-20z" />
      </g>
      <circle cx="322" cy="55" r="5" fill="#dce4ff" />
      <circle cx="82" cy="188" r="4" fill="#aebdff" />
    </svg>
  );
}

function VantaPreview() {
  return (
    <svg viewBox="0 0 400 250" role="img" aria-label="Concept electric car preview" className="h-full w-full">
      <defs>
        <linearGradient id="vantaPreview" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f0f3e7" />
          <stop offset="50%" stopColor="#87958a" />
          <stop offset="100%" stopColor="#35453c" />
        </linearGradient>
      </defs>
      <ellipse cx="205" cy="202" rx="160" ry="16" fill="#d4e3a5" opacity=".12" />
      <path d="M42 165c15-18 51-29 94-35l45-40c17-14 39-20 67-20h40c24 0 42 13 58 32l28 29c18 6 25 16 27 29l-5 16H48z" fill="url(#vantaPreview)" stroke="#e5edd9" strokeOpacity=".6" strokeWidth="2" />
      <path d="M151 128l40-32c13-9 26-13 46-13h45c15 0 26 8 38 22l20 23z" fill="#20322a" stroke="#c8d5c6" strokeOpacity=".4" />
      <path d="M204 85l-2 43m78-43 21 43" stroke="#d8e1d4" strokeOpacity=".45" strokeWidth="2" />
      <path d="M75 172h55m173 0h54" stroke="#d4e3a5" strokeWidth="5" strokeLinecap="round" />
      <circle cx="132" cy="174" r="27" fill="#070d0b" stroke="#9ba998" strokeWidth="4" />
      <circle cx="132" cy="174" r="13" fill="#29392f" stroke="#d0d9c7" strokeWidth="2" />
      <circle cx="307" cy="174" r="27" fill="#070d0b" stroke="#9ba998" strokeWidth="4" />
      <circle cx="307" cy="174" r="13" fill="#29392f" stroke="#d0d9c7" strokeWidth="2" />
    </svg>
  );
}

function FormaPreview() {
  return (
    <svg viewBox="0 0 400 250" role="img" aria-label="Isometric architectural composition preview" className="h-full w-full">
      <path d="M28 170l163-92 185 100-171 60z" fill="#b9b09f" />
      <path d="M80 150l100-56v-67L80 84z" fill="#858a7f" />
      <path d="M180 94l85 48V75l-85-48z" fill="#a4a899" />
      <path d="M80 84l100-57 85 48-100 57z" fill="#eee8da" />
      <path d="M180 142l100-57v83l-100 56z" fill="#d8d2c6" />
      <path d="M280 85l75 42v82l-75-41z" fill="#858a7f" />
      <path d="M180 85l100-57 75 42-100 57z" fill="#f3eee2" />
      <path d="M112 132l68-38 100 57-70 39z" fill="#c4c2b5" stroke="#f5f0e4" strokeOpacity=".5" />
      <path d="M180 94v48m100-57v83" stroke="#6e7469" strokeOpacity=".55" strokeWidth="2" />
      <path d="M46 190l144-80 162 88" fill="none" stroke="#f3eee2" strokeOpacity=".6" strokeWidth="2" />
    </svg>
  );
}

export default function AdvancedConcepts() {
  return (
    <section className="mx-auto mt-16 max-w-7xl">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#aebdff]">Further explorations / 04–06</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">More ambitious interfaces.</h2>
        </div>
        <p className="max-w-lg text-sm leading-7 text-white/50">Three additional self-initiated concepts exploring dimensional visuals, product storytelling and editorial presentation.</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {concepts.map((concept) => (
          <Link key={concept.number} href={concept.href} className="group overflow-hidden rounded-[1.6rem] border border-white/10 bg-white/[0.035] transition hover:-translate-y-1 hover:border-white/25">
            <div className={`relative flex aspect-[1.55/1] items-center justify-center overflow-hidden ${concept.tone}`}>
              <div className="absolute inset-0 opacity-40 [background:radial-gradient(circle_at_50%_45%,rgba(255,255,255,.18),transparent_60%)]" />
              <div className="relative h-full w-full p-3 transition duration-500 group-hover:scale-[1.04]">
                {concept.number === "04" ? <AtlasPreview /> : concept.number === "05" ? <VantaPreview /> : <FormaPreview />}
              </div>
              <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-black/20 px-3 py-1.5 text-[9px] font-medium tracking-[0.16em] text-white/70 backdrop-blur">{concept.number} / CONCEPT</span>
            </div>
            <div className="p-6 sm:p-7">
              <p className={`text-[9px] font-semibold uppercase tracking-[0.18em] ${concept.accent}`}>{concept.category}</p>
              <div className="mt-3 flex items-center justify-between gap-3">
                <h3 className="text-2xl font-semibold tracking-tight text-white">{concept.name}</h3>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/60 transition group-hover:border-white/50 group-hover:text-white">↗</span>
              </div>
              <p className="mt-3 min-h-[72px] text-sm leading-6 text-white/50">{concept.description}</p>
              <div className="mt-6 border-t border-white/10 pt-4 text-[9px] font-semibold uppercase tracking-[0.18em] text-white/45">Independent demo · Fictional concept</div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

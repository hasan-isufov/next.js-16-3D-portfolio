import Link from "next/link";
import type { Metadata } from "next";
import AdvancedConcepts from "@/components/concept-projects/advanced-concepts";

export const metadata: Metadata = {
  title: "Web Development Concept Projects | Hasan Isufov",
  description:
    "Explore self-initiated website and interface concepts by Hasan Isufov, including a business website, an e-commerce storefront prototype and a small-business dashboard UI.",
  alternates: {
    canonical: "https://www.hasanisufov.co.uk/concept-projects",
  },
  openGraph: {
    title: "Web Development Concept Projects | Hasan Isufov",
    description:
      "Six clearly labelled concept builds demonstrating responsive web design, dimensional visuals and frontend development.",
    url: "https://www.hasanisufov.co.uk/concept-projects",
    type: "website",
  },
};

const Tag = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium tracking-wide text-white/80">
    {children}
  </span>
);

export default function ConceptProjectsPage() {
  return (
    <main className="min-h-screen bg-[#080b12] px-5 pb-24 pt-28 font-sans text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/"
          className="mb-12 inline-flex text-sm text-white/60 transition hover:text-white"
        >
          ← Back to portfolio
        </Link>

        <section className="max-w-4xl pb-16 pt-6">
          <Tag>SELF-INITIATED PORTFOLIO WORK</Tag>
          <h1 className="mt-7 text-4xl font-semibold tracking-tight sm:text-6xl">
            Concept projects.
            <span className="block text-white/45">Real interface builds.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">
            These independent concept projects demonstrate how I approach
            business websites, e-commerce experiences and data-rich interfaces.
            Each uses a fictional brand and is labelled as a demo — none is
            presented as a client commission.
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            <Tag>Responsive UI</Tag>
            <Tag>Next.js</Tag>
            <Tag>React</Tag>
            <Tag>TypeScript</Tag>
            <Tag>Tailwind CSS</Tag>
          </div>
        </section>

        <section
          id="northline-studio"
          className="scroll-mt-10 overflow-hidden rounded-[2rem] border border-white/10 bg-[#f0eee8] text-[#17202b]"
        >
          <div className="grid gap-10 p-7 sm:p-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:p-14">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#526477]">
                01 / Business website concept
              </p>
              <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
                Northline
                <br />
                Studio<span className="text-[#4167e8]">.</span>
              </h2>
              <p className="mt-6 max-w-md text-base leading-7 text-[#536070]">
                A fictional creative studio with a confident service-led
                homepage, clear positioning and a simple path from first visit
                to project enquiry.
              </p>
              <div className="mt-7 flex flex-wrap gap-2 text-xs text-[#334155]">
                <span className="rounded-full border border-[#cbd2d7] px-3 py-2">Service-led layout</span>
                <span className="rounded-full border border-[#cbd2d7] px-3 py-2">Responsive design</span>
                <span className="rounded-full border border-[#cbd2d7] px-3 py-2">Clear CTA</span>
              </div>
              <p className="mt-8 text-xs font-medium uppercase tracking-[0.16em] text-[#75808b]">
                Independent demo · Fictional brand
              </p>
            </div>

            <div className="rounded-2xl bg-[#dce2e2] p-3 shadow-2xl sm:p-5">
              <div className="overflow-hidden rounded-xl bg-[#f8f8f4] shadow-lg">
                <div className="flex items-center justify-between border-b border-black/10 px-5 py-4">
                  <span className="text-sm font-bold tracking-tight">northline<span className="text-[#4167e8]">.</span></span>
                  <div className="hidden gap-5 text-[10px] text-[#596575] sm:flex">
                    <span>Services</span><span>Approach</span><span>About</span>
                  </div>
                  <span className="rounded-full bg-[#17202b] px-3 py-2 text-[10px] text-white">Start a project ↗</span>
                </div>
                <div className="grid min-h-[300px] grid-cols-2 gap-3 p-5 sm:p-8">
                  <div className="col-span-2">
                    <p className="text-[9px] uppercase tracking-[0.2em] text-[#66717d]">Independent creative studio</p>
                    <p className="mt-3 max-w-sm text-3xl font-semibold leading-[1.05] tracking-tight sm:text-4xl">Make your next move <span className="text-[#4167e8]">matter.</span></p>
                  </div>
                  <div className="flex items-end">
                    <p className="max-w-[190px] text-xs leading-5 text-[#596575]">Strategy, design and digital experiences for ambitious businesses.</p>
                  </div>
                  <div className="relative min-h-32 overflow-hidden rounded-xl bg-[#4167e8]">
                    <div className="absolute -right-8 -top-10 h-40 w-40 rounded-full border-[22px] border-[#a8b8ff]" />
                    <div className="absolute bottom-4 left-4 h-16 w-16 rotate-12 rounded-xl bg-[#e7e6dc]" />
                    <div className="absolute bottom-8 right-8 h-12 w-12 rounded-full bg-[#17202b]" />
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-black/10 px-5 py-3 text-[9px] uppercase tracking-[0.13em] text-[#66717d]">
                  <span>Design with direction</span><span>Scroll to explore ↓</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="morrow-market"
          className="mt-8 scroll-mt-10 overflow-hidden rounded-[2rem] border border-white/10 bg-[#e9e5dc] text-[#272a27]"
        >
          <div className="grid gap-10 p-7 sm:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:p-14">
            <div className="order-2 rounded-2xl bg-[#d4d0c6] p-3 shadow-2xl sm:p-5 lg:order-1">
              <div className="overflow-hidden rounded-xl bg-[#fbfaf7] shadow-lg">
                <div className="flex items-center justify-between border-b border-black/10 px-5 py-4">
                  <span className="text-sm font-semibold tracking-[0.13em]">MORROW MARKET</span>
                  <div className="flex gap-4 text-[10px] text-[#6f706a]"><span>Shop</span><span>Objects</span><span>Our story</span></div>
                  <span className="text-[10px]">Bag (0)</span>
                </div>
                <div className="px-5 pb-5 pt-7 sm:px-8">
                  <p className="text-center text-[9px] uppercase tracking-[0.22em] text-[#88887f]">Objects for slower living</p>
                  <p className="mt-3 text-center text-3xl font-medium tracking-tight sm:text-4xl">The everyday, considered.</p>
                  <div className="mt-7 grid grid-cols-3 gap-3">
                    <div><div className="flex aspect-[4/5] items-center justify-center rounded-lg bg-[#d6c9af]"><div className="h-20 w-14 rounded-t-[2rem] rounded-b-md bg-[#9b7c57] shadow-lg" /></div><p className="mt-2 text-[10px]">Forma vase</p><p className="text-[10px] text-[#777]">£38</p></div>
                    <div><div className="flex aspect-[4/5] items-center justify-center rounded-lg bg-[#bfc7b7]"><div className="h-14 w-16 rounded-b-2xl rounded-t-lg bg-[#52684e] shadow-lg" /></div><p className="mt-2 text-[10px]">Sunday planter</p><p className="text-[10px] text-[#777]">£26</p></div>
                    <div><div className="flex aspect-[4/5] items-center justify-center rounded-lg bg-[#d9c2b5]"><div className="h-20 w-12 rounded-lg bg-[#e9dfd4] shadow-lg" /></div><p className="mt-2 text-[10px]">Soft light</p><p className="text-[10px] text-[#777]">£52</p></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#797768]">
                02 / E-commerce interface concept
              </p>
              <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
                Morrow
                <br />
                Market<span className="text-[#9b7c57]">.</span>
              </h2>
              <p className="mt-6 max-w-md text-base leading-7 text-[#64645d]">
                A fictional homeware storefront concept exploring product
                discovery, clear product cards, category navigation and a
                calm, editorial shopping experience.
              </p>
              <div className="mt-7 flex flex-wrap gap-2 text-xs text-[#4f514b]">
                <span className="rounded-full border border-[#c8c4b9] px-3 py-2">Storefront UI</span>
                <span className="rounded-full border border-[#c8c4b9] px-3 py-2">Product grid</span>
                <span className="rounded-full border border-[#c8c4b9] px-3 py-2">Mobile-first</span>
              </div>
              <p className="mt-8 text-xs font-medium uppercase tracking-[0.16em] text-[#89867c]">
                Independent demo · No real checkout or products
              </p>
            </div>
          </div>
        </section>

        <section
          id="ledgerline"
          className="mt-8 scroll-mt-10 overflow-hidden rounded-[2rem] border border-white/10 bg-[#e6ebf1] text-[#172230]"
        >
          <div className="grid gap-10 p-7 sm:p-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:p-14">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#627286]">
                03 / Dashboard interface concept
              </p>
              <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
                Ledgerline<span className="text-[#347c70]">.</span>
              </h2>
              <p className="mt-6 max-w-md text-base leading-7 text-[#586675]">
                A fictional small-business finance dashboard concept focused
                on making key figures, recent activity and cash-flow summaries
                easier to scan.
              </p>
              <div className="mt-7 flex flex-wrap gap-2 text-xs text-[#344254]">
                <span className="rounded-full border border-[#c6d0dc] px-3 py-2">Dashboard UI</span>
                <span className="rounded-full border border-[#c6d0dc] px-3 py-2">Data visualisation</span>
                <span className="rounded-full border border-[#c6d0dc] px-3 py-2">Responsive layout</span>
              </div>
              <p className="mt-8 text-xs font-medium uppercase tracking-[0.16em] text-[#6e7b8a]">
                Independent demo · Fictional sample data only
              </p>
            </div>

            <div className="rounded-2xl bg-[#d2dbe5] p-3 shadow-2xl sm:p-5">
              <div className="overflow-hidden rounded-xl bg-[#f8fafc] shadow-lg">
                <div className="flex">
                  <aside className="hidden w-36 shrink-0 flex-col gap-4 bg-[#182738] p-4 text-[9px] text-white/70 sm:flex">
                    <span className="mb-3 text-xs font-semibold text-white">ledgerline</span>
                    <span className="rounded-md bg-white/10 px-2 py-2 text-white">Overview</span>
                    <span>Transactions</span><span>Reports</span><span>Settings</span>
                  </aside>
                  <div className="min-w-0 flex-1 p-4 sm:p-6">
                    <div className="flex items-center justify-between"><div><p className="text-[9px] text-[#748294]">MONDAY, 12 MAY</p><p className="mt-1 text-lg font-semibold">Good morning</p></div><span className="rounded-full bg-[#e7eef2] px-3 py-2 text-[9px] text-[#516271]">Demo workspace</span></div>
                    <div className="mt-5 grid grid-cols-3 gap-2">
                      <div className="rounded-lg border border-[#e3e9ef] bg-white p-3"><p className="text-[8px] text-[#778596]">Revenue</p><p className="mt-2 text-sm font-semibold">£24.8k</p><p className="mt-1 text-[8px] text-[#347c70]">+8.2%</p></div>
                      <div className="rounded-lg border border-[#e3e9ef] bg-white p-3"><p className="text-[8px] text-[#778596]">Expenses</p><p className="mt-2 text-sm font-semibold">£8.4k</p><p className="mt-1 text-[8px] text-[#778596]">This month</p></div>
                      <div className="rounded-lg border border-[#e3e9ef] bg-white p-3"><p className="text-[8px] text-[#778596]">Net</p><p className="mt-2 text-sm font-semibold">£16.4k</p><p className="mt-1 text-[8px] text-[#347c70]">Sample</p></div>
                    </div>
                    <div className="mt-4 rounded-lg border border-[#e3e9ef] bg-white p-4">
                      <div className="flex items-center justify-between"><p className="text-[10px] font-semibold">Cash flow</p><p className="text-[8px] text-[#778596]">Sample overview</p></div>
                      <div className="mt-5 flex h-24 items-end gap-2">
                        {[38, 55, 43, 72, 61, 88, 67, 96, 73, 83, 62, 91].map((height, index) => <span key={index} className="flex-1 rounded-t-sm bg-[#6da99e]" style={{ height: `${height}%` }} />)}
                      </div>
                    </div>
                    <p className="mt-3 text-center text-[8px] text-[#778596]">All figures are fictional sample data</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <AdvancedConcepts />

        <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-7 sm:flex-row sm:items-center sm:p-9">
          <div>
            <p className="text-xl font-semibold">Have a real project in mind?</p>
            <p className="mt-2 text-sm text-white/55">These concepts show an approach. Your website would be planned around your actual goals.</p>
          </div>
          <Link
            href="/"
            className="inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#101722] transition hover:bg-white/85"
          >
            Back to Hasan's portfolio
          </Link>
        </div>
      </div>
    </main>
  );
}

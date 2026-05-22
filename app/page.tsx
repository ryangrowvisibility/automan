"use client";

import { useState } from "react";

const PHONE = "(916) 421-1617";
const PHONE_HREF = "tel:+19164211617";
const ADDRESS = "5661 Franklin Blvd, Sacramento, CA 95824";
const MAP_SRC =
  "https://maps.google.com/maps?q=5661+Franklin+Blvd,+Sacramento,+CA+95824&output=embed";
const FOUNDED = 1998;
const NOW = 2026;

const NAV = [
  { label: "Repair", href: "#repair" },
  { label: "U-Haul", href: "#uhaul" },
  { label: "David", href: "#owner" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit", href: "#visit" },
];

const SERVICES = [
  {
    title: "Engine Diagnostics",
    body:
      "The diagnosis David is known for. When another shop says it's a major job, Automan finds what's actually wrong — and customers walk out paying a fraction of what they were quoted.",
  },
  {
    title: "Brake Service",
    body:
      "Pads, rotors, lines and the warning signs you've been hearing. Inspected honestly, with a straight answer on what needs doing now and what can wait.",
  },
  {
    title: "Transmission Service",
    body:
      "Fluid service, diagnosis and repair for automatic and manual transmissions — done correctly so a small problem doesn't become a rebuild.",
  },
  {
    title: "Oil Changes & Tune-Ups",
    body:
      "Routine maintenance that keeps your car healthy and your costs down. Quick, fairly priced, and a chance for David to catch issues early.",
  },
  {
    title: "Electrical Diagnostics",
    body:
      "Starting problems, dead batteries, warning lights, gremlins in the wiring. We trace the real fault instead of throwing parts at it.",
  },
  {
    title: "General Auto Repair",
    body:
      "All makes and models, foreign and domestic. Twenty-seven years of fixing South Sacramento's cars the right way, the first time.",
  },
];

const PROCESS = [
  {
    n: "1",
    title: "Bring it in",
    body: `Call ${PHONE} or drop by the Franklin Blvd shop. Renting a U-Haul? Same counter, same friendly crew.`,
  },
  {
    n: "2",
    title: "David diagnoses it",
    body:
      "The owner himself finds the real problem and tells you straight — including when a repair another shop pushed isn't actually necessary.",
  },
  {
    n: "3",
    title: "Honest quote",
    body:
      "A fair price, explained up front. Customers routinely say Automan saved them thousands over the years by not selling work they didn't need.",
  },
  {
    n: "4",
    title: "Fixed right",
    body:
      "Repaired correctly and on time — the reason drivers have brought every car they own to David for decades.",
  },
];

const REVIEWS = [
  {
    quote:
      "Brought my car in for what another shop said would be a $2,000 repair. David diagnosed the actual problem, fixed it for a fraction of that, and was upfront the whole time.",
    who: "Diagnostic & repair",
  },
  {
    quote:
      "David and the Automan team are honest and hard-working. Ethical pricing. They've saved me thousands of dollars over the years by telling me what didn't actually need to be done.",
    who: "Multi-year repeat customer",
  },
  {
    quote:
      "I was here for a U-Haul rental and ended up bringing my car back for an oil change the next week. One stop for both — and the service was great.",
    who: "U-Haul + service combo",
  },
  {
    quote:
      "Twenty-seven years in the same spot for a reason. Honest, reliable, and they treat you like a neighbor, not a number. I won't go anywhere else.",
    who: "Long-time customer",
  },
];

const FAQ = [
  {
    q: "How long has Automan been around?",
    a: `Since 1998 — ${NOW - FOUNDED} years on Franklin Boulevard under the same owner, David D. Chau. That continuity is a big part of why customers trust the shop.`,
  },
  {
    q: "Do you really rent U-Haul trucks here too?",
    a: "We do. Automan is an authorized U-Haul dealer, so you can rent trucks and trailers and pick up moving supplies at the same Franklin Blvd location where we service cars. Two businesses, one stop.",
  },
  {
    q: "Will you tell me if a repair isn't necessary?",
    a: "Always — it's the thing customers mention most. David has a long record of telling drivers when work another shop insisted on isn't actually needed, saving them thousands over the years.",
  },
  {
    q: "What areas do you serve?",
    a: "We're on Franklin Blvd in South Sacramento and serve the surrounding neighborhoods — Oak Park, Curtis Park, Land Park, Meadowview, the Pocket and greater Sacramento.",
  },
  {
    q: "What are your hours?",
    a: "Monday through Friday, 8:30 AM to 5:00 PM. We're closed Saturday and Sunday. Call ahead and we'll make sure we can get to your vehicle.",
  },
  {
    q: "Do you work on all makes and models?",
    a: `Yes — foreign and domestic, all makes and models. From diagnostics and brakes to transmissions and electrical, call ${PHONE} and tell us what's going on.`,
  },
];

function Arrow() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function Star() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l2.9 6.3 6.9.7-5.1 4.7 1.4 6.8L12 17.8 5.9 21.2l1.4-6.8L2.2 9.7l6.9-.7z" />
    </svg>
  );
}
function Wrench() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M14.7 6.3a4 4 0 00-5.2 5.2L4 17l3 3 5.5-5.5a4 4 0 005.2-5.2l-2.5 2.5-2.3-.6-.6-2.3 2.4-2.6z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function Truck() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M2 6h11v9H2zM13 9h4l3 3v3h-7zM7.5 18a1.7 1.7 0 100-3.4 1.7 1.7 0 000 3.4zM17.5 18a1.7 1.7 0 100-3.4 1.7 1.7 0 000 3.4z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Page() {
  const [open, setOpen] = useState<number | null>(0);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: "Automan",
    description:
      "Full-service auto repair shop and authorized U-Haul dealer on Franklin Boulevard in South Sacramento, owned by David D. Chau since 1998.",
    telephone: PHONE,
    foundingDate: "1998",
    address: {
      "@type": "PostalAddress",
      streetAddress: "5661 Franklin Blvd",
      addressLocality: "Sacramento",
      addressRegion: "CA",
      postalCode: "95824",
      addressCountry: "US",
    },
    areaServed: ["Sacramento", "Oak Park", "Curtis Park", "Land Park", "Meadowview", "Pocket"],
    openingHours: ["Mo-Fr 08:30-17:00"],
    aggregateRating: { "@type": "AggregateRating", ratingValue: "4.5", reviewCount: "31" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Header / masthead */}
      <header className="sticky top-0 z-40 border-b-2 border-border-ink bg-[color:var(--background)]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
          <a href="#top" className="flex items-baseline gap-2.5">
            <span className="text-2xl font-extrabold tracking-tight text-ink">
              Automan
            </span>
            <span className="hidden text-[0.62rem] font-bold uppercase tracking-[0.18em] text-accent sm:inline">
              Est. 1998 · Franklin Blvd
            </span>
          </a>
          <nav className="hidden items-center gap-6 lg:flex">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-sm font-bold text-ink-soft transition-colors hover:text-accent"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-extrabold text-on-accent transition-transform active:scale-[0.97]"
          >
            {PHONE}
          </a>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="border-b-2 border-border-ink">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.45fr_1fr] md:py-24">
            <div>
              <p className="rise inline-flex items-center gap-2 rounded-full border-2 border-border-ink px-3.5 py-1.5 text-[0.66rem] font-extrabold uppercase tracking-[0.16em] text-ink">
                <span className="h-2 w-2 rounded-full bg-accent" /> South Sacramento · {NOW - FOUNDED} years, one owner
              </p>
              <h1 className="rise d1 mt-6 text-[2.9rem] font-extrabold leading-[0.94] tracking-[-0.02em] text-ink sm:text-6xl md:text-[5rem]">
                27 years of telling you the{" "}
                <span className="text-accent">truth</span>.
              </h1>
              <p className="rise d2 mt-7 max-w-xl text-lg leading-relaxed text-ink-soft">
                Automan is David Chau&apos;s shop on Franklin Boulevard — full-service auto
                repair and an authorized U-Haul dealer under one roof since 1998. The
                reviews all say the same thing: David finds the real problem, charges a
                fair price, and tells you when a repair isn&apos;t needed at all.
              </p>
              <div className="rise d3 mt-9 flex flex-wrap items-center gap-3">
                <a
                  href={PHONE_HREF}
                  className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-4 font-extrabold text-on-accent transition-transform active:scale-[0.97]"
                >
                  Call {PHONE}
                  <span className="transition-transform group-hover:translate-x-1">
                    <Arrow />
                  </span>
                </a>
                <a
                  href="#repair"
                  className="inline-flex items-center rounded-full border-2 border-border-ink px-7 py-4 font-extrabold text-ink transition-colors hover:bg-ink hover:text-background"
                >
                  What we do
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-center gap-3">
              <div className="rounded-2xl border-2 border-border-ink bg-surface p-6">
                <div className="flex items-center gap-1 text-accent">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} />
                  ))}
                </div>
                <p className="mt-3 text-5xl font-extrabold text-ink">4.5</p>
                <p className="text-sm font-semibold text-ink-soft">across 31 reviews · honest-pricing reputation</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border-2 border-border-ink bg-surface p-5">
                  <p className="text-3xl font-extrabold text-ink">1998</p>
                  <p className="mt-1 text-xs font-semibold text-faint">same owner since</p>
                </div>
                <div className="rounded-2xl border-2 border-accent bg-accent/10 p-5">
                  <p className="text-xl font-extrabold leading-tight text-accent">U-Haul</p>
                  <p className="mt-1 text-xs font-semibold text-ink-soft">authorized dealer</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust strip */}
        <section className="border-b-2 border-border-ink bg-ink">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-7 gap-y-2 px-5 py-4 text-center">
            {["Foreign & Domestic", "All Makes & Models", "Owner-Operated", "U-Haul Dealer", "Saved Customers $1000s"].map(
              (k, i) => (
                <span key={k} className="flex items-center gap-7">
                  {i > 0 && <span className="text-accent">●</span>}
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-background">{k}</span>
                </span>
              )
            )}
          </div>
        </section>

        {/* Two product lines */}
        <section className="border-b-2 border-border-ink">
          <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <div className="mb-12 max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-accent">
                Two businesses, one stop
              </p>
              <h2 className="mt-3 text-4xl font-extrabold leading-tight text-ink md:text-5xl">
                Fix your car. Move your stuff. Same corner of Franklin Blvd.
              </h2>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <article id="repair" className="rounded-2xl border-2 border-border-ink bg-surface p-8">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-ink text-background">
                  <Wrench />
                </span>
                <h3 className="mt-5 text-2xl font-extrabold text-ink">Auto Repair</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">
                  Full-service repair for every make and model — diagnostics, brakes,
                  transmissions, oil changes, tune-ups and electrical. Owner David Chau is
                  the one under the hood, and he&apos;s built a 27-year reputation on honest
                  diagnoses and fair prices.
                </p>
                <a href="#owner" className="mt-5 inline-flex items-center gap-2 font-extrabold text-accent">
                  Meet David <Arrow />
                </a>
              </article>
              <article id="uhaul" className="rounded-2xl border-2 border-accent bg-accent/[0.06] p-8">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-accent text-on-accent">
                  <Truck />
                </span>
                <h3 className="mt-5 text-2xl font-extrabold text-ink">U-Haul Rentals</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">
                  An authorized U-Haul dealer right at the shop. Rent trucks and trailers,
                  grab boxes and moving supplies, and handle your move without a second
                  trip across town. Drop the car for service and pick up a truck at the
                  same counter.
                </p>
                <a href={PHONE_HREF} className="mt-5 inline-flex items-center gap-2 font-extrabold text-accent">
                  Call to reserve <Arrow />
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="border-b-2 border-border-ink bg-surface">
          <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-4xl font-extrabold leading-none text-ink md:text-5xl">
                What we fix.
              </h2>
              <p className="max-w-sm text-ink-soft">
                Whatever brought you in, it gets the same honest diagnosis David has been
                giving Franklin Blvd since 1998.
              </p>
            </div>
            <div className="grid gap-px overflow-hidden rounded-2xl border-2 border-border-ink bg-border-ink sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((s, i) => (
                <article key={s.title} className="group bg-surface p-7 transition-colors hover:bg-surface-2">
                  <span className="text-sm font-extrabold text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-xl font-extrabold text-ink">{s.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">{s.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Owner story */}
        <section id="owner" className="border-b-2 border-border-ink">
          <div className="mx-auto grid max-w-5xl gap-10 px-5 py-20 md:grid-cols-[1fr_1.5fr] md:py-28">
            <div>
              <div className="flex h-40 w-40 items-center justify-center rounded-2xl border-2 border-border-ink bg-accent">
                <span className="text-7xl font-extrabold text-on-accent">D</span>
              </div>
              <p className="mt-5 text-xs font-extrabold uppercase tracking-[0.16em] text-faint">
                David D. Chau · Owner since 1998
              </p>
            </div>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-accent">The whole pitch</p>
              <h2 className="mt-3 text-4xl font-extrabold leading-tight text-ink md:text-5xl">
                The same name on the door for 27 years.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-ink-soft">
                Most shops change hands, change crews, change the story they tell you.
                Automan hasn&apos;t. David Chau opened on Franklin Boulevard in 1998 and
                he&apos;s still the one diagnosing your car — which is exactly why customers
                keep coming back for decades.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                The reviews tell it best. One driver came in with a $2,000 quote from
                another shop; David found the real problem and fixed it for a fraction of
                that. Others say plainly that Automan has saved them thousands over the
                years — by telling them what <em>didn&apos;t</em> need doing. That kind of
                honesty is rare, and it&apos;s the entire reputation.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                No pressure, no padded tickets, no work you didn&apos;t agree to. Just a
                neighborhood mechanic who&apos;s earned the trust of South Sacramento one
                fair repair at a time — and who&apos;ll rent you a U-Haul on the way out.
              </p>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="border-b-2 border-border-ink bg-surface">
          <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <h2 className="mb-12 text-4xl font-extrabold text-ink md:text-5xl">How a visit goes.</h2>
            <div className="grid gap-5 md:grid-cols-4">
              {PROCESS.map((p) => (
                <div key={p.n} className="rounded-2xl border-2 border-border-ink bg-background p-6">
                  <span className="text-5xl font-extrabold text-surface-2">{p.n}</span>
                  <h3 className="mt-2 text-xl font-extrabold text-ink">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section id="reviews" className="border-b-2 border-border-ink">
          <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-4xl font-extrabold text-ink md:text-5xl">What customers say.</h2>
              <div className="flex items-center gap-2">
                <span className="flex text-accent">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} />
                  ))}
                </span>
                <span className="text-sm font-bold text-ink-soft">4.5 · 31 reviews</span>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {REVIEWS.map((r, i) => (
                <figure key={i} className="flex flex-col rounded-2xl border-2 border-border-ink bg-surface p-7">
                  <div className="flex gap-1 text-accent">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} />
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-ink">
                    &ldquo;{r.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-5 text-xs font-extrabold uppercase tracking-[0.14em] text-faint">
                    {r.who} · Verified review
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-b-2 border-border-ink bg-surface">
          <div className="mx-auto max-w-3xl px-5 py-20 md:py-28">
            <h2 className="mb-12 text-center text-4xl font-extrabold text-ink md:text-5xl">
              Good to know.
            </h2>
            <div className="overflow-hidden rounded-2xl border-2 border-border-ink bg-background">
              {FAQ.map((item, i) => {
                const isOpen = open === i;
                return (
                  <div key={i} className={i > 0 ? "border-t-2 border-border-ink" : ""}>
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-surface"
                    >
                      <span className="text-lg font-extrabold text-ink">{item.q}</span>
                      <span
                        className={`shrink-0 text-accent transition-transform duration-300 ${
                          isOpen ? "rotate-45" : ""
                        }`}
                        aria-hidden="true"
                      >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                          <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                        </svg>
                      </span>
                    </button>
                    <div
                      className="grid transition-all duration-300 ease-out"
                      style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                    >
                      <div className="overflow-hidden">
                        <p className="px-6 pb-6 leading-relaxed text-ink-soft">{item.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Visit */}
        <section id="visit" className="border-b-2 border-border-ink">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2 md:py-28">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-accent">Visit Automan</p>
              <h2 className="mt-3 text-4xl font-extrabold leading-tight text-ink md:text-5xl">
                On Franklin Blvd since 1998.
              </h2>
              <a
                href={PHONE_HREF}
                className="group mt-8 flex items-center justify-between rounded-2xl border-2 border-accent bg-accent/10 px-6 py-6 transition-colors hover:bg-accent/20"
              >
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-accent">Call the shop</p>
                  <p className="mt-1 text-3xl font-extrabold text-ink">{PHONE}</p>
                </div>
                <span className="text-accent transition-transform group-hover:translate-x-1">
                  <Arrow />
                </span>
              </a>
              <div className="mt-8 space-y-5 text-sm">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-faint">Address</p>
                  <p className="mt-1 font-semibold text-ink">{ADDRESS}</p>
                </div>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-faint">Hours</p>
                  <table className="mt-2 w-full max-w-xs text-sm">
                    <tbody className="text-ink">
                      <tr>
                        <td className="py-0.5 font-semibold">Mon – Fri</td>
                        <td className="py-0.5 text-right">8:30a – 5:00p</td>
                      </tr>
                      <tr>
                        <td className="py-0.5 font-semibold">Sat – Sun</td>
                        <td className="py-0.5 text-right text-faint">Closed</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-faint">Serving</p>
                  <p className="mt-1 font-semibold text-ink">
                    Franklin Blvd · Oak Park · Curtis Park · Land Park · Meadowview · Pocket · Sacramento
                  </p>
                </div>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border-2 border-border-ink">
              <iframe
                title="Map to Automan, Franklin Blvd Sacramento"
                src={MAP_SRC}
                className="h-full min-h-[20rem] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-2xl font-extrabold text-ink">Automan</p>
            <p className="mt-1 text-sm font-semibold text-ink-soft">
              {ADDRESS} · {PHONE}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://www.yelp.com/biz/automan-sacramento-2"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-bold text-ink-soft transition-colors hover:text-accent"
            >
              Yelp
            </a>
            <a
              href="https://nextdoor.com/pages/automan-sacramento-ca-1/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-bold text-ink-soft transition-colors hover:text-accent"
            >
              Nextdoor
            </a>
            <a
              href={PHONE_HREF}
              className="rounded-full bg-accent px-4 py-2 text-sm font-extrabold text-on-accent"
            >
              Call the shop
            </a>
          </div>
        </div>
        <div className="border-t-2 border-border-ink">
          <div className="mx-auto max-w-6xl px-5 py-5">
            <p className="text-xs font-semibold text-faint">
              © {NOW} Automan · Franklin Blvd, Sacramento CA · Auto Repair &amp; Authorized U-Haul Dealer · Family-run since 1998
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

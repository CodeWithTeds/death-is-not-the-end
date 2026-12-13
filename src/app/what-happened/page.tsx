import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "What Happened? — The Flood Control Scandal — Death Is Not the End",
  description:
    "Hearings exposed ghost flood-control projects, alleged kickbacks, and billions in public funds. Dozens have been charged. As of December 3, 2026, no one has been convicted.",
};

const poster =
  "/issues/flood-control-scandal/33-flood-control-scandal-case-tracker-zero-convictions.png";

const stats = [
  { label: "Cases filed", value: "79" },
  { label: "People accused", value: "67" },
  { label: "Projects in the cases", value: "₱10.78B" },
  { label: "Recovered", value: "₱866.381M" },
  { label: "Convictions", value: "0" },
];

const sources = [
  {
    title: "PBBM cracks down on flood control corruption: ‘Mahiya kayo sa inyong kapwa Pilipino’",
    publisher: "Presidential Communications Office",
    date: "28 July 2025",
    href: "https://pco.gov.ph/news_releases/pbbm-cracks-down-on-flood-control-corruption-mahiya-kayo-sa-inyong-kapwa-pilipino",
  },
  {
    title: "Timeline of flood control scandal, according to Marcos",
    publisher: "ABS-CBN News",
    date: "14 November 2025",
    href: "https://www.abs-cbn.com/news/nation/2025/11/14/-nov-14-timeline-of-flood-control-scandal-according-to-marcos-0938",
  },
  {
    title: "Remulla reports 79 flood control cases filed before Sandiganbayan",
    publisher: "Daily Tribune",
    date: "6 November 2026",
    href: "https://tribune.net.ph/2026/11/06/remulla-reports-79-flood-control-cases-filed-before-sandiganbayan",
  },
  {
    title: "Still no convictions 500 days after Marcos’ SoNA exposé",
    publisher: "Daily Tribune",
    date: "9 December 2026",
    href: "http://tribune.net.ph/2026/12/09/still-no-convictions-500-days-after-marcos-sona-expos%C3%A9",
  },
  {
    title: "DOJ: P866 million recovered from flood control scam so far",
    publisher: "ABS-CBN News",
    date: "12 November 2026",
    href: "https://www.abs-cbn.com/news/nation/2026/11/12/doj-p866-million-recovered-from-flood-control-scam-so-far-1758",
  },
  {
    title: "Martin Romualdez pleads not guilty to plunder; case moves to trial",
    publisher: "Rappler",
    date: "16 September 2026",
    href: "https://www.rappler.com/philippines/martin-romualdez-not-guilty-plea-plunder-case-arraignment",
  },
  {
    title: "Sandiganbayan upholds Revilla bail",
    publisher: "ABS-CBN News",
    date: "27 November 2026",
    href: "https://www.abs-cbn.com/news/nation/2026/11/27/sandiganbayan-upholds-revilla-bail-1615",
  },
  {
    title: "Arrest warrant, HDO out vs Gardiola, 17 others over flood control projects",
    publisher: "Philippine News Agency",
    date: "11 December 2026",
    href: "https://www.pna.gov.ph/article/arrest-warrant-hdo-out-vs-gardiola-17-others-over-flood-control-projects",
  },
  {
    title: "Sarah Discaya, Rimando nabbed over P96.5M ghost flood control project",
    publisher: "GMA News Online",
    date: "18 December 2025",
    href: "https://www.gmanetwork.com/news/topstories/nation/970096/flood-control-project-discaya-nbi/story",
  },
];

export default function WhatHappenedPage() {
  return (
    <main className="relative flex flex-1 flex-col">
      <article className="mx-auto w-full max-w-[1320px] px-6 md:px-10">
        <header className="border-b border-white/[0.08] pb-16 pt-20 md:pb-24 md:pt-28">
          <p className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-foreground/45">
            <span aria-hidden className="h-px w-7 bg-foreground/30" />
            What happened?
          </p>

          <h1 className="mt-7 max-w-5xl text-balance text-[clamp(2.9rem,7vw,92px)] font-bold leading-[0.94] tracking-[-0.045em] text-foreground">
            The flood-control scandal
          </h1>

          <div className="mt-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end md:gap-16">
            <p className="max-w-2xl text-lg leading-relaxed text-foreground/65 md:text-xl">
              In 2025, hearings and inspections exposed anomalous flood-control
              projects, alleged kickbacks, and billions of pesos in public
              funds. Cases were filed. Arrests followed. No one has been
              convicted.
            </p>
            <p className="text-[10px] font-medium uppercase leading-relaxed tracking-[0.16em] text-foreground/35 md:text-right">
              Case status as of 13 December 2026
              <br />
              <span className="text-foreground/55">
                No verdicts reported as of 3 December 2026
              </span>
            </p>
          </div>
        </header>

        <figure className="border-b border-white/[0.08] py-10 md:py-14">
          <div className="relative aspect-[16/8] overflow-hidden border border-white/[0.08] bg-white/[0.03]">
            <Image
              src="/issues/flood-control-scandal/02-2025-08-14-pbbm-inspects-unfinished-flyover-ongoing-flood-control-project-in-iloilo-01.jpg"
              alt="President Marcos inspects a concrete flood-control project beside an excavator in Iloilo."
              fill
              sizes="(max-width: 768px) 100vw, 1240px"
              className="object-cover grayscale"
            />
          </div>
          <figcaption className="mt-3 flex flex-col gap-2 text-[10px] leading-relaxed text-foreground/35 sm:flex-row sm:items-start sm:justify-between">
            <span className="max-w-2xl">
              President Marcos inspects an unfinished flood-control project in
              Iloilo, August 2025. The government promised accountability after
              the anomalies were exposed.
            </span>
            <span className="shrink-0 uppercase tracking-[0.14em]">
              PCO / Public domain
            </span>
          </figcaption>
        </figure>

        <section
          aria-labelledby="the-short-version"
          className="grid gap-12 border-b border-white/[0.08] py-16 md:grid-cols-[250px_1fr] md:gap-20 md:py-24"
        >
          <aside className="md:sticky md:top-24 md:self-start">
            <h2
              id="the-short-version"
              className="text-[10px] font-medium uppercase tracking-[0.2em] text-foreground/45"
            >
              The short version
            </h2>

            <dl className="mt-7 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-baseline justify-between gap-4 py-3.5"
                >
                  <dt className="text-[10px] font-medium uppercase tracking-[0.14em] text-foreground/40">
                    {stat.label}
                  </dt>
                  <dd className="text-lg font-semibold tracking-[-0.02em] text-foreground">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-5 text-[10px] leading-relaxed text-foreground/30">
              Figures from the Office of the Ombudsman, 6 November 2026, and
              the Department of Justice, as reported by ABS-CBN News, 12
              November 2026. No verdict had been rendered as of 3 December
              2026.
            </p>
          </aside>

          <div className="max-w-[68ch]">
            <p className="text-lg leading-[1.65] text-foreground/75 md:text-xl md:leading-[1.6]">
              The scandal broke open in July 2025, when President Marcos used
              his State of the Nation Address to demand accountability for
              anomalous flood-control projects. He ordered the public works
              department to publish project details and identify failed and
              ghost projects.
            </p>

            <p className="mt-6 text-base leading-relaxed text-foreground/60 md:text-lg">
              What followed was a rare stretch of consequence: hearings,
              suspensions, freeze orders, arrests, and criminal cases. The
              Ombudsman has filed 79 cases against 67 people over projects
              worth ₱10.78 billion — two plunder counts, 22 malversation
              counts, and 55 graft counts.
            </p>

            <blockquote className="my-10 border-l border-white/20 pl-6 md:my-12">
              <p
                lang="tl"
                className="text-2xl font-medium leading-snug tracking-[-0.02em] text-foreground md:text-3xl"
              >
                “Mahiya naman kayo sa inyong kapwa Pilipino.”
              </p>
              <footer className="mt-3 text-[10px] uppercase leading-relaxed tracking-[0.14em] text-foreground/35">
                “Have some shame for your fellow Filipinos.” President
                Ferdinand Marcos Jr., State of the Nation Address, 28 July 2025
              </footer>
            </blockquote>

            <p className="text-base leading-relaxed text-foreground/60 md:text-lg">
              The most prominent accused include former House Speaker Martin
              Romualdez, Sen. Jinggoy Estrada, contractor Sarah Discaya, former
              Sen. Bong Revilla Jr., former Rep. Zaldy Co, and CWS party-list
              Rep. Tirso Edwin Gardiola. Their statuses differ: detention,
              bail, flight, and an outstanding arrest warrant.
            </p>

            <p className="mt-6 text-base leading-relaxed text-foreground/60 md:text-lg">
              No one has been convicted. As of 3 December 2026, no verdict had
              been rendered in any of the cases. The trials continue.
            </p>
          </div>
        </section>

        <section className="grid gap-6 border-b border-white/[0.08] py-14 md:grid-cols-2 md:py-20">
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden border border-white/[0.08] bg-white/[0.03]">
              <Image
                src="/issues/flood-control-scandal/13-dalaquitan-bridge-pampanga-ghost-project-allegations-2026-06-27-san-matias-santo-tomas-01.jpg"
                alt="A concrete slope protection and riverbank beside the Dalaquitan Bridge in Pampanga."
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover grayscale"
              />
            </div>
            <figcaption className="mt-3 text-[10px] leading-relaxed text-foreground/35">
              The Dalaquitan Bridge area in San Matias, Santo Tomas, Pampanga,
              photographed in June 2026. The project is among those questioned
              in the flood-control hearings. Photo: P1898 / CC BY 4.0.
            </figcaption>
          </figure>

          <figure>
            <div className="relative aspect-[4/3] overflow-hidden border border-white/[0.08] bg-white/[0.03]">
              <Image
                src="/issues/flood-control-scandal/32-youth-groups-launch-the-coalition-youth-against-kurakot-yak-to-mobilize-students-and-young.jpg"
                alt="Young activists raise their fists behind signs reading Youth Against Kurakot."
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover grayscale"
              />
            </div>
            <figcaption className="mt-3 text-[10px] leading-relaxed text-foreground/35">
              Youth groups launch the Youth Against Kurakot coalition to
              mobilize students against corruption. Photo: Philippine News
              Agency / Public domain.
            </figcaption>
          </figure>
        </section>

        <section
          aria-labelledby="case-tracker"
          className="border-b border-white/[0.08] py-16 md:py-24"
        >
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-foreground/45">
                <span aria-hidden className="h-px w-7 bg-foreground/30" />
                The full record
              </p>
              <h2
                id="case-tracker"
                className="mt-6 text-balance text-[clamp(2rem,4.2vw,52px)] font-bold leading-[1] tracking-[-0.035em] text-foreground"
              >
                The case tracker
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-foreground/50 md:text-base">
                The cases, the accused named in court filings, and the status
                of the accountability process. No conviction has been secured.
              </p>
            </div>

            <a
              href={poster}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-foreground/60 transition-colors duration-300 hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
            >
              Open full size
              <span
                aria-hidden
                className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              >
                &#8599;
              </span>
            </a>
          </div>

          <figure className="mt-10">
            <a
              href={poster}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open the full case tracker infographic"
              className="block border border-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
            >
              <Image
                src={poster}
                alt="Infographic titled The Flood Control Scandal. It reports 79 cases, 67 accused, P10.78 billion in projects, P866.381 million recovered, and zero convictions as of December 3, 2026. It lists key accused and their statuses, a case timeline, and a note that an arrest is not a conviction."
                width={2400}
                height={5441}
                sizes="(max-width: 768px) 100vw, 1240px"
                unoptimized
                className="h-auto w-full"
              />
            </a>
            <figcaption className="mt-4 flex flex-col gap-2 text-[10px] leading-relaxed text-foreground/35 sm:flex-row sm:items-start sm:justify-between">
              <span className="max-w-2xl">
                The full case tracker. Status as of 13 December 2026. All
                accused are presumed innocent unless proven guilty by final
                judgment.
              </span>
              <span className="shrink-0 uppercase tracking-[0.14em]">
                Infographic: Death Is Not the End
              </span>
            </figcaption>
          </figure>
        </section>

        <section className="py-16 md:py-24">
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-foreground/45">
            Why remember
          </p>
          <h2 className="statement-title mt-6 max-w-4xl text-balance text-foreground">
            No verdict yet. Remember anyway.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-foreground/60 md:text-lg">
            The cases will move slowly. The record should not.
          </p>
          <Link
            href="/remember"
            className="group mt-10 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.24em] text-foreground/60 transition-colors duration-300 hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
          >
            Why this exists
            <span
              aria-hidden
              className="inline-block transition-transform duration-300 group-hover:translate-x-0.5"
            >
              &#8594;
            </span>
          </Link>
        </section>

        <section
          aria-labelledby="sources"
          className="border-t border-white/[0.08] pb-16 pt-10 md:pb-20"
        >
          <h2
            id="sources"
            className="text-[10px] font-medium uppercase tracking-[0.2em] text-foreground/45"
          >
            Sources &amp; notes
          </h2>

          <ul className="mt-6 grid gap-x-12 gap-y-4 text-xs leading-relaxed text-foreground/40 md:grid-cols-2">
            {sources.map((source) => (
              <li key={source.href}>
                <a
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-white/20 underline-offset-4 transition-colors duration-300 hover:text-foreground hover:decoration-white/50 focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
                >
                  {source.title}
                </a>{" "}
                — {source.publisher}, {source.date}.
              </li>
            ))}
          </ul>

          <p className="mt-8 max-w-3xl text-[11px] leading-relaxed text-foreground/30">
            This page summarizes court filings, official statements, and news
            reports as of 13 December 2026. Figures may change as cases
            progress. All accused are presumed innocent unless proven guilty by
            final judgment.
          </p>
        </section>
      </article>
    </main>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "The Philippine Drug War and the Fight for Justice — Death Is Not the End",
  description:
    "Thousands were killed in the Philippine drug war. Rodrigo Duterte is on trial at the International Criminal Court. Families and victims are still seeking accountability.",
};

const victims = [
  {
    name: "Kian Loyd delos Santos",
    age: "17",
    date: "16 August 2017",
    place: "Caloocan City",
    story:
      "Police claimed Kian fired first during an anti-drug operation. Witnesses said officers stopped, frisked and punched him, then dragged him toward a dark area near a river. He was shot five times, twice in the head.",
    accountability:
      "Three police officers were convicted of murder and sentenced to up to 40 years. The Supreme Court affirmed the conviction on 22 December 2025 and ordered ₱275,000 in damages.",
    sources: [
      {
        label: "Supreme Court",
        href: "https://sc.judiciary.gov.ph/sc-affirms-murder-conviction-of-police-officers-in-kian-delos-santos-case",
      },
    ],
  },
  {
    name: "Carl Angelo Arnaiz",
    age: "19",
    date: "August 2017",
    place: "Caloocan City",
    story:
      "Carl, a University of the Philippines student, disappeared in Cainta with his neighbor Kulot. His body was found days later at a Caloocan funeral home. Police claimed he had robbed a taxi driver and fired at officers. An eyewitness said he was handcuffed, kneeling and pleading for his life before he was shot.",
    accountability:
      "Dismissed police officer Jefrey Perez was convicted of torture and evidence planting in 2022, and of murder in 2023. The Court of Appeals upheld the torture conviction in 2025.",
    sources: [
      {
        label: "Rappler",
        href: "https://www.rappler.com/philippines/navotas-court-decision-cop-arnaiz-de-guzman-killings",
      },
      {
        label: "Commission on Human Rights",
        href: "https://chr.gov.ph/statement-of-the-commission-on-human-rights-welcoming-the-navotas-courts-conviction-against-police-officer-jefrey-sumbo-perez-for-the-murders-of-teenagers-carl-arnaiz-and-reynaldo-de-guzman",
      },
    ],
  },
  {
    name: "Reynaldo “Kulot” de Guzman",
    age: "14",
    date: "September 2017",
    place: "Gapan, Nueva Ecija",
    story:
      "Kulot disappeared with Carl. Weeks later, his body was found floating in a creek more than 100 kilometers away. He had dozens of stab wounds and packaging tape around his head.",
    accountability:
      "Jefrey Perez was convicted of murder and of torture in relation to Kulot’s death. He received reclusion perpetua, or up to 40 years, on the murder count.",
    sources: [
      {
        label: "Rappler",
        href: "https://www.rappler.com/philippines/navotas-court-decision-cop-arnaiz-de-guzman-killings",
      },
      {
        label: "Commission on Human Rights",
        href: "https://chr.gov.ph/statement-of-the-commission-on-human-rights-welcoming-the-navotas-courts-conviction-against-police-officer-jefrey-sumbo-perez-for-the-murders-of-teenagers-carl-arnaiz-and-reynaldo-de-guzman",
      },
    ],
  },
  {
    name: "Michael Siaron",
    age: "30",
    date: "23 July 2016",
    place: "Pasay City",
    story:
      "Michael, a pedicab driver, was shot by motorcycle-riding gunmen who left a cardboard sign calling him a drug pusher. His partner, Jennilyn Olayres, cradled his body in a photograph compared to Michelangelo’s Pietà.",
    accountability:
      "Police later called the case closed, saying the gunman was a drug-syndicate member who had himself been killed. Lawyers and Michael’s family questioned that account.",
    sources: [
      {
        label: "Inquirer",
        href: "https://opinion.inquirer.net/96101/the-story-behind-the-viral-photo",
      },
      {
        label: "GMA News",
        href: "https://www.gmanetwork.com/news/topstories/specialreports/632290/for-high-profile-deaths-under-probe-justice-and-closure-remain-elusive/story",
      },
    ],
  },
];

const sources = [
  {
    title: "Duterte trial opens at International Criminal Court",
    publisher: "International Criminal Court",
    date: "30 November 2026",
    href: "https://www.icc-cpi.int/news/duterte-trial-opens-international-criminal-court",
  },
  {
    title: "Duterte ICC trial breaks for the year; hearings resume January 12",
    publisher: "Philstar",
    date: "10 December 2026",
    href: "https://www.philstar.com/headlines/2026/12/10/2576049/duterte-icc-trial-breaks-year-hearings-resume-january-12",
  },
  {
    title: "Duterte’s ICC hearing ends earlier than expected, resumes Jan. 12",
    publisher: "Inquirer",
    date: "10 December 2026",
    href: "https://globalnation.inquirer.net/352233/dutertes-icc-hearing-ends-earlier-than-expected-resumes-jan-12-2027",
  },
  {
    title: "Duterte pleads not guilty at his ICC trial over killings during his war on drugs",
    publisher: "DW",
    date: "30 November 2026",
    href: "https://www.dw.com/en/former-philippine-president-duterte-pleads-not-guilty-at-his-icc-trial-over-killings-during-his-war-on-drugs/a-80094935",
  },
  {
    title: "SC affirms murder conviction of police officers in Kian delos Santos case",
    publisher: "Supreme Court of the Philippines",
    date: "22 December 2025",
    href: "https://sc.judiciary.gov.ph/sc-affirms-murder-conviction-of-police-officers-in-kian-delos-santos-case",
  },
  {
    title: "Court convicts ex-cop for teenager killings linked to Duterte drug war",
    publisher: "Rappler",
    date: "13 March 2023",
    href: "https://www.rappler.com/philippines/navotas-court-decision-cop-arnaiz-de-guzman-killings",
  },
  {
    title: "Court convicts cop for torture of teens Carl Arnaiz, De Guzman",
    publisher: "Rappler",
    date: "23 November 2022",
    href: "https://www.rappler.com/philippines/court-convicts-cop-torture-carl-arnaiz-kulot-de-guzman",
  },
  {
    title: "CA affirms drug war cop’s conviction in teens’ killing",
    publisher: "Inquirer",
    date: "21 April 2025",
    href: "https://newsinfo.inquirer.net/2054409/ca-affirms-drug-war-cops-conviction-in-teens-killing",
  },
  {
    title: "The story behind the viral photo",
    publisher: "Inquirer",
    date: "31 July 2016",
    href: "https://opinion.inquirer.net/96101/the-story-behind-the-viral-photo",
  },
  {
    title: "For high-profile deaths under probe, justice and closure remain elusive",
    publisher: "GMA News",
    date: "7 November 2017",
    href: "https://www.gmanetwork.com/news/topstories/specialreports/632290/for-high-profile-deaths-under-probe-justice-and-closure-remain-elusive/story",
  },
  {
    title:
      "Supreme Court: Caloocan cops murdered Kian delos Santos in Duterte-era drug war",
    publisher: "Rappler",
    date: "22 December 2025",
    href: "https://www.rappler.com/philippines/supreme-court-decision-upholds-murder-conviction-cops-killed-kian-delos-santos",
  },
];

export default function DrugWarPage() {
  return (
    <main className="relative flex flex-1 flex-col">
      <article className="mx-auto w-full max-w-[1320px] px-6 md:px-10">
        <header className="border-b border-white/[0.08] pb-16 pt-20 md:pb-24 md:pt-28">
          <p className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-foreground/45">
            <span aria-hidden className="h-px w-7 bg-foreground/30" />
            The issue &middot; Drug war
          </p>

          <h1 className="mt-7 max-w-5xl text-balance text-[clamp(2.9rem,7vw,92px)] font-bold leading-[0.94] tracking-[-0.045em] text-foreground">
            The Philippine drug war and the fight for justice
          </h1>

          <div className="mt-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end md:gap-16">
            <p className="max-w-2xl text-lg leading-relaxed text-foreground/65 md:text-xl">
              Thousands were killed in the anti-drug campaign launched in 2016.
              Families documented deaths that police often described as
              shootouts. Former President Rodrigo Duterte is now on trial at
              the International Criminal Court.
            </p>
            <p className="text-[10px] font-medium uppercase leading-relaxed tracking-[0.16em] text-foreground/35 md:text-right">
              Updated 13 December 2026
              <br />
              <span className="text-foreground/55">
                ICC trial ongoing. Duterte is presumed innocent.
              </span>
            </p>
          </div>
        </header>

        <figure className="border-b border-white/[0.08] py-10 md:py-14">
          <div className="relative aspect-[16/8] overflow-hidden border border-white/[0.08] bg-white/[0.03]">
            <Image
              src="/issues/drug-war/08-duterte-senate-blue-ribbon-drug-war-probe.jpg"
              alt="Former President Rodrigo Duterte at the Senate Blue Ribbon Committee probe into the drug war."
              fill
              sizes="(max-width: 768px) 100vw, 1240px"
              className="object-cover grayscale"
            />
          </div>
          <figcaption className="mt-3 flex flex-col gap-2 text-[10px] leading-relaxed text-foreground/35 sm:flex-row sm:items-start sm:justify-between">
            <span className="max-w-2xl">
              Rodrigo Duterte at the Senate Blue Ribbon Committee probe into
              the drug war, October 2024.
            </span>
            <span className="shrink-0 uppercase tracking-[0.14em]">
              Senate Public Relations and Information Bureau / Public domain
            </span>
          </figcaption>
        </figure>

        <section
          aria-labelledby="latest-update"
          className="grid gap-12 border-b border-white/[0.08] py-16 md:grid-cols-[250px_1fr] md:gap-20 md:py-24"
        >
          <aside className="md:sticky md:top-24 md:self-start">
            <h2
              id="latest-update"
              className="text-[10px] font-medium uppercase tracking-[0.2em] text-foreground/45"
            >
              Latest update
            </h2>
            <p className="mt-3 text-[10px] uppercase tracking-[0.14em] text-foreground/30">
              10 December 2026
            </p>
          </aside>

          <div>
            <p className="statement-title max-w-3xl text-foreground">
              The ICC trial is on break. Hearings resume on 12 January 2027.
            </p>

            <p className="mt-7 max-w-2xl text-base leading-relaxed text-foreground/60 md:text-lg">
              Duterte’s trial for crimes against humanity opened on 30 November
              2026. He pleaded not guilty to three counts of murder and
              attempted murder. Judges adjourned the trial for the year on 10
              December after nine hearing days and five prosecution witnesses.
            </p>

            <ol className="mt-10 grid gap-4 border-t border-white/[0.08] pt-8 text-sm leading-relaxed text-foreground/55">
              <li className="grid gap-2 sm:grid-cols-[150px_1fr]">
                <span className="uppercase tracking-[0.14em] text-foreground/35">
                  12 March 2025
                </span>
                <span>Surrendered to ICC custody.</span>
              </li>
              <li className="grid gap-2 sm:grid-cols-[150px_1fr]">
                <span className="uppercase tracking-[0.14em] text-foreground/35">
                  23 April 2026
                </span>
                <span>
                  Pre-Trial Chamber I confirmed all charges and committed him
                  to trial.
                </span>
              </li>
              <li className="grid gap-2 sm:grid-cols-[150px_1fr]">
                <span className="uppercase tracking-[0.14em] text-foreground/35">
                  30 November 2026
                </span>
                <span>Trial opened. Duterte pleaded not guilty.</span>
              </li>
              <li className="grid gap-2 sm:grid-cols-[150px_1fr]">
                <span className="uppercase tracking-[0.14em] text-foreground/35">
                  10 December 2026
                </span>
                <span>
                  Hearings adjourned for the year; they resume on 12 January
                  2027.
                </span>
              </li>
            </ol>

            <p className="mt-8 max-w-2xl text-[10px] leading-relaxed text-foreground/30">
              Sources:{" "}
              <a
                href="https://www.icc-cpi.int/news/duterte-trial-opens-international-criminal-court"
                target="_blank"
                rel="noreferrer"
                className="underline decoration-foreground/20 underline-offset-2 transition-colors hover:text-foreground"
              >
                ICC
              </a>
              ;{" "}
              <a
                href="https://www.philstar.com/headlines/2026/12/10/2576049/duterte-icc-trial-breaks-year-hearings-resume-january-12"
                target="_blank"
                rel="noreferrer"
                className="underline decoration-foreground/20 underline-offset-2 transition-colors hover:text-foreground"
              >
                Philstar
              </a>
              ;{" "}
              <a
                href="https://www.dw.com/en/former-philippine-president-duterte-pleads-not-guilty-at-his-icc-trial-over-killings-during-his-war-on-drugs/a-80094935"
                target="_blank"
                rel="noreferrer"
                className="underline decoration-foreground/20 underline-offset-2 transition-colors hover:text-foreground"
              >
                DW
              </a>
              .
            </p>
          </div>
        </section>

        <section
          aria-labelledby="the-toll"
          className="border-b border-white/[0.08] py-16 md:py-24"
        >
          <p className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-foreground/45">
            <span aria-hidden className="h-px w-7 bg-foreground/30" />
            The toll
          </p>

          <h2
            id="the-toll"
            className="mt-8 max-w-4xl text-balance text-[clamp(2rem,4.5vw,56px)] font-bold leading-[1.02] tracking-[-0.035em] text-foreground"
          >
            The dead were counted in different ways.
          </h2>

          <dl className="mt-12 grid gap-px border border-white/[0.08] bg-white/[0.08] sm:grid-cols-3">
            <div className="bg-background p-6 md:p-8">
              <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-foreground/40">
                Official government count
              </dt>
              <dd className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-foreground md:text-5xl">
                6,000+
              </dd>
              <p className="mt-3 text-xs leading-relaxed text-foreground/35">
                At least 6,000 killed, according to official data from the
                Duterte administration.
              </p>
            </div>
            <div className="bg-background p-6 md:p-8">
              <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-foreground/40">
                ICC prosecutors’ estimate
              </dt>
              <dd className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-foreground md:text-5xl">
                12,000–30,000
              </dd>
              <p className="mt-3 text-xs leading-relaxed text-foreground/35">
                Estimated deaths from 2016 to 2019 alone.
              </p>
            </div>
            <div className="bg-background p-6 md:p-8">
              <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-foreground/40">
                Rights groups’ tally
              </dt>
              <dd className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-foreground md:text-5xl">
                ~30,000
              </dd>
              <p className="mt-3 text-xs leading-relaxed text-foreground/35">
                Human-rights groups have counted nearly 30,000 killed.
              </p>
            </div>
          </dl>

          <p className="mt-6 max-w-3xl text-[10px] leading-relaxed text-foreground/30">
            Counts differ because of how deaths are classified, investigated
            and recorded. Sources:{" "}
            <a
              href="https://globalnation.inquirer.net/352233/dutertes-icc-hearing-ends-earlier-than-expected-resumes-jan-12-2027"
              target="_blank"
              rel="noreferrer"
              className="underline decoration-foreground/20 underline-offset-2 transition-colors hover:text-foreground"
            >
              Inquirer
            </a>
            ;{" "}
            <a
              href="https://www.rappler.com/philippines/supreme-court-decision-upholds-murder-conviction-cops-killed-kian-delos-santos"
              target="_blank"
              rel="noreferrer"
              className="underline decoration-foreground/20 underline-offset-2 transition-colors hover:text-foreground"
            >
              Rappler
            </a>
            .
          </p>
        </section>

        <section
          aria-labelledby="victims"
          className="border-b border-white/[0.08] py-16 md:py-24"
        >
          <p className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-foreground/45">
            <span aria-hidden className="h-px w-7 bg-foreground/30" />
            Remember the victims
          </p>

          <h2
            id="victims"
            className="mt-8 max-w-4xl text-balance text-[clamp(2rem,4.5vw,56px)] font-bold leading-[1.02] tracking-[-0.035em] text-foreground"
          >
            These are four names. Thousands more were never counted publicly.
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {victims.map((victim) => (
              <article
                key={victim.name}
                className="flex flex-col border border-white/[0.08] bg-white/[0.015] p-6 md:p-8"
              >
                <p className="text-[10px] uppercase tracking-[0.16em] text-foreground/35">
                  {victim.date} &middot; {victim.place}
                </p>
                <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-foreground">
                  {victim.name}
                </h3>
                <p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-foreground/40">
                  Age {victim.age}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-foreground/60">
                  {victim.story}
                </p>
                <p className="mt-5 border-t border-white/[0.08] pt-5 text-sm leading-relaxed text-foreground/55">
                  <span className="text-foreground/35">Accountability: </span>
                  {victim.accountability}
                </p>
                <p className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-[10px] uppercase tracking-[0.14em] text-foreground/30">
                  {victim.sources.map((source) => (
                    <a
                      key={source.href}
                      href={source.href}
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-foreground/20 underline-offset-2 transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
                    >
                      {source.label}
                    </a>
                  ))}
                </p>
              </article>
            ))}
          </div>

          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-foreground/45">
            A small number of police have been convicted. Most killings have
            not produced a conviction. The ICC case concerns Duterte’s alleged
            command responsibility, not the individual killings prosecuted in
            Philippine courts.
          </p>
        </section>

        <section
          aria-labelledby="sources"
          className="grid gap-12 py-16 md:grid-cols-[250px_1fr] md:gap-20 md:py-24"
        >
          <aside>
            <h2
              id="sources"
              className="text-[10px] font-medium uppercase tracking-[0.2em] text-foreground/45"
            >
              Sources
            </h2>
            <p className="mt-4 text-[10px] leading-relaxed text-foreground/30">
              Reporting and official documents used on this page.
            </p>
          </aside>

          <div>
            <ol className="grid gap-4 border-t border-white/[0.08] pt-8">
              {sources.map((source) => (
                <li key={source.href} className="text-sm leading-relaxed">
                  <a
                    href={source.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-foreground/70 underline decoration-foreground/20 underline-offset-4 transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
                  >
                    {source.title}
                  </a>
                  <span className="ml-2 text-foreground/35">
                    {source.publisher}, {source.date}
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/[0.08] pt-8 text-[11px] font-medium uppercase tracking-[0.18em]">
              <a
                href="/issues/drug-war/credits.json"
                target="_blank"
                rel="noreferrer"
                className="text-foreground/55 transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
              >
                Image credits
              </a>
              <Link
                href="/"
                className="text-foreground/55 transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
              >
                Back to the issue &#8594;
              </Link>
            </div>
          </div>
        </section>
      </article>
    </main>
  );
}

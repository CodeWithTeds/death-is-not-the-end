import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Justice Tracker — Death Is Not the End",
  description:
    "A running record of the cases, charges, and verdicts tied to the drug war, the flood-control scandal, and the people demanding accountability.",
};

const iccTimeline = [
  {
    date: "12 March 2025",
    event:
      "Duterte surrendered to ICC custody. He was flown to The Hague with former Executive Secretary Salvador Medialdea.",
  },
  {
    date: "23 April 2026",
    event:
      "Pre-Trial Chamber I unanimously confirmed three counts of crimes against humanity: murder and attempted murder. The chamber found substantial grounds to believe Duterte was responsible as an indirect co-perpetrator.",
  },
  {
    date: "30 November 2026",
    event:
      "Trial opened at the ICC. Duterte entered a plea of not guilty. The prosecution said it expects to call approximately 100 witnesses.",
  },
  {
    date: "3 December 2026",
    event:
      "Journalist and Nobel laureate Maria Ressa testified as an expert witness on the information environment surrounding the drug war.",
  },
  {
    date: "10 December 2026",
    event:
      "Hearings adjourned for the year after nine hearing days and five prosecution witnesses. Trial resumes 12 January 2027.",
  },
  {
    date: "12 January 2027",
    event:
      "Next scheduled hearing date. A verdict is not expected before 2028.",
  },
];

const ejkCases = [
  {
    victim: "Kian delos Santos",
    age: "17",
    date: "16 August 2017",
    location: "Caloocan City",
    accused: "Three Caloocan police officers",
    status: "Convicted",
    statusClass: "text-foreground",
    detail:
      "Convicted of murder. The Supreme Court affirmed the conviction on 22 December 2025 and ordered ₱275,000 in damages. Each officer received reclusion perpetua.",
    sources: [
      {
        label: "Supreme Court",
        href: "https://sc.judiciary.gov.ph/sc-affirms-murder-conviction-of-police-officers-in-kian-delos-santos-case",
      },
      {
        label: "Rappler",
        href: "https://www.rappler.com/philippines/supreme-court-decision-upholds-murder-conviction-cops-killed-kian-delos-santos",
      },
    ],
  },
  {
    victim: "Carl Angelo Arnaiz",
    age: "19",
    date: "August 2017",
    location: "Caloocan City",
    accused: "Jefrey Perez (dismissed police officer)",
    status: "Convicted",
    statusClass: "text-foreground",
    detail:
      "Perez was convicted of torture in 2022 and of murder in 2023. The Court of Appeals affirmed the torture conviction in April 2025.",
    sources: [
      {
        label: "Rappler",
        href: "https://www.rappler.com/philippines/navotas-court-decision-cop-arnaiz-de-guzman-killings",
      },
      {
        label: "CA ruling",
        href: "https://newsinfo.inquirer.net/2054409/ca-affirms-drug-war-cops-conviction-in-teens-killing",
      },
    ],
  },
  {
    victim: "Reynaldo “Kulot” de Guzman",
    age: "14",
    date: "September 2017",
    location: "Gapan, Nueva Ecija",
    accused: "Jefrey Perez (dismissed police officer)",
    status: "Convicted",
    statusClass: "text-foreground",
    detail:
      "Perez received reclusion perpetua for the murder of Kulot. The same officer was convicted in the Arnaiz case.",
    sources: [
      {
        label: "Rappler",
        href: "https://www.rappler.com/philippines/navotas-court-decision-cop-arnaiz-de-guzman-killings",
      },
    ],
  },
  {
    victim: "Michael Siaron",
    age: "30",
    date: "23 July 2016",
    location: "Pasay City",
    accused: "Unknown motorcycle-riding gunmen",
    status: "No conviction",
    statusClass: "text-[#E11D2E]",
    detail:
      "Police said the case was closed after identifying a gunman who was subsequently killed. His family and lawyers questioned that account. No prosecution was filed.",
    sources: [
      {
        label: "Inquirer",
        href: "https://opinion.inquirer.net/96101/the-story-behind-the-viral-photo",
      },
    ],
  },
  {
    victim: "Thousands more",
    age: "—",
    date: "2016 – present",
    location: "Philippines",
    accused: "Mostly unidentified",
    status: "No conviction",
    statusClass: "text-[#E11D2E]",
    detail:
      "Human Rights Watch reported in November 2026 that only nine police officers have been convicted for drug-war killings across five cases since 2016 — out of an estimated 6,000 to 30,000 deaths. A government truth body put the EJK count at 8,320 as of November 2026. Domestic accountability has largely stalled.",
    sources: [
      {
        label: "HRW",
        href: "https://www.hrw.org/news/2026/11/24/philippines-as-icc-tries-duterte-stalled-justice-at-home",
      },
      {
        label: "Tribune",
        href: "https://tribune.net.ph/2026/11/23/truth-body-puts-ejks-at-8320",
      },
    ],
  },
];

const floodCases = [
  {
    name: "Zaldy Co",
    role: "Former Ako Bicol Partylist Representative",
    charges: "Plunder, malversation, graft — multiple flood control projects",
    amount: "₱7.4B+ (plunder case with Romualdez)",
    status: "At large",
    statusClass: "text-[#E11D2E]",
    detail:
      "First batch of charges filed November 2025. Co is a fugitive and has not been arraigned. Separately, the Ombudsman filed a ₱7.4-billion plunder case against Co and former House Speaker Romualdez. Co's co-accused in a P77-million case pleaded not guilty in September 2026.",
    sources: [
      {
        label: "Inquirer",
        href: "https://newsinfo.inquirer.net/2142388/ombudsman-files-cases-before-sandiganbayan",
      },
    ],
  },
  {
    name: "Jinggoy Estrada",
    role: "Senator",
    charges: "Plunder, two counts of graft",
    amount: "₱573M",
    status: "Detained — awaiting trial",
    statusClass: "text-foreground/70",
    detail:
      "Charged 28 May 2026. Arrested and booked 1 June 2026 — the highest-ranking sitting official arrested in connection with the scandal. After he refused to enter a plea, the Sandiganbayan entered a not-guilty plea on his behalf on 4 June 2026.",
    sources: [
      {
        label: "GMA News",
        href: "https://www.gmanetwork.com/news/topstories/nation/989855/live-updates-jinggoy-estrada-in-detention-for-alleged-plunder/story/",
      },
      {
        label: "Philstar",
        href: "https://www.philstar.com/horoscope/2026/06/05/2532965/sandigan-enters-not-guilty-plea-jinggoy",
      },
    ],
  },
  {
    name: "Ramon “Bong” Revilla Jr.",
    role: "Former Senator",
    charges: "Graft, malversation — Bulacan flood control project",
    amount: "₱92.8M",
    status: "Not guilty plea — trial pending",
    statusClass: "text-foreground/70",
    detail:
      "Charged 16 January 2026. The Sandiganbayan entered a not-guilty plea on 17 February 2026. The case is pending trial.",
    sources: [
      {
        label: "Philstar",
        href: "https://www.philstar.com/headlines/2026/02/17/2508526/sandiganbayan-enters-not-guilty-plea-revilla",
      },
    ],
  },
  {
    name: "Martin Romualdez",
    role: "Former House Speaker",
    charges: "Plunder (with Co)",
    amount: "₱7.4B",
    status: "Case filed — no arrest",
    statusClass: "text-foreground/55",
    detail:
      "The Ombudsman filed a plunder case. As of December 2026 no arrest had been confirmed by the sources available to this page.",
    sources: [],
  },
  {
    name: "Manuel Bonoan",
    role: "Former DPWH Secretary",
    charges: "Plunder (original co-accused in Estrada case)",
    amount: "₱573M",
    status: "Dropped from case",
    statusClass: "text-foreground/40",
    detail:
      "The Sandiganbayan Fifth Division dropped Bonoan as co-accused and released him from detention. He remains a respondent in separate proceedings. As of October 2026 he remained accused in a graft case.",
    sources: [
      {
        label: "Philstar",
        href: "https://www.philstar.com/headlines/2026/10/01/2560153/bonoan-remains-accused-graft-case",
      },
    ],
  },
];

const sources = [
  {
    title: "Duterte trial opens at International Criminal Court",
    publisher: "ICC",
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
    title: "Philippines: As ICC Tries Duterte, Stalled Justice at Home",
    publisher: "Human Rights Watch",
    date: "24 November 2026",
    href: "https://www.hrw.org/news/2026/11/24/philippines-as-icc-tries-duterte-stalled-justice-at-home",
  },
  {
    title: "Truth body puts EJKs at 8,320",
    publisher: "Tribune",
    date: "23 November 2026",
    href: "https://tribune.net.ph/2026/11/23/truth-body-puts-ejks-at-8320",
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
    title: "CA affirms drug war cop’s conviction in teens’ killing",
    publisher: "Inquirer",
    date: "21 April 2025",
    href: "https://newsinfo.inquirer.net/2054409/ca-affirms-drug-war-cops-conviction-in-teens-killing",
  },
  {
    title: "First Sandiganbayan trial on flood control case begins",
    publisher: "Inquirer",
    date: "2026",
    href: "https://newsinfo.inquirer.net/2189993/first-sandiganbayan-trial-on-flood-control-case-begins",
  },
  {
    title: "Ombudsman files plunder, graft cases vs Jinggoy Estrada",
    publisher: "GMA News",
    date: "2026",
    href: "https://www.gmanetwork.com/news/topstories/nation/989298/jinggoy-estrada-plunder-graft-flood-control-projects/story/",
  },
  {
    title: "Sandiganbayan enters not-guilty plea for Revilla",
    publisher: "Philstar",
    date: "17 February 2026",
    href: "https://www.philstar.com/headlines/2026/02/17/2508526/sandiganbayan-enters-not-guilty-plea-revilla",
  },
  {
    title: "35 flood control cases now pending in courts",
    publisher: "Rappler",
    date: "September 2026",
    href: "https://www.rappler.com/philippines/number-flood-control-cases-pending-courts-september-2026/",
  },
];

export default function JusticePage() {
  return (
    <main className="relative flex flex-1 flex-col">
      <article className="mx-auto w-full max-w-[1320px] px-6 md:px-10">

        {/* Header */}
        <header className="border-b border-white/[0.08] pb-16 pt-20 md:pb-24 md:pt-28">
          <p className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-foreground/45">
            <span aria-hidden className="h-px w-7 bg-foreground/30" />
            Justice tracker
          </p>

          <h1 className="mt-7 max-w-5xl text-balance text-[clamp(2.9rem,7vw,92px)] font-bold leading-[0.94] tracking-[-0.045em] text-foreground">
            What happened. What was filed. What was decided.
          </h1>

          <div className="mt-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end md:gap-16">
            <p className="max-w-2xl text-lg leading-relaxed text-foreground/65 md:text-xl">
              A running record of cases, charges, and verdicts. Covering the
              drug war, the flood-control scandal, and the gap between what was
              promised and what has been delivered. All accused are presumed
              innocent unless proven guilty by final judgment.
            </p>
            <p className="text-[10px] font-medium uppercase leading-relaxed tracking-[0.16em] text-foreground/35 md:text-right">
              Updated 13 December 2026
              <br />
              <span className="text-foreground/55">
                Drug war · Flood control
              </span>
            </p>
          </div>
        </header>

        {/* Summary stats */}
        <section
          aria-labelledby="summary"
          className="border-b border-white/[0.08] py-16 md:py-20"
        >
          <p className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-foreground/45">
            <span aria-hidden className="h-px w-7 bg-foreground/30" />
            At a glance
          </p>

          <dl className="mt-10 grid gap-px border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
            <div className="bg-background p-6 md:p-8">
              <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-foreground/40">
                ICC trial
              </dt>
              <dd className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-foreground md:text-4xl">
                Ongoing
              </dd>
              <p className="mt-3 text-xs leading-relaxed text-foreground/35">
                Duterte trial opened Nov. 30, 2026. Verdict not before 2028.
              </p>
            </div>
            <div className="bg-background p-6 md:p-8">
              <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-foreground/40">
                Drug war — domestic convictions
              </dt>
              <dd className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-foreground md:text-4xl">
                ~9 officers
              </dd>
              <p className="mt-3 text-xs leading-relaxed text-foreground/35">
                In 5 cases since 2016, out of 6,000–30,000 estimated killed.
              </p>
            </div>
            <div className="bg-background p-6 md:p-8">
              <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-foreground/40">
                Flood control cases filed
              </dt>
              <dd className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-foreground md:text-4xl">
                79
              </dd>
              <p className="mt-3 text-xs leading-relaxed text-foreground/35">
                67 people accused. ₱10.78B in projects. As of December 2026.
              </p>
            </div>
            <div className="bg-background p-6 md:p-8">
              <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-foreground/40">
                Flood control convictions
              </dt>
              <dd className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-[#E11D2E] md:text-4xl">
                0
              </dd>
              <p className="mt-3 text-xs leading-relaxed text-foreground/35">
                Cases are at arraignment or early trial stage. No verdict yet.
              </p>
            </div>
          </dl>
        </section>

        {/* Duterte ICC Trial */}
        <section
          aria-labelledby="icc-trial"
          className="border-b border-white/[0.08] py-16 md:py-24"
        >
          <p className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-foreground/45">
            <span aria-hidden className="h-px w-7 bg-foreground/30" />
            Drug war &middot; ICC trial
          </p>

          <h2
            id="icc-trial"
            className="mt-8 max-w-4xl text-balance text-[clamp(2rem,4.5vw,56px)] font-bold leading-[1.02] tracking-[-0.035em] text-foreground"
          >
            Rodrigo Duterte — International Criminal Court
          </h2>

          <div className="mt-8 grid gap-10 md:grid-cols-[1fr_auto] md:items-start md:gap-16">
            <div>
              <p className="max-w-2xl text-base leading-relaxed text-foreground/60 md:text-lg">
                Duterte is charged with three counts of crimes against humanity:
                murder and attempted murder. The charges relate to killings
                carried out as part of the drug war he launched as President
                from 2016 to 2022. He pleaded not guilty. He is presumed
                innocent.
              </p>

              <ol className="mt-10 grid gap-4 border-t border-white/[0.08] pt-8 text-sm leading-relaxed text-foreground/55">
                {iccTimeline.map((item) => (
                  <li key={item.date} className="grid gap-2 sm:grid-cols-[180px_1fr]">
                    <span className="text-[10px] uppercase tracking-[0.14em] text-foreground/35">
                      {item.date}
                    </span>
                    <span>{item.event}</span>
                  </li>
                ))}
              </ol>
            </div>

            <aside className="min-w-[200px] border border-white/[0.08] bg-white/[0.015] p-6">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-foreground/45">
                Current status
              </p>
              <p className="mt-3 text-sm font-semibold text-foreground">
                Trial in progress
              </p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.14em] text-foreground/35">
                On break until 12 Jan 2027
              </p>
              <p className="mt-5 text-[10px] font-medium uppercase tracking-[0.16em] text-foreground/45">
                Charges
              </p>
              <p className="mt-3 text-sm text-foreground/60">
                3 counts of crimes against humanity (murder; attempted murder)
              </p>
              <p className="mt-5 text-[10px] font-medium uppercase tracking-[0.16em] text-foreground/45">
                Plea
              </p>
              <p className="mt-3 text-sm text-foreground/60">
                Not guilty (entered 30 Nov 2026)
              </p>
              <a
                href="https://www.icc-cpi.int/philippines/duterte"
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex text-[10px] uppercase tracking-[0.14em] text-foreground/55 transition-colors hover:text-foreground"
              >
                ICC case page &#8599;
              </a>
            </aside>
          </div>

          <p className="mt-8 max-w-3xl text-[10px] leading-relaxed text-foreground/30">
            Sources: ICC, 30 November 2026; Philstar, 10 December 2026;
            Al Jazeera; Inquirer. Duterte is presumed innocent and has
            entered a plea of not guilty to all charges.
          </p>
        </section>

        {/* Drug war domestic accountability */}
        <section
          aria-labelledby="domestic"
          className="border-b border-white/[0.08] py-16 md:py-24"
        >
          <p className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-foreground/45">
            <span aria-hidden className="h-px w-7 bg-foreground/30" />
            Drug war &middot; Domestic accountability
          </p>

          <h2
            id="domestic"
            className="mt-8 max-w-4xl text-balance text-[clamp(2rem,4.5vw,56px)] font-bold leading-[1.02] tracking-[-0.035em] text-foreground"
          >
            Of thousands killed, nine officers have been convicted.
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground/55 md:text-lg">
            Human Rights Watch reported in November 2026 that Philippine courts
            have convicted only nine police officers across five cases since
            2016. A government truth body put the total EJK count at 8,320.
            Rights groups estimate up to 30,000 killed. The gap between those
            numbers and the number of convictions is the central failure of
            domestic accountability.
          </p>

          <div className="mt-12 overflow-hidden border border-white/[0.08]">
            <div className="hidden grid-cols-[1fr_1fr_1fr_1fr] gap-px border-b border-white/[0.08] bg-white/[0.08] sm:grid">
              <div className="bg-background px-6 py-3">
                <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-foreground/35">
                  Victim
                </p>
              </div>
              <div className="bg-background px-6 py-3">
                <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-foreground/35">
                  Accused
                </p>
              </div>
              <div className="bg-background px-6 py-3">
                <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-foreground/35">
                  Status
                </p>
              </div>
              <div className="bg-background px-6 py-3">
                <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-foreground/35">
                  Detail
                </p>
              </div>
            </div>

            <ul className="grid gap-px bg-white/[0.08]">
              {ejkCases.map((c) => (
                <li key={c.victim} className="bg-background">
                  <div className="grid gap-4 p-6 sm:grid-cols-[1fr_1fr_1fr_1fr] sm:items-start md:p-8">
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {c.victim}
                      </p>
                      <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-foreground/35">
                        Age {c.age} &middot; {c.location}
                      </p>
                      <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-foreground/30">
                        {c.date}
                      </p>
                    </div>
                    <p className="text-sm text-foreground/55">{c.accused}</p>
                    <p
                      className={`text-[10px] font-medium uppercase tracking-[0.16em] ${c.statusClass}`}
                    >
                      {c.status}
                    </p>
                    <div>
                      <p className="text-xs leading-relaxed text-foreground/50">
                        {c.detail}
                      </p>
                      {c.sources.length > 0 && (
                        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[10px] uppercase tracking-[0.12em] text-foreground/30">
                          {c.sources.map((s) => (
                            <a
                              key={s.href}
                              href={s.href}
                              target="_blank"
                              rel="noreferrer"
                              className="underline decoration-foreground/20 underline-offset-2 transition-colors hover:text-foreground"
                            >
                              {s.label}
                            </a>
                          ))}
                        </p>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-6 max-w-3xl text-[10px] leading-relaxed text-foreground/30">
            Only named, documented cases with known accused are listed above.
            HRW estimates approximately nine convictions total since 2016 from
            five cases. Sources: HRW, November 2026; Supreme Court; Rappler;
            Inquirer.
          </p>
        </section>

        {/* Flood control */}
        <section
          aria-labelledby="flood-control"
          className="border-b border-white/[0.08] py-16 md:py-24"
        >
          <p className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-foreground/45">
            <span aria-hidden className="h-px w-7 bg-foreground/30" />
            Flood control scandal &middot; Case tracker
          </p>

          <h2
            id="flood-control"
            className="mt-8 max-w-4xl text-balance text-[clamp(2rem,4.5vw,56px)] font-bold leading-[1.02] tracking-[-0.035em] text-foreground"
          >
            79 cases. 67 accused. Zero convictions.
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground/55 md:text-lg">
            Cases were filed from late 2025 through 2026 against officials and
            contractors linked to ghost or anomalous flood-control projects.
            As of December 2026, all cases are at the charging, arraignment,
            or early trial stage. No case has reached a verdict.
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-white/[0.08] pt-8 sm:grid-cols-4">
            <div>
              <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-foreground/40">
                Cases filed
              </dt>
              <dd className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-4xl">
                79
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-foreground/40">
                People accused
              </dt>
              <dd className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-4xl">
                67
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-foreground/40">
                Amount involved
              </dt>
              <dd className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-4xl">
                ₱10.78B
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-foreground/40">
                Convictions
              </dt>
              <dd className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#E11D2E] md:text-4xl">
                0
              </dd>
            </div>
          </dl>

          <div className="mt-12 grid gap-4">
            {floodCases.map((c) => (
              <div
                key={c.name}
                className="border border-white/[0.08] bg-white/[0.015]"
              >
                <div className="grid gap-6 p-6 md:grid-cols-[1fr_auto] md:items-start md:gap-10 md:p-8">
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <h3 className="text-xl font-semibold tracking-[-0.025em] text-foreground">
                        {c.name}
                      </h3>
                      <p className="text-[10px] uppercase tracking-[0.14em] text-foreground/40">
                        {c.role}
                      </p>
                    </div>
                    <p className="mt-3 text-sm text-foreground/55">
                      {c.charges}
                    </p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-foreground/35">
                      Amount: {c.amount}
                    </p>
                    <p className="mt-4 text-xs leading-relaxed text-foreground/50">
                      {c.detail}
                    </p>
                    {c.sources.length > 0 && (
                      <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[10px] uppercase tracking-[0.12em] text-foreground/30">
                        {c.sources.map((s) => (
                          <a
                            key={s.href}
                            href={s.href}
                            target="_blank"
                            rel="noreferrer"
                            className="underline decoration-foreground/20 underline-offset-2 transition-colors hover:text-foreground"
                          >
                            {s.label}
                          </a>
                        ))}
                      </p>
                    )}
                  </div>
                  <div className="shrink-0">
                    <p
                      className={`text-[10px] font-medium uppercase tracking-[0.16em] ${c.statusClass}`}
                    >
                      {c.status}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 max-w-3xl text-[10px] leading-relaxed text-foreground/30">
            As of 13 December 2026. Sources: Office of the Ombudsman; Philstar;
            GMA News; Rappler; Inquirer; Manila Bulletin. Case counts from the
            Office of the Ombudsman (November 2026) and Daily Tribune (December
            2026). All accused are presumed innocent unless proven guilty by
            final judgment.
          </p>
        </section>

        {/* Sources */}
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
              <Link
                href="/drug-war"
                className="text-foreground/55 transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
              >
                The drug war &#8594;
              </Link>
              <Link
                href="/voices"
                className="text-foreground/55 transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
              >
                Voices we must remember &#8594;
              </Link>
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

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Voices We Must Remember — Death Is Not the End",
  description:
    "The families, advocates, and protesters who refused to be silenced — and whose voices keep the demand for accountability alive.",
};

const families = [
  {
    name: "Raquel delos Santos",
    role: "Mother of Kian delos Santos · Age 17",
    period: "Caloocan City · 16 August 2017",
    story:
      "Raquel's son was shot by police during an anti-drug operation in Caloocan. Witnesses said officers dragged him to a dark alley before killing him; police claimed he fired first. She attended every hearing — the trial court, the Court of Appeals, and the Supreme Court — for more than eight years. The Supreme Court affirmed the murder convictions on 22 December 2025.",
    status:
      "She has continued to speak at commemorations and protests, calling for justice not only for Kian but for the thousands of families who have no verdict and no conviction.",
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
    name: "Jennilyn Olayres",
    role: "Partner of Michael Siaron",
    period: "Pasay City · 23 July 2016",
    story:
      "On the night of 23 July 2016, motorcycle-riding gunmen shot Michael Siaron, a pedicab driver, in Pasay. Jennilyn rushed to the scene and cradled his body in the street. The photograph that followed — likened by many observers to Michelangelo's Pietà — appeared on front pages around the world and became one of the most recognizable images of the drug war.",
    status:
      "She has spoken publicly about the night of the killing and the years that followed. Police said the gunman was a drug-syndicate member later killed. Her family questioned that account. No one has been convicted for Michael's death.",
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

const advocates = [
  {
    name: "Leila de Lima",
    role: "Senator · DOJ Secretary 2010–2015 · ML Partylist Representative",
    period: "2016 – present",
    image: {
      src: "/issues/flood-control-scandal/29-lawmakers-led-by-ml-partylist-representative-leila-de-lima-files-a-bill-to-establish-an-in-01.jpg",
      alt: "ML Partylist Representative Leila de Lima at a press conference to file a bill establishing an independent infrastructure commission, 2026.",
    },
    story:
      "As Justice Secretary, De Lima investigated the Davao Death Squad. As Senator, she chaired the Senate hearings on extrajudicial killings in late 2016. She was arrested in February 2017 on drug charges she said were fabricated to silence her investigations. She spent more than six years at the PNP Custodial Center — longer than any Philippine senator held in detention. All three charges were dismissed. She was released in November 2023.",
    status:
      "She serves as ML Partylist Representative and has continued to file legislation on accountability — for the drug war and for the flood-control scandal. She co-filed a bill to establish an independent infrastructure commission.",
    sources: [],
  },
  {
    name: "Bishop Pablo Virgilio David",
    role: "Bishop of the Diocese of Kalookan · CBCP President 2019–2021",
    period: "2016 – present",
    story:
      "His diocese covered Caloocan, Malabon, Navotas, and Valenzuela — communities where many drug-war killings occurred. He opened parish churches to families who had nowhere to bring the bodies of their dead. He presided over funerals, attended protest marches, and testified to what his diocese witnessed. He was elected president of the Catholic Bishops' Conference of the Philippines in 2019.",
    status:
      "He has continued to speak through pastoral letters, homilies, and public statements. When Duterte was placed in ICC custody in March 2025, he said the moment called Filipinos to reflect on the value of human life.",
    sources: [
      { label: "CBCP News", href: "https://cbcpnews.net" },
    ],
  },
  {
    name: "Agnes Callamard",
    role: "UN Special Rapporteur on Extrajudicial Executions, 2016–2021",
    period: "2017",
    story:
      "Callamard investigated the Philippine drug war in 2017 and published a report describing it as a human rights catastrophe. She documented that killings followed no judicial process and that families had no meaningful recourse. Rodrigo Duterte publicly threatened and insulted her. She submitted her report to the UN Human Rights Council regardless.",
    status:
      "She went on to serve as Secretary-General of Amnesty International from 2021. Her 2017 report became part of the evidence base that the ICC Pre-Trial Chamber cited when it confirmed the charges against Duterte in April 2026.",
    sources: [
      {
        label: "OHCHR",
        href: "https://www.ohchr.org/en/special-procedures/sr-executions",
      },
    ],
  },
  {
    name: "Maria Ressa",
    role: "Journalist · Co-founder and CEO of Rappler · Nobel Peace Prize 2021",
    period: "2016 – present",
    story:
      "Ressa and Rappler built one of the most systematic records of the drug war — tracking deaths, investigating patterns, and publishing findings while the government discouraged scrutiny. The Philippine government filed multiple criminal charges against her. She was convicted on cyberlibel in 2020; the Court of Appeals acquitted her in 2024. She was awarded the Nobel Peace Prize in 2021.",
    status:
      "Ressa continues to lead Rappler. At the Nobel ceremony, she described journalism as an act of love — love for a country where facts are under threat. The documentation that Rappler built in the early years of the drug war remains a primary archive of what happened.",
    sources: [
      {
        label: "Nobel Prize",
        href: "https://www.nobelprize.org/prizes/peace/2021/ressa/facts/",
      },
    ],
  },
];

const rallies = [
  {
    label: "National Day of Protest",
    location: "Mendiola, Manila",
    description:
      "Every year, families of drug-war victims and rights groups march to Mendiola in Manila to demand accountability. Mothers, widows, and children of those killed march alongside lawyers, students, and church workers. They carry photographs of the dead. The march ends at the gate of Malacañang.",
    image: {
      src: "/issues/drug-war/13-national-day-of-protest-mendiola.jpg",
      alt: "National Day of Protest at Mendiola in Manila against extrajudicial killings and forced disappearances.",
    },
  },
  {
    label: "Justice for EJK Victims",
    location: "Metro Manila · 28 March 2025",
    description:
      "On Rodrigo Duterte's birthday in March 2025, rights groups and victim families held rallies calling for justice. The protests drew renewed attention because Duterte had surrendered to ICC custody sixteen days earlier, on 12 March.",
    image: {
      src: "/issues/drug-war/06-rally-for-justice-for-ejk-victims-01.jpg",
      alt: "Rally for justice for victims of extrajudicial killings on Duterte's birthday in March 2025.",
    },
  },
  {
    label: "After the ICC Arrest",
    location: "Manila · March 2025",
    description:
      "When Duterte surrendered to the ICC on 12 March 2025, rallies broke out across Metro Manila. Families of EJK victims gathered to mark the moment. At The Hague, a separate group of Duterte supporters protested against the arrest.",
    image: {
      src: "/issues/drug-war/03-rally-against-duterte-after-icc-arrest-01.jpg",
      alt: "Rally in Manila after Rodrigo Duterte was placed in ICC custody.",
    },
  },
  {
    label: "Philippine Drug War Protest",
    location: "New York City · 2017",
    description:
      "Filipinos abroad joined the demand for accountability. Outside the Philippine Consulate General in New York, protesters demonstrated against the drug-war killings — showing that the families' calls for justice reached beyond Philippine shores.",
    image: {
      src: "/issues/drug-war/01-philippines-drug-war-protest.jpg",
      alt: "Protest against the Philippine war on drugs outside the Philippine Consulate General in New York.",
    },
  },
  {
    label: "Families of the Dead",
    location: "Metro Manila · 28 March 2025",
    description:
      "At the EJK victims' rally on Duterte's birthday, families carried photographs of those killed. Many had been attending marches and hearings for years — some for nearly a decade — waiting for a verdict, a conviction, or even acknowledgment.",
    image: {
      src: "/issues/drug-war/07-rally-for-justice-for-ejk-victims-02.jpg",
      alt: "Families and supporters at a rally for justice for EJK victims.",
    },
  },
  {
    label: "After the ICC Arrest — Continued",
    location: "Manila · March 2025",
    description:
      "The rallies following Duterte's ICC surrender continued over several days. Protesters held signs calling for justice for the thousands killed. Some families said they had waited nine years for this moment.",
    image: {
      src: "/issues/drug-war/04-rally-against-duterte-after-icc-arrest-02.jpg",
      alt: "People gather at a rally against Duterte after his ICC arrest.",
    },
  },
];

const indigenousVoices = [
  {
    name: "Petronila Muñoz",
    role: "Chieftain · Sitio Sapang Kawayan, Capas, Tarlac",
    period: "Tarlac · 2026",
    story:
      "Muñoz's Aeta community in Sitio Sapang Kawayan has sought formal recognition of their ancestral domain since the 1980s. When plans for the US-backed Pax Silica tech hub in New Clark City became public in 2026, they learned their land was within the 1,620-hectare project site — primarily through social media. The government said the site is public land, not an ancestral domain. The community said they would not leave.",
    status:
      "She and her community continued to oppose the project while the BCDA maintained the site did not affect their ancestral domain. Human Rights Watch reported in November 2026 that hundreds of Aeta families and farmers face displacement.",
    sources: [
      {
        label: "RFA",
        href: "https://rfa.org/english/southchinasea/2026/09/22/aeta-philippines-pax-silica-tech-hub/",
      },
      {
        label: "HRW",
        href: "https://www.hrw.org/news/2026/11/16/philippines-us-tech-hub-to-displace-hundreds",
      },
      {
        label: "GMA News",
        href: "https://www.gmanetwork.com/news/topstories/nation/1003201/aeta-community-in-capas-tarlac-in-limbo-over-pax-silica-hub/story/",
      },
    ],
  },
  {
    name: "Orlino Lahut",
    role: "Ayta leader · Anti-Pax Silica protest delegate",
    period: "Metro Manila · November 2026",
    story:
      "Lahut traveled with roughly 200 Ayta members to Metro Manila for the \"Kampuhan Kontra Pax Silica\" protest camp at UP Diliman in November 2026. After the rally, KATRIBU reported that a military member approached Lahut and questioned him about the delegation's funding and alleged links to the protest organizers.",
    status:
      "KATRIBU, the national alliance of Indigenous organizations, condemned the questioning as harassment and a violation of Indigenous people's right to peaceful assembly. The incident drew further attention to the government's response to the anti-Pax Silica movement.",
    sources: [
      {
        label: "Philstar",
        href: "https://www.philstar.com/nation/2026/11/21/2571697/groups-condemn-alleged-harassment-ayta-leader-over-anti-pax-silica-protest",
      },
      {
        label: "Manila Bulletin",
        href: "https://tempo.mb.com.ph/2026/11/14/ayta-groups-join-up-protest-camp-against-pax-silica/",
      },
    ],
  },
];

const paxSilicaRallies = [
  {
    label: "Tarlac & Pampanga",
    location: "Angeles City · 11 September 2026",
    description:
      "Aeta members joined several hundred protesters at a rally in Angeles City opposing the Pax Silica hub in New Clark City. They cited the project's impact on ancestral land, farming communities, the environment, and national sovereignty. It was one of the first large mobilizations after the Philippines formally joined the initiative in April 2026.",
  },
  {
    label: "Kampuhan Kontra Pax Silica",
    location: "UP Diliman, Metro Manila · November 2026",
    description:
      "Around 200 Ayta from Tarlac traveled to Metro Manila and joined a protest camp at UP Diliman. Organizers said the camp drew up to 1,000 participants — Indigenous peoples, students, workers, farmers, and human rights advocates. KATRIBU called it one of the largest Indigenous-led mobilizations in recent years.",
  },
  {
    label: "ASEAN Summit Protests",
    location: "Liwasang Bonifacio, Manila · 16 November 2026",
    description:
      "On the opening day of the 49th ASEAN Summit, Ayta, Igorot, Mangyan, and Molbog peoples joined human rights groups at Liwasang Bonifacio. BAYAN's \"Trump Out\" campaign ran alongside the anti-Pax Silica mobilization. Over 300 protesters were arrested on the first day across Manila and Muntinlupa.",
  },
  {
    label: "Baguio City",
    location: "Igorot Park, Baguio · 16 November 2026",
    description:
      "Indigenous groups and students gathered at Igorot Park to protest Pax Silica and condemn the dispersal and arrests of protest caravan participants the day before. Groups also raised concerns about the initiative's potential impact on mineral-rich areas in the Cordillera.",
  },
];

const organizations = [
  {
    name: "Karapatan",
    full: "Alliance for the Advancement of People's Rights",
    role: "Documents extrajudicial killings, provides legal support to victim families, and organizes protest actions.",
  },
  {
    name: "KATRIBU",
    full: "National alliance of Indigenous peoples' organizations",
    role: "Led the anti-Pax Silica mobilizations. Documents harassment of Indigenous activists and defends ancestral domain rights nationwide.",
  },
  {
    name: "Gabriela Women's Party",
    full: "National Alliance of Women",
    role: "Women's rights group that has consistently mobilized for EJK victims and pushed for accountability legislation.",
  },
  {
    name: "BAYAN",
    full: "Bagong Alyansang Makabayan",
    role: "Broad people's coalition that organizes protest actions at Mendiola and around the country.",
  },
  {
    name: "No To Pax Silica Network",
    full: "Coalition against the Pax Silica initiative",
    role: "Formed in Quezon City to coordinate opposition to the tech hub. Brings together Indigenous, farming, environmental, and sovereignty groups.",
  },
  {
    name: "Rise Up for Life and Rights",
    full: "Coalition of EJK victim families",
    role: "Documents cases, supports families in legal proceedings, and advocates for justice for drug-war victims.",
  },
  {
    name: "Coalition Youth Against Kurakot",
    full: "YAK — student and youth coalition",
    role: "Formed to mobilize students and young people against the flood-control scandal and infrastructure corruption.",
  },
  {
    name: "IBON Foundation",
    full: "Independent research and advocacy",
    role: "Publishes data and analysis on poverty, inflation, and economic conditions that give context to government policy failures.",
  },
];

const sources = [
  {
    title: "SC affirms murder conviction of police officers in Kian delos Santos case",
    publisher: "Supreme Court of the Philippines",
    date: "22 December 2025",
    href: "https://sc.judiciary.gov.ph/sc-affirms-murder-conviction-of-police-officers-in-kian-delos-santos-case",
  },
  {
    title: "Supreme Court: Caloocan cops murdered Kian delos Santos in Duterte-era drug war",
    publisher: "Rappler",
    date: "22 December 2025",
    href: "https://www.rappler.com/philippines/supreme-court-decision-upholds-murder-conviction-cops-killed-kian-delos-santos",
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
    title: "Maria Ressa – Facts",
    publisher: "Nobel Prize",
    date: "2021",
    href: "https://www.nobelprize.org/prizes/peace/2021/ressa/facts/",
  },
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
    title: "Court convicts ex-cop for teenager killings linked to Duterte drug war",
    publisher: "Rappler",
    date: "13 March 2023",
    href: "https://www.rappler.com/philippines/navotas-court-decision-cop-arnaiz-de-guzman-killings",
  },
  {
    title: "Residents say Philippines' Pax Silica Hub will force them off their ancestral land",
    publisher: "Radio Free Asia",
    date: "22 September 2026",
    href: "https://rfa.org/english/southchinasea/2026/09/22/aeta-philippines-pax-silica-tech-hub/",
  },
  {
    title: "Philippines: US Tech Hub to Displace Hundreds",
    publisher: "Human Rights Watch",
    date: "16 November 2026",
    href: "https://www.hrw.org/news/2026/11/16/philippines-us-tech-hub-to-displace-hundreds",
  },
  {
    title: "Aeta community in Capas, Tarlac in limbo over Pax Silica hub",
    publisher: "GMA News",
    date: "2026",
    href: "https://www.gmanetwork.com/news/topstories/nation/1003201/aeta-community-in-capas-tarlac-in-limbo-over-pax-silica-hub/story/",
  },
  {
    title: "Groups condemn alleged harassment of Ayta leader over anti-Pax Silica protest",
    publisher: "Philstar",
    date: "21 November 2026",
    href: "https://www.philstar.com/nation/2026/11/21/2571697/groups-condemn-alleged-harassment-ayta-leader-over-anti-pax-silica-protest",
  },
  {
    title: "Ayta groups join UP protest camp against Pax Silica",
    publisher: "Manila Bulletin",
    date: "14 November 2026",
    href: "https://tempo.mb.com.ph/2026/11/14/ayta-groups-join-up-protest-camp-against-pax-silica/",
  },
  {
    title: "Groups hold anti-Pax Silica protest in Angeles City",
    publisher: "Inquirer",
    date: "2026",
    href: "https://newsinfo.inquirer.net/2303644/groups-hold-anti-pax-silica-protest-in-angeles-city",
  },
];

export default function VoicesPage() {
  return (
    <main className="relative flex flex-1 flex-col">
      <article className="mx-auto w-full max-w-[1320px] px-6 md:px-10">

        {/* Header */}
        <header className="border-b border-white/[0.08] pb-16 pt-20 md:pb-24 md:pt-28">
          <p className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-foreground/45">
            <span aria-hidden className="h-px w-7 bg-foreground/30" />
            Voices we must remember
          </p>

          <h1 className="mt-7 max-w-5xl text-balance text-[clamp(2.9rem,7vw,92px)] font-bold leading-[0.94] tracking-[-0.045em] text-foreground">
            They spoke. They marched. They refused to forget.
          </h1>

          <div className="mt-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end md:gap-16">
            <p className="max-w-2xl text-lg leading-relaxed text-foreground/65 md:text-xl">
              Behind every statistic is a name. Behind every name is a family
              that showed up — to hearings, to marches, to press conferences —
              long after the cameras left. These are some of the people who have
              refused to let accountability die.
            </p>
            <p className="text-[10px] font-medium uppercase leading-relaxed tracking-[0.16em] text-foreground/35 md:text-right">
              Updated 13 December 2026
              <br />
              <span className="text-foreground/55">
                Drug war · Pax Silica · Flood control · Inflation
              </span>
            </p>
          </div>
        </header>

        {/* Hero image */}
        <figure className="border-b border-white/[0.08] py-10 md:py-14">
          <div className="relative aspect-[16/7] overflow-hidden border border-white/[0.08] bg-white/[0.03]">
            <Image
              src="/issues/drug-war/02-protest-against-oplan-tokhang-remembering-victims.jpg"
              alt="Protest mobilization against Oplan Tokhang, remembering drug-war victims."
              fill
              sizes="1320px"
              className="object-cover grayscale"
              priority
            />
          </div>
          <figcaption className="mt-3 flex flex-col gap-2 text-[10px] leading-relaxed text-foreground/35 sm:flex-row sm:items-start sm:justify-between">
            <span className="max-w-2xl">
              Protest mobilization against Oplan Tokhang, remembering drug-war victims.
            </span>
            <span className="shrink-0 uppercase tracking-[0.14em]">
              Public domain
            </span>
          </figcaption>
        </figure>

        {/* Families of victims */}
        <section
          aria-labelledby="families"
          className="border-b border-white/[0.08] py-16 md:py-24"
        >
          <p className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-foreground/45">
            <span aria-hidden className="h-px w-7 bg-foreground/30" />
            Families of victims
          </p>

          <h2
            id="families"
            className="mt-8 max-w-4xl text-balance text-[clamp(2rem,4.5vw,56px)] font-bold leading-[1.02] tracking-[-0.035em] text-foreground"
          >
            They were there when no one else was.
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground/55 md:text-lg">
            Families of drug-war victims have attended hearings for years —
            sometimes a decade — in cases that most Filipinos have already
            forgotten. Their presence is itself an act of witness.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {families.map((voice) => (
              <article
                key={voice.name}
                className="flex flex-col border border-white/[0.08] bg-white/[0.015] p-6 md:p-8"
              >
                <p className="text-[10px] uppercase tracking-[0.16em] text-foreground/35">
                  {voice.period}
                </p>
                <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-foreground">
                  {voice.name}
                </h3>
                <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-foreground/40">
                  {voice.role}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-foreground/60">
                  {voice.story}
                </p>
                <p className="mt-5 border-t border-white/[0.08] pt-5 text-sm leading-relaxed text-foreground/55">
                  <span className="text-foreground/35">Now: </span>
                  {voice.status}
                </p>
                {voice.sources.length > 0 && (
                  <p className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-[10px] uppercase tracking-[0.14em] text-foreground/30">
                    {voice.sources.map((source) => (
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
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Advocates */}
        <section
          aria-labelledby="advocates"
          className="border-b border-white/[0.08] py-16 md:py-24"
        >
          <p className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-foreground/45">
            <span aria-hidden className="h-px w-7 bg-foreground/30" />
            Advocates &amp; witnesses
          </p>

          <h2
            id="advocates"
            className="mt-8 max-w-4xl text-balance text-[clamp(2rem,4.5vw,56px)] font-bold leading-[1.02] tracking-[-0.035em] text-foreground"
          >
            Some spoke at great personal cost.
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground/55 md:text-lg">
            Senators were jailed. Bishops were threatened. Journalists were
            prosecuted. Investigators were dismissed as political. Many spoke
            anyway.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {advocates.map((voice) => (
              <article
                key={voice.name}
                className="flex flex-col border border-white/[0.08] bg-white/[0.015]"
              >
                {"image" in voice && voice.image && (
                  <div className="relative aspect-[16/9] overflow-hidden border-b border-white/[0.08]">
                    <Image
                      src={voice.image.src}
                      alt={voice.image.alt}
                      fill
                      sizes="(max-width: 767px) 100vw, 50vw"
                      className="object-cover grayscale"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6 md:p-8">
                <p className="text-[10px] uppercase tracking-[0.16em] text-foreground/35">
                  {voice.period}
                </p>
                <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-foreground">
                  {voice.name}
                </h3>
                <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-foreground/40">
                  {voice.role}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-foreground/60">
                  {voice.story}
                </p>
                <p className="mt-5 border-t border-white/[0.08] pt-5 text-sm leading-relaxed text-foreground/55">
                  <span className="text-foreground/35">Now: </span>
                  {voice.status}
                </p>
                {voice.sources.length > 0 && (
                  <p className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-[10px] uppercase tracking-[0.14em] text-foreground/30">
                    {voice.sources.map((source) => (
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
                )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Indigenous voices — Pax Silica */}
        <section
          aria-labelledby="indigenous"
          className="border-b border-white/[0.08] py-16 md:py-24"
        >
          <p className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-foreground/45">
            <span aria-hidden className="h-px w-7 bg-foreground/30" />
            Indigenous voices &middot; Pax Silica
          </p>

          <h2
            id="indigenous"
            className="mt-8 max-w-4xl text-balance text-[clamp(2rem,4.5vw,56px)] font-bold leading-[1.02] tracking-[-0.035em] text-foreground"
          >
            Their land was at stake. They showed up anyway.
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground/55 md:text-lg">
            Pax Silica is a US-led initiative to secure global supply chains for
            semiconductors and critical minerals. The Philippines joined in April
            2026. Its planned hub — a 1,620-hectare site in New Clark City,
            Tarlac — overlaps land that Aeta communities have been trying to
            have recognized as ancestral domain since the 1980s. Hundreds of
            families and farmers say they were not consulted.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {indigenousVoices.map((voice) => (
              <article
                key={voice.name}
                className="flex flex-col border border-white/[0.08] bg-white/[0.015] p-6 md:p-8"
              >
                <p className="text-[10px] uppercase tracking-[0.16em] text-foreground/35">
                  {voice.period}
                </p>
                <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-foreground">
                  {voice.name}
                </h3>
                <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-foreground/40">
                  {voice.role}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-foreground/60">
                  {voice.story}
                </p>
                <p className="mt-5 border-t border-white/[0.08] pt-5 text-sm leading-relaxed text-foreground/55">
                  <span className="text-foreground/35">Status: </span>
                  {voice.status}
                </p>
                {voice.sources.length > 0 && (
                  <p className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-[10px] uppercase tracking-[0.14em] text-foreground/30">
                    {voice.sources.map((source) => (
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
                )}
              </article>
            ))}
          </div>

          <p className="mt-8 max-w-3xl text-[10px] leading-relaxed text-foreground/30">
            The government says the site is public land and the project will not
            affect ancestral domains. Aeta communities and their advocates
            contest this. Human Rights Watch reported in November 2026 that BCDA
            letters told Sapang Kawayan residents their land would be affected by
            New Clark City without naming the Pax Silica initiative. All parties
            are presumed to have acted in good faith pending any judicial
            resolution.
          </p>
        </section>

        {/* The rallies */}
        <section
          aria-labelledby="the-rallies"
          className="border-b border-white/[0.08] py-16 md:py-24"
        >
          <p className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-foreground/45">
            <span aria-hidden className="h-px w-7 bg-foreground/30" />
            The rallies
          </p>

          <h2
            id="the-rallies"
            className="mt-8 max-w-4xl text-balance text-[clamp(2rem,4.5vw,56px)] font-bold leading-[1.02] tracking-[-0.035em] text-foreground"
          >
            When words were not enough, they marched.
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground/55 md:text-lg">
            Protest has been continuous since 2016. Families, students, church
            groups, and human rights organizations have held marches at Mendiola
            and across the country — year after year — keeping these issues
            visible when political attention moved on.
          </p>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {rallies.map((rally) => (
              <figure key={rally.label}>
                <div className="relative aspect-[4/3] overflow-hidden border border-white/[0.08] bg-white/[0.03]">
                  <Image
                    src={rally.image.src}
                    alt={rally.image.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className="object-cover grayscale transition-[filter] duration-300 hover:grayscale-0"
                  />
                </div>
                <figcaption className="mt-4">
                  <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-foreground/45">
                    {rally.label}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-foreground/30">
                    {rally.location}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/55">
                    {rally.description}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          <p className="mt-10 max-w-3xl text-[10px] leading-relaxed text-foreground/30">
            Protest photographs from the project&apos;s public-domain archive. All
            subjects depicted are presumed to be exercising their constitutional
            right to peaceful assembly.
          </p>
        </section>

        {/* Pax Silica rallies */}
        <section
          aria-labelledby="pax-silica-rallies"
          className="border-b border-white/[0.08] py-16 md:py-24"
        >
          <p className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-foreground/45">
            <span aria-hidden className="h-px w-7 bg-foreground/30" />
            Anti-Pax Silica protests &middot; 2026
          </p>

          <h2
            id="pax-silica-rallies"
            className="mt-8 max-w-4xl text-balance text-[clamp(2rem,4.5vw,56px)] font-bold leading-[1.02] tracking-[-0.035em] text-foreground"
          >
            From Tarlac to The Hague of Asia.
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground/55 md:text-lg">
            From September through November 2026, protests against the Pax
            Silica initiative spread from the project site in Tarlac to Metro
            Manila and Baguio City. Ayta, Igorot, Mangyan, and Molbog peoples
            marched alongside students, farmers, and human rights groups. It was
            one of the most sustained Indigenous-led protest movements in recent
            Philippine history.
          </p>

          <dl className="mt-12 grid gap-6 md:grid-cols-2">
            {paxSilicaRallies.map((rally) => (
              <div
                key={rally.label}
                className="border border-white/[0.08] bg-white/[0.015] p-6 md:p-8"
              >
                <dt>
                  <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-foreground/45">
                    {rally.label}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-foreground/30">
                    {rally.location}
                  </p>
                </dt>
                <dd className="mt-4 text-sm leading-relaxed text-foreground/60">
                  {rally.description}
                </dd>
              </div>
            ))}
          </dl>

          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-white/[0.08] pt-8 sm:grid-cols-4">
            <div>
              <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-foreground/40">
                Arrested (Nov. 15–16)
              </dt>
              <dd className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-4xl">
                300+
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-foreground/40">
                Peoples represented
              </dt>
              <dd className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-4xl">
                4+
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-foreground/40">
                Hub site (hectares)
              </dt>
              <dd className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-4xl">
                1,620
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-foreground/40">
                Convictions
              </dt>
              <dd className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-foreground md:text-4xl">
                0
              </dd>
            </div>
          </dl>

          <p className="mt-8 max-w-3xl text-[10px] leading-relaxed text-foreground/30">
            Arrest figures from BAYAN as reported by Inquirer, 16 November 2026.
            Hub size from BCDA and ISEAS. The peoples listed (Ayta, Igorot,
            Mangyan, Molbog) are those reported by rights groups as attending
            the Manila ASEAN protests. Sources:{" "}
            <a
              href="https://newsinfo.inquirer.net/2303644/groups-hold-anti-pax-silica-protest-in-angeles-city"
              target="_blank"
              rel="noreferrer"
              className="underline decoration-foreground/20 underline-offset-2 transition-colors hover:text-foreground"
            >
              Inquirer
            </a>
            ;{" "}
            <a
              href="https://tempo.mb.com.ph/2026/11/16/bakit-pinagkakait-ang-lansangan-ip-alliance-condemns-arrest-of-anti-pax-silica-protesters/"
              target="_blank"
              rel="noreferrer"
              className="underline decoration-foreground/20 underline-offset-2 transition-colors hover:text-foreground"
            >
              Manila Bulletin
            </a>
            .
          </p>
        </section>

        {/* Organizations */}
        <section
          aria-labelledby="organizations"
          className="grid gap-12 border-b border-white/[0.08] py-16 md:grid-cols-[250px_1fr] md:gap-20 md:py-24"
        >
          <aside className="md:sticky md:top-24 md:self-start">
            <h2
              id="organizations"
              className="text-[10px] font-medium uppercase tracking-[0.2em] text-foreground/45"
            >
              Organizations
            </h2>
            <p className="mt-4 text-[10px] leading-relaxed text-foreground/30">
              Groups that have organized, documented, and kept sustained
              pressure on accountability.
            </p>
          </aside>

          <div>
            <dl className="grid gap-px border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2">
              {organizations.map((org) => (
                <div key={org.name} className="bg-background p-6 md:p-8">
                  <dt className="text-sm font-semibold tracking-[-0.02em] text-foreground">
                    {org.name}
                  </dt>
                  <dd className="mt-1 text-[10px] uppercase tracking-[0.14em] text-foreground/35">
                    {org.full}
                  </dd>
                  <p className="mt-4 text-xs leading-relaxed text-foreground/50">
                    {org.role}
                  </p>
                </div>
              ))}
            </dl>

            <p className="mt-6 max-w-2xl text-[10px] leading-relaxed text-foreground/30">
              These organizations have documented cases, supported families in
              legal proceedings, and organized sustained protest. Their work
              provides much of the public record that exists on these issues.
            </p>
          </div>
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

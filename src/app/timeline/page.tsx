import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "The Forgotten Timeline — Death Is Not the End",
  description:
    "A chronological record of the events that shaped the drug war, the flood-control scandal, and the fight for accountability — from 2009 to 2026.",
};

type Issue = "drug-war" | "flood-control" | "inflation" | "pax-silica";

type Event = {
  date: string;
  issue: Issue;
  headline: string;
  detail: string;
  source?: { label: string; href: string };
};

type Year = {
  year: string;
  context?: string;
  events: Event[];
};

const issueLabel: Record<Issue, string> = {
  "drug-war": "Drug war",
  "flood-control": "Flood control",
  inflation: "Inflation",
  "pax-silica": "Pax Silica",
};

const timeline: Year[] = [
  {
    year: "2009",
    events: [
      {
        date: "26 September",
        issue: "flood-control",
        headline: "Typhoon Ondoy submerges Metro Manila.",
        detail:
          "Tropical Storm Ketsana — called Ondoy locally — dumps a month's worth of rain in six hours. Eighty percent of Metro Manila floods. At least 464 people are killed. The disaster prompts years of government investment in flood-control infrastructure, the same programs later found to be riddled with ghost projects and overpriced contracts.",
        source: {
          label: "NDRRMC",
          href: "https://reliefweb.int/report/philippines/final-report-tropical-storm-ondoy",
        },
      },
    ],
  },
  {
    year: "2016",
    context:
      "Rodrigo Duterte wins the presidential election by a wide margin, promising a war on drugs that he says will kill tens of thousands.",
    events: [
      {
        date: "30 June",
        issue: "drug-war",
        headline: "Duterte is sworn in. The drug war begins the same day.",
        detail:
          "Hours after his inauguration, Duterte orders police to kill drug suspects who resist arrest. The PNP launches Oplan Tokhang — a door-to-door campaign. Within weeks, dozens are dying every night.",
      },
      {
        date: "23 July",
        issue: "drug-war",
        headline: "Michael Siaron is shot dead in Pasay City.",
        detail:
          "Michael, 30, a pedicab driver, is killed by motorcycle-riding gunmen who leave a cardboard sign labeling him a drug pusher. His partner Jennilyn Olayres cradles his body in a photograph that is compared to Michelangelo's Pietà and printed on front pages around the world. No conviction follows.",
        source: {
          label: "Inquirer",
          href: "https://opinion.inquirer.net/96101/the-story-behind-the-viral-photo",
        },
      },
      {
        date: "October",
        issue: "drug-war",
        headline:
          "ICC Prosecutor Fatou Bensouda opens a preliminary examination into the Philippines.",
        detail:
          "The ICC announces it is monitoring the drug war killings. This is the first formal international legal step — not an investigation yet, but a watch.",
      },
      {
        date: "December",
        issue: "drug-war",
        headline:
          "Senator Leila de Lima opens a Senate inquiry into drug war killings.",
        detail:
          "De Lima, a former Secretary of Justice who had previously investigated killings under Duterte in Davao, launches Senate hearings. Duterte publicly calls for her arrest and accuses her of running drugs from prison. Human rights lawyers say the charges are retaliation.",
      },
    ],
  },
  {
    year: "2017",
    events: [
      {
        date: "23 February",
        issue: "drug-war",
        headline:
          "Senator Leila de Lima is arrested on drug charges.",
        detail:
          "De Lima is taken into custody after a Muntinlupa court issues a warrant. She maintains the charges are fabricated to silence her criticism of the drug war. She will remain in detention for more than six years.",
        source: {
          label: "Rappler",
          href: "https://www.rappler.com/philippines/162107-leila-de-lima-arrested",
        },
      },
      {
        date: "16 August",
        issue: "drug-war",
        headline: "Kian Loyd delos Santos, 17, is killed in Caloocan City.",
        detail:
          "Police claim Kian fired first during an anti-drug operation. CCTV footage and witnesses contradict that account. His father says he saw his son dragged by officers before gunshots were heard. The case becomes the most documented drug war killing and leads to the only early criminal conviction.",
        source: {
          label: "SC ruling",
          href: "https://sc.judiciary.gov.ph/sc-affirms-murder-conviction-of-police-officers-in-kian-delos-santos-case",
        },
      },
      {
        date: "August",
        issue: "drug-war",
        headline: "Carl Angelo Arnaiz, 19, disappears with his neighbor Kulot.",
        detail:
          "Carl, a University of the Philippines student, and Reynaldo “Kulot” de Guzman, 14, disappear together in Cainta. Carl's body is found at a Caloocan funeral home days later. Police claim he robbed a taxi driver and fired at officers. An eyewitness says he was handcuffed and kneeling when he was shot.",
      },
      {
        date: "September",
        issue: "drug-war",
        headline:
          "Kulot's body is found floating in a creek 100 kilometres away.",
        detail:
          "The 14-year-old has dozens of stab wounds. Packaging tape is wrapped around his head. He is found in Gapan, Nueva Ecija — far from where he disappeared. Police officer Jefrey Perez is later convicted for both deaths.",
        source: {
          label: "Rappler",
          href: "https://www.rappler.com/philippines/navotas-court-decision-cop-arnaiz-de-guzman-killings",
        },
      },
      {
        date: "September",
        issue: "drug-war",
        headline:
          "The UN Human Rights Council passes a resolution on the Philippines.",
        detail:
          "The Council calls for a comprehensive report on the human rights situation in the Philippines. It is one of the first formal multilateral responses to the drug war.",
      },
    ],
  },
  {
    year: "2018",
    events: [
      {
        date: "8 February",
        issue: "drug-war",
        headline:
          "Duterte announces the Philippines will withdraw from the ICC.",
        detail:
          "Calling the ICC biased and citing a preliminary examination as provocation, Duterte files the withdrawal notice. It takes effect 12 months later. The ICC later rules its jurisdiction over crimes committed while the Philippines was a member remains intact.",
      },
    ],
  },
  {
    year: "2019",
    events: [
      {
        date: "17 March",
        issue: "drug-war",
        headline:
          "The Philippines formally exits the ICC — the first country ever to do so.",
        detail:
          "The withdrawal takes effect. But the ICC rules that crimes committed between 1 November 2011 (when Philippines ratified the Rome Statute) and 17 March 2019 remain within its jurisdiction. The investigation into the drug war continues.",
      },
    ],
  },
  {
    year: "2021",
    context:
      "The ICC moves from examination to full investigation. Senate hearings resume.",
    events: [
      {
        date: "15 September",
        issue: "drug-war",
        headline:
          "ICC Pre-Trial Chamber I authorizes a full investigation into the Philippines.",
        detail:
          "After years of preliminary examination, the ICC formally opens an investigation. The Philippines government says the ICC has no jurisdiction. The investigation continues regardless.",
        source: {
          label: "ICC",
          href: "https://www.icc-cpi.int/philippines",
        },
      },
      {
        date: "September–November",
        issue: "drug-war",
        headline:
          "Senate Blue Ribbon Committee hearings resume; witnesses testify about the Davao Death Squad.",
        detail:
          "Under Senator Richard Gordon, the Senate holds renewed hearings. Edgar Matobato and Arturo Lascañas testify about extra-judicial killings under Duterte when he was mayor of Davao City. Their accounts form part of the later ICC case.",
      },
    ],
  },
  {
    year: "2022",
    context:
      "Marcos wins the presidency. The Ukraine war drives a global inflation surge that the Philippines will feel for years.",
    events: [
      {
        date: "9 May",
        issue: "drug-war",
        headline:
          "Ferdinand Marcos Jr. wins the presidential election. Sara Duterte wins the vice presidency.",
        detail:
          "Marcos wins in a landslide. Critics note that the Marcos-Duterte alliance effectively shields both families from accountability at the domestic level. The ICC investigation, however, continues independently.",
      },
      {
        date: "30 June",
        issue: "drug-war",
        headline:
          "Duterte leaves office. The ICC investigation continues.",
        detail:
          "Rodrigo Duterte's term ends. He had been confident the ICC case would go nowhere. His successor Marcos initially reverses course and cooperates with the ICC — a decision that will lead to Duterte's arrest.",
      },
      {
        date: "Second half",
        issue: "inflation",
        headline:
          "Philippine inflation begins rising sharply after the Ukraine war disrupts global supply chains.",
        detail:
          "Russia’s invasion of Ukraine in February 2022 drives oil and wheat prices to multi-year highs. Philippine inflation — already elevated from post-pandemic supply pressure — accelerates. The effects on food prices, fuel, and transport will be felt hardest by the urban poor.",
      },
    ],
  },
  {
    year: "2023",
    context:
      "Inflation peaks. The government responds with retail price controls. De Lima is released. The first real flood-control oversight begins.",
    events: [
      {
        date: "January",
        issue: "inflation",
        headline:
          "Philippine inflation hits 8.7% — the highest in 14 years.",
        detail:
          "Rice, fish, vegetables, and cooking oil account for the bulk of the spike. The urban poor are hit hardest. The BSP (Bangko Sentral ng Pilipinas) raises interest rates repeatedly through the year. For families who had already lost breadwinners to the drug war, the inflation crisis compounded precarity.",
        source: {
          label: "PSA",
          href: "https://psa.gov.ph/price-indices/cpi-ir",
        },
      },
      {
        date: "August",
        issue: "inflation",
        headline:
          "Marcos declares a Suggested Retail Price of ₱41/kg on well-milled rice.",
        detail:
          "Facing public anger over rice prices reaching ₱60–₱70 per kilo, Marcos imposes an SRP and urges retailers to comply. Critics say the measure does not address structural supply problems and hurts farmers.",
      },
      {
        date: "5 September",
        issue: "inflation",
        headline:
          "Executive Order 39 cuts rice import tariffs from 35% to 10%.",
        detail:
          "The government reduces rice tariffs to bring down prices. Economists warn the move could undercut local rice farmers who cannot compete with cheaper Vietnamese imports. Food security advocates say it trades one crisis for another.",
      },
      {
        date: "13 November",
        issue: "drug-war",
        headline:
          "The Supreme Court orders Leila de Lima’s temporary release.",
        detail:
          "After more than six years in detention, de Lima is freed on bail while her cases continue. Courts have dismissed most of the drug charges against her. She later wins a congressional seat representing the ML Partylist.",
        source: {
          label: "Inquirer",
          href: "https://newsinfo.inquirer.net/1861337/de-lima-freed-on-bail",
        },
      },
      {
        date: "Late year",
        issue: "flood-control",
        headline:
          "COA and investigative reports flag overpriced and ghost flood-control projects worth billions.",
        detail:
          "Commission on Audit reports and media investigations reveal that DPWH flood-control contracts under the Duterte administration included payments for projects that were never built, partially completed, or heavily overpriced. Contractors linked to Zaldy Co and DPWH officials begin appearing in reports.",
      },
    ],
  },
  {
    year: "2024",
    context:
      "Senate investigations into the flood-control scandal intensify. The Marcos-Duterte political split becomes open.",
    events: [
      {
        date: "Early year",
        issue: "flood-control",
        headline:
          "Senate hearings expose the scale of the flood-control scam.",
        detail:
          "Senate investigations — led by Senator Raffy Tulfo and others — hear from contractors, DPWH officials, and whistleblowers. The Ombudsman begins formal investigations. At least ₱10 billion in anomalous projects is identified.",
      },
      {
        date: "October",
        issue: "drug-war",
        headline:
          "Duterte appears before the Senate Blue Ribbon Committee.",
        detail:
          "In a rare appearance before the Senate, Duterte addresses questions about EJK and the drug war. He neither admits to ordering killings nor fully cooperates. The ICC investigation is ongoing.",
        source: {
          label: "GMA News",
          href: "https://www.gmanetwork.com/news/topstories/nation/919155/duterte-senate-blue-ribbon-drug-war-probe/story/",
        },
      },
      {
        date: "Late year",
        issue: "flood-control",
        headline:
          "Ombudsman files first flood-control charges. Zaldy Co named as primary accused.",
        detail:
          "The Office of the Ombudsman files plunder and graft charges in relation to multiple flood-control projects. Zaldy Co, a former Ako Bicol Partylist Representative, is named as the central figure. He disappears before an arrest can be made.",
      },
    ],
  },
  {
    year: "2025",
    context:
      "Duterte is arrested and flown to The Hague. The first ICC warrant for a sitting or former Philippine president is executed.",
    events: [
      {
        date: "6 January",
        issue: "drug-war",
        headline:
          "ICC Pre-Trial Chamber II issues an arrest warrant for Duterte.",
        detail:
          "The warrant is sealed until its execution. It charges Duterte with crimes against humanity in connection with killings carried out as part of the drug war between 2011 and 2019.",
        source: {
          label: "ICC",
          href: "https://www.icc-cpi.int/philippines/duterte",
        },
      },
      {
        date: "11–12 March",
        issue: "drug-war",
        headline:
          "Duterte is arrested in Manila and transferred to ICC custody.",
        detail:
          "He is taken from his home in a predawn operation and transported to Villamor Air Base with former Executive Secretary Salvador Medialdea. Within hours, he is on a plane to The Hague. He is the first former Philippine president ever brought before an international criminal court.",
        source: {
          label: "ICC",
          href: "https://www.icc-cpi.int/news/rodrigo-roa-duterte-surrendered-icc-custody",
        },
      },
      {
        date: "April",
        issue: "pax-silica",
        headline:
          "The Philippines signs on to the Pax Silica semiconductor hub initiative.",
        detail:
          "Manila joins a US-led supply chain initiative. A 1,620-hectare hub is announced for New Clark City in Tarlac. Aeta communities in Capas and surrounding barangays say the site overlaps their ancestral domain — land they have claimed since before the American colonial period.",
        source: {
          label: "RFA",
          href: "https://rfa.org/english/southchinasea/2026/09/22/aeta-philippines-pax-silica-tech-hub/",
        },
      },
      {
        date: "November",
        issue: "flood-control",
        headline:
          "Zaldy Co charged with plunder and graft. He remains a fugitive.",
        detail:
          "The Sandiganbayan receives the first batch of flood-control plunder cases. Co, now at large, is accused of conspiring with DPWH officials to overcharge and fabricate projects. His co-accused in a separate ₱77-million case plead not guilty in September 2026.",
      },
      {
        date: "22 December",
        issue: "drug-war",
        headline:
          "The Supreme Court affirms the murder conviction of Kian delos Santos’ killers.",
        detail:
          "Eight years after Kian was killed, the SC's ruling is final. Three Caloocan police officers are convicted. The court orders ₱275,000 in damages. Human rights groups call it a landmark — but note that it is one of only five drug-war cases that have ever produced a conviction.",
        source: {
          label: "Supreme Court",
          href: "https://sc.judiciary.gov.ph/sc-affirms-murder-conviction-of-police-officers-in-kian-delos-santos-case",
        },
      },
    ],
  },
  {
    year: "2026",
    context:
      "The ICC trial opens. Flood-control cases reach arraignment. Anti-Pax Silica protests spread across the country.",
    events: [
      {
        date: "16 January",
        issue: "flood-control",
        headline:
          "Former Senator Bong Revilla charged with graft over a Bulacan project.",
        detail:
          "The Ombudsman charges Revilla with graft and malversation over a ₱92.8-million Bulacan flood-control contract. He is arraigned on 17 February 2026 when the Sandiganbayan enters a not-guilty plea on his behalf.",
        source: {
          label: "Philstar",
          href: "https://www.philstar.com/headlines/2026/02/17/2508526/sandiganbayan-enters-not-guilty-plea-revilla",
        },
      },
      {
        date: "23 April",
        issue: "drug-war",
        headline:
          "ICC Pre-Trial Chamber I confirms three counts of crimes against humanity against Duterte.",
        detail:
          "After reviewing prosecution evidence, the Chamber finds substantial grounds to believe Duterte is criminally responsible for murder and attempted murder as an indirect co-perpetrator. The case proceeds to full trial.",
        source: {
          label: "ICC",
          href: "https://www.icc-cpi.int/news/situation-philippines-icc-pre-trial-chamber-i-confirms-charges-against-rodrigo-roa-duterte",
        },
      },
      {
        date: "21 April",
        issue: "drug-war",
        headline:
          "Court of Appeals affirms the torture conviction of the cop who killed Arnaiz and Kulot.",
        detail:
          "The CA upholds dismissed officer Jefrey Perez’s torture conviction in relation to Carl Angelo Arnaiz. Combined with his murder convictions, he is one of the nine officers total ever convicted for drug-war killings.",
        source: {
          label: "Inquirer",
          href: "https://newsinfo.inquirer.net/2054409/ca-affirms-drug-war-cops-conviction-in-teens-killing",
        },
      },
      {
        date: "28 May",
        issue: "flood-control",
        headline:
          "Senator Jinggoy Estrada charged with plunder and two counts of graft.",
        detail:
          "The Ombudsman charges Estrada in connection with ₱573 million in anomalous flood-control projects. It is the largest case yet in terms of a sitting elected official.",
        source: {
          label: "GMA News",
          href: "https://www.gmanetwork.com/news/topstories/nation/989298/jinggoy-estrada-plunder-graft-flood-control-projects/story/",
        },
      },
      {
        date: "1 June",
        issue: "flood-control",
        headline:
          "Estrada is arrested — the highest-ranking sitting official arrested in the scandal.",
        detail:
          "Estrada surrenders to authorities and is booked at Camp Crame. He refuses to enter a plea at his arraignment on June 4. The Sandiganbayan enters a not-guilty plea on his behalf.",
        source: {
          label: "GMA News",
          href: "https://www.gmanetwork.com/news/topstories/nation/989855/live-updates-jinggoy-estrada-in-detention-for-alleged-plunder/story/",
        },
      },
      {
        date: "11 September",
        issue: "pax-silica",
        headline:
          "First major anti-Pax Silica protest in Angeles City. Aeta groups speak out.",
        detail:
          "Hundreds rally in Angeles City, Pampanga. Aeta community leaders from Sitio Sapang Kawayan in Capas, Tarlac, say the planned hub will displace communities that have farmed the land for generations. Petronila Muñoz, an Aeta chieftain, says her people were not consulted.",
        source: {
          label: "Inquirer",
          href: "https://newsinfo.inquirer.net/2303644/groups-hold-anti-pax-silica-protest-in-angeles-city",
        },
      },
      {
        date: "November",
        issue: "pax-silica",
        headline:
          "Protest camp opens at UP Diliman. Ayta groups join urban student activists.",
        detail:
          "A multi-week protest camp is set up at the University of the Philippines Diliman campus. Indigenous peoples' groups, including Ayta communities, travel to Manila to join students and urban poor organisations. Military personnel question one Ayta leader near the camp, drawing condemnation from rights groups.",
        source: {
          label: "Manila Bulletin",
          href: "https://tempo.mb.com.ph/2026/11/14/ayta-groups-join-up-protest-camp-against-pax-silica/",
        },
      },
      {
        date: "16 November",
        issue: "pax-silica",
        headline:
          "ASEAN Summit protests in Manila. 300+ arrested. Igorot elders march in Baguio.",
        detail:
          "On the sidelines of the ASEAN Summit, thousands gather at Liwasang Bonifacio. Police arrest more than 300 protesters. At the same time, Igorot elders, Mangyan, and Molbog representatives march in Baguio’s Igorot Park, calling the Pax Silica hub “modern colonialism.” Human Rights Watch documents the mass arrests.",
        source: {
          label: "HRW",
          href: "https://www.hrw.org/news/2026/11/16/philippines-us-tech-hub-to-displace-hundreds",
        },
      },
      {
        date: "23 November",
        issue: "drug-war",
        headline:
          "Government truth body puts EJK count at 8,320. HRW reports only 9 officers have been convicted.",
        detail:
          "Ten years after the drug war began, official truth-body figures put the death toll at 8,320. Human Rights Watch reports that Philippine courts have convicted only nine police officers across five cases. Thousands of deaths have produced no prosecution at all.",
        source: {
          label: "HRW",
          href: "https://www.hrw.org/news/2026/11/24/philippines-as-icc-tries-duterte-stalled-justice-at-home",
        },
      },
      {
        date: "30 November",
        issue: "drug-war",
        headline:
          "Duterte’s ICC trial opens. He pleads not guilty.",
        detail:
          "The trial begins at the ICC in The Hague. It is the first time a former head of state from Southeast Asia has stood trial at an international court. Duterte enters a plea of not guilty to three counts of crimes against humanity. The prosecution says it expects to call approximately 100 witnesses.",
        source: {
          label: "ICC",
          href: "https://www.icc-cpi.int/news/duterte-trial-opens-international-criminal-court",
        },
      },
      {
        date: "3 December",
        issue: "drug-war",
        headline:
          "Maria Ressa testifies as an expert witness at the ICC.",
        detail:
          "The Nobel Peace Prize laureate and Rappler founder gives expert testimony on the information environment that enabled the drug war — the disinformation, the social media manipulation, and the silencing of journalists who tried to document the killings.",
        source: {
          label: "Rappler",
          href: "https://www.rappler.com/philippines/maria-ressa-testifies-icc-duterte-trial/",
        },
      },
      {
        date: "10 December",
        issue: "drug-war",
        headline:
          "ICC hearings adjourn for the year. Next hearing: 12 January 2027.",
        detail:
          "After nine hearing days and five prosecution witnesses, judges adjourn the trial. The prosecution’s case is expected to run well into 2027. A verdict is not expected before 2028. Families of victims watch from The Hague and from Manila.",
        source: {
          label: "Philstar",
          href: "https://www.philstar.com/headlines/2026/12/10/2576049/duterte-icc-trial-breaks-year-hearings-resume-january-12",
        },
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
    title: "Philippines: As ICC Tries Duterte, Stalled Justice at Home",
    publisher: "Human Rights Watch",
    date: "24 November 2026",
    href: "https://www.hrw.org/news/2026/11/24/philippines-as-icc-tries-duterte-stalled-justice-at-home",
  },
  {
    title: "SC affirms murder conviction of police officers in Kian delos Santos case",
    publisher: "Supreme Court of the Philippines",
    date: "22 December 2025",
    href: "https://sc.judiciary.gov.ph/sc-affirms-murder-conviction-of-police-officers-in-kian-delos-santos-case",
  },
  {
    title: "Situation in the Philippines: ICC Pre-Trial Chamber I confirms charges against Rodrigo Roa Duterte",
    publisher: "ICC",
    date: "23 April 2026",
    href: "https://www.icc-cpi.int/news/situation-philippines-icc-pre-trial-chamber-i-confirms-charges-against-rodrigo-roa-duterte",
  },
  {
    title: "Residents say Philippines’ Pax Silica Hub will force them off their ancestral land",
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
    title: "Sandiganbayan enters not-guilty plea for Revilla",
    publisher: "Philstar",
    date: "17 February 2026",
    href: "https://www.philstar.com/headlines/2026/02/17/2508526/sandiganbayan-enters-not-guilty-plea-revilla",
  },
  {
    title: "Groups hold anti-Pax Silica protest in Angeles City",
    publisher: "Inquirer",
    date: "11 September 2026",
    href: "https://newsinfo.inquirer.net/2303644/groups-hold-anti-pax-silica-protest-in-angeles-city",
  },
  {
    title: "Ayta groups join UP protest camp against Pax Silica",
    publisher: "Manila Bulletin",
    date: "14 November 2026",
    href: "https://tempo.mb.com.ph/2026/11/14/ayta-groups-join-up-protest-camp-against-pax-silica/",
  },
  {
    title: "Duterte ICC trial breaks for the year; hearings resume January 12",
    publisher: "Philstar",
    date: "10 December 2026",
    href: "https://www.philstar.com/headlines/2026/12/10/2576049/duterte-icc-trial-breaks-year-hearings-resume-january-12",
  },
];

export default function TimelinePage() {
  return (
    <main className="relative flex flex-1 flex-col">
      <article className="mx-auto w-full max-w-[1320px] px-6 md:px-10">

        {/* Header */}
        <header className="border-b border-white/[0.08] pb-16 pt-20 md:pb-24 md:pt-28">
          <p className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-foreground/45">
            <span aria-hidden className="h-px w-7 bg-foreground/30" />
            The forgotten timeline
          </p>

          <h1 className="mt-7 max-w-5xl text-balance text-[clamp(2.9rem,7vw,92px)] font-bold leading-[0.94] tracking-[-0.045em] text-foreground">
            What happened, and when, and what was done about it.
          </h1>

          <div className="mt-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end md:gap-16">
            <p className="max-w-2xl text-lg leading-relaxed text-foreground/65 md:text-xl">
              A chronological record of the events that shaped the drug war, the
              flood-control scandal, the inflation crisis, and the fight for
              indigenous land rights. From Typhoon Ondoy in 2009 to the ICC
              trial in 2026.
            </p>
            <div className="text-[10px] font-medium uppercase leading-relaxed tracking-[0.16em] text-foreground/35 md:text-right">
              <p>Updated 13 December 2026</p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 md:justify-end">
                {(Object.keys(issueLabel) as Issue[]).map((key) => (
                  <span key={key} className="flex items-center gap-2">
                    <span
                      aria-hidden
                      className={
                        key === "drug-war"
                          ? "h-1.5 w-1.5 rounded-full bg-[#E11D2E]"
                          : "h-1.5 w-1.5 rounded-full bg-foreground/40"
                      }
                    />
                    {issueLabel[key]}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </header>

        {/* Timeline */}
        <div className="py-16 md:py-24">
          {timeline.map((block) => (
            <section
              key={block.year}
              aria-labelledby={`year-${block.year}`}
              className="border-b border-white/[0.08] pb-16 md:pb-24"
            >
              <div className="mt-16 grid gap-10 first:mt-0 md:grid-cols-[160px_1fr] md:gap-16">
                {/* Year label */}
                <div className="md:sticky md:top-24 md:self-start">
                  <h2
                    id={`year-${block.year}`}
                    className="text-[clamp(2rem,4vw,3.5rem)] font-bold leading-none tracking-[-0.045em] text-foreground/20"
                  >
                    {block.year}
                  </h2>
                  {block.context && (
                    <p className="mt-4 text-[10px] leading-relaxed text-foreground/35">
                      {block.context}
                    </p>
                  )}
                </div>

                {/* Events */}
                <ol className="grid gap-px border border-white/[0.08] bg-white/[0.08]">
                  {block.events.map((event, i) => (
                    <li
                      key={i}
                      className="bg-background p-6 md:p-8"
                    >
                      <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
                        <span className="text-[10px] uppercase tracking-[0.16em] text-foreground/35">
                          {event.date}
                        </span>
                        <span
                          className={`flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] ${
                            event.issue === "drug-war"
                              ? "text-[#E11D2E]"
                              : "text-foreground/40"
                          }`}
                        >
                          <span
                            aria-hidden
                            className={`h-1 w-1 rounded-full ${
                              event.issue === "drug-war"
                                ? "bg-[#E11D2E]"
                                : "bg-foreground/40"
                            }`}
                          />
                          {issueLabel[event.issue]}
                        </span>
                      </div>

                      <h3 className="mt-3 text-base font-semibold leading-snug tracking-[-0.02em] text-foreground md:text-lg">
                        {event.headline}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-foreground/55">
                        {event.detail}
                      </p>

                      {event.source && (
                        <a
                          href={event.source.href}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-4 inline-flex text-[10px] uppercase tracking-[0.14em] text-foreground/35 underline decoration-foreground/15 underline-offset-2 transition-colors hover:text-foreground"
                        >
                          Source: {event.source.label} &#8599;
                        </a>
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          ))}
        </div>

        {/* Closing note */}
        <div className="border-b border-white/[0.08] pb-16 md:pb-24">
          <p className="max-w-3xl text-base leading-relaxed text-foreground/50 md:text-lg">
            The timeline does not end here. The ICC trial continues. The
            flood-control cases are at the arraignment or early trial stage —
            none has produced a conviction. Anti-Pax Silica protests are
            ongoing. And for thousands of families who lost someone in the
            drug war, there has been no case, no charge, no trial.
          </p>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-foreground/50 md:text-lg">
            This record will be updated as cases move forward.
          </p>
        </div>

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
              Reporting and official documents used on this page. Where no
              source link appears on an individual event, the event draws on
              the sources listed here.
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
                href="/justice"
                className="text-foreground/55 transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
              >
                Justice tracker &#8594;
              </Link>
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

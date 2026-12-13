import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "The Forgotten Timeline — Death Is Not the End",
  description:
    "A chronological record of the events that shaped the drug war, the flood-control scandal, and the fight for accountability — most recent first.",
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
    year: "2026",
    context:
      "The ICC trial opens in The Hague. Flood-control cases reach arraignment. Anti-Pax Silica protests spread from Tarlac to Baguio to Manila. As of December 2026, no flood-control case has produced a conviction, and thousands of drug-war killings remain unprosecuted.",
    events: [
      {
        date: "10 December",
        issue: "drug-war",
        headline:
          "ICC hearings adjourn for the year. Resumption set for 12 January 2027.",
        detail:
          "After nine hearing days and five prosecution witnesses — including Maria Ressa — Presiding Judge Bertram Schmitt adjourns the trial until the new year. The prosecution says it expects to call approximately 100 witnesses in total. A verdict is not expected before 2028. Families of victims who had travelled to The Hague return home without a resolution, as they have every year since 2016.",
        source: {
          label: "Philstar",
          href: "https://www.philstar.com/headlines/2026/12/10/2576049/duterte-icc-trial-breaks-year-hearings-resume-january-12",
        },
      },
      {
        date: "3 December",
        issue: "drug-war",
        headline:
          "Maria Ressa testifies as an expert witness at the ICC.",
        detail:
          "The Nobel Peace Prize laureate and Rappler founder gives expert testimony on the information environment that surrounded the drug war: the state-sponsored disinformation campaigns, the Facebook algorithm manipulation that amplified dehumanising content, and the systematic targeting of journalists who tried to document the killings. Ressa herself was prosecuted for cyberlibel — a charge she says was designed to silence coverage of the drug war. Her testimony directly links the killing of thousands to a deliberate policy of manufactured consent.",
        source: {
          label: "Rappler",
          href: "https://www.rappler.com/philippines/maria-ressa-testifies-icc-duterte-trial/",
        },
      },
      {
        date: "30 November",
        issue: "drug-war",
        headline:
          "Duterte’s ICC trial opens. He pleads not guilty to three counts of crimes against humanity.",
        detail:
          "The trial begins at the International Criminal Court in The Hague. It is the first time a former head of state from Southeast Asia has stood trial at an international court. Duterte, dressed in a blue suit, enters a plea of not guilty to murder and attempted murder as crimes against humanity. His defence team argues the ICC has no jurisdiction. The prosecution’s opening statement describes the drug war as “a war on the poor” carried out through a command structure Duterte built over decades, first in Davao and then as President. Raquel delos Santos — Kian’s mother — is among the families who attend from The Hague.",
        source: {
          label: "ICC",
          href: "https://www.icc-cpi.int/news/duterte-trial-opens-international-criminal-court",
        },
      },
      {
        date: "23–24 November",
        issue: "drug-war",
        headline:
          "Government truth body puts EJK dead at 8,320. HRW: only nine officers ever convicted.",
        detail:
          "Ten years after the drug war began, the Inter-Agency Committee on the Drug War’s truth body releases its final count of 8,320 EJK deaths — a figure that is itself contested by human rights groups, who put the total at 12,000 to 30,000. Human Rights Watch reports in a companion analysis that Philippine courts have convicted only nine police officers across five cases in the entire decade. For the remaining thousands of deaths, there has been no prosecution, no trial, and no charge. Under Marcos, drug-related killings have continued: HRW documents more than 1,100 drug-related deaths during his term.",
        source: {
          label: "HRW",
          href: "https://www.hrw.org/news/2026/11/24/philippines-as-icc-tries-duterte-stalled-justice-at-home",
        },
      },
      {
        date: "21 November",
        issue: "pax-silica",
        headline:
          "Military personnel question Ayta leader Orlino Lahut after he joins the UP protest camp.",
        detail:
          "Orlino Lahut, an Aeta community leader from Barangay Kalawangan in Capas, Tarlac, is questioned by military personnel shortly after returning from the UP Diliman protest encampment against Pax Silica. Rights groups and the Commission on Human Rights condemn the incident as red-tagging — the labelling of civilians as communist sympathisers to justify surveillance and intimidation. Lahut had spoken publicly about his community’s ancestral domain claim, which has not been resolved under the Indigenous Peoples Rights Act. His community has lived in the area since before the establishment of Clark Air Base.",
        source: {
          label: "Philstar",
          href: "https://www.philstar.com/nation/2026/11/21/2571697/groups-condemn-alleged-harassment-ayta-leader-over-anti-pax-silica-protest",
        },
      },
      {
        date: "16 November",
        issue: "pax-silica",
        headline:
          "ASEAN Summit protests in Manila. 300+ arrested. Igorot elders march in Baguio.",
        detail:
          "On the sidelines of the ASEAN Summit held in Manila, thousands gather at Liwasang Bonifacio. Police arrest more than 300 protesters under public order laws. At the same time, in Baguio City, Igorot elders, Mangyan representatives, and Molbog peoples march at Igorot Park, calling the Pax Silica hub “modern colonialism” — a phrase that is widely picked up by international media. Human Rights Watch calls for the immediate release of all those arrested. The Emancipator and other outlets note that indigenous peoples who survived colonial-era land displacement now face a new form of displacement in the name of economic development.",
        source: {
          label: "HRW",
          href: "https://www.hrw.org/news/2026/11/16/philippines-us-tech-hub-to-displace-hundreds",
        },
      },
      {
        date: "14 November",
        issue: "pax-silica",
        headline:
          "Ayta groups join the UP Diliman protest camp. Kampuhan draws indigenous peoples from multiple regions.",
        detail:
          "A multi-week protest encampment — kampuhan — at the University of the Philippines Diliman campus draws together student activists, urban poor organisations, and indigenous peoples including Ayta communities from Tarlac. Orlino Lahut addresses the crowd, describing the lack of Free, Prior, and Informed Consent required under Republic Act 8371 (the Indigenous Peoples Rights Act). The IPRA mandates consultation with indigenous communities before any development project on ancestral domains, but Aeta groups say this process was bypassed when the Pax Silica site was designated.",
        source: {
          label: "Manila Bulletin",
          href: "https://tempo.mb.com.ph/2026/11/14/ayta-groups-join-up-protest-camp-against-pax-silica/",
        },
      },
      {
        date: "4 June",
        issue: "flood-control",
        headline:
          "Estrada refuses to enter a plea. Sandiganbayan enters not-guilty on his behalf.",
        detail:
          "At his arraignment before the Sandiganbayan Fifth Division, Senator Jinggoy Estrada refuses to enter a plea, citing his objections to the charges. The anti-graft court enters a plea of not guilty on his behalf, as it is empowered to do under the Rules of Court. The case enters the pre-trial stage. Estrada remains in detention and continues to challenge the charges.",
        source: {
          label: "Philstar",
          href: "https://www.philstar.com/horoscope/2026/06/05/2532965/sandigan-enters-not-guilty-plea-jinggoy",
        },
      },
      {
        date: "1 June",
        issue: "flood-control",
        headline:
          "Senator Jinggoy Estrada is arrested — the highest-ranking sitting official arrested in the scandal.",
        detail:
          "Estrada surrenders to authorities and is booked at Camp Crame. He is the highest-ranking sitting official to be arrested in connection with the flood-control scandal, and the first sitting senator to be detained since de Lima’s arrest in 2017. His lawyers dispute all charges. Outside the detention facility, supporters hold a vigil; critics note that the Senate itself has been investigating the same scandal its own member is charged in.",
        source: {
          label: "GMA News",
          href: "https://www.gmanetwork.com/news/topstories/nation/989855/live-updates-jinggoy-estrada-in-detention-for-alleged-plunder/story/",
        },
      },
      {
        date: "28 May",
        issue: "flood-control",
        headline:
          "Ombudsman charges Jinggoy Estrada with plunder and two counts of graft over ₱573M in projects.",
        detail:
          "The Office of the Ombudsman files plunder and graft charges against Estrada in connection with anomalous flood-control contracts worth ₱573 million. The resolution says Estrada used his influence as a senator to steer contracts to favoured contractors in exchange for a share of proceeds. It is the largest single case in terms of a sitting official’s direct involvement. Former DPWH Secretary Manuel Bonoan is listed as co-accused but is later dropped from the case.",
        source: {
          label: "GMA News",
          href: "https://www.gmanetwork.com/news/topstories/nation/989298/jinggoy-estrada-plunder-graft-flood-control-projects/story/",
        },
      },
      {
        date: "23 April",
        issue: "drug-war",
        headline:
          "ICC Pre-Trial Chamber I confirms three counts of crimes against humanity against Duterte.",
        detail:
          "After reviewing the prosecution’s evidence in a confirmation hearing, the Chamber unanimously finds substantial grounds to believe Duterte is criminally responsible as an indirect co-perpetrator for murder and attempted murder. The confirmation covers killings carried out during his time as Davao City mayor (2011–2016) and as President (2016–2019). The Chamber rejects defence arguments that the ICC lacks jurisdiction following the Philippines’ withdrawal. The case proceeds to full trial. Duterte is presumed innocent.",
        source: {
          label: "ICC",
          href: "https://www.icc-cpi.int/news/situation-philippines-icc-pre-trial-chamber-i-confirms-charges-against-rodrigo-roa-duterte",
        },
      },
      {
        date: "21 April",
        issue: "drug-war",
        headline:
          "Court of Appeals affirms the torture conviction of the officer who killed Carl Arnaiz and Kulot.",
        detail:
          "The CA upholds dismissed police officer Jefrey Perez’s conviction for torture in relation to the killing of Carl Angelo Arnaiz. Combined with his earlier murder convictions for both Arnaiz and Reynaldo de Guzman, Perez is one of only nine officers in total ever convicted for drug-war killings. For every conviction, hundreds of similar killings have produced no prosecution at all.",
        source: {
          label: "Inquirer",
          href: "https://newsinfo.inquirer.net/2054409/ca-affirms-drug-war-cops-conviction-in-teens-killing",
        },
      },
      {
        date: "April",
        issue: "pax-silica",
        headline:
          "The Philippines formally joins the Pax Silica semiconductor hub initiative at the White House.",
        detail:
          "President Marcos visits Washington and signs on to the US-led Pax Silica initiative, a supply-chain project designed to build semiconductor manufacturing capacity outside China. A 1,620-hectare hub is announced for New Clark City in Tarlac — on land that Aeta communities have farmed for generations. The National Commission on Indigenous Peoples (NCIP) says a Free, Prior, and Informed Consent process is required. Aeta groups say none has taken place. The announcement triggers months of protests.",
        source: {
          label: "RFA",
          href: "https://rfa.org/english/southchinasea/2026/09/22/aeta-philippines-pax-silica-tech-hub/",
        },
      },
      {
        date: "17 February",
        issue: "flood-control",
        headline:
          "Sandiganbayan enters not-guilty plea for Revilla in graft case over Bulacan project.",
        detail:
          "Former Senator Ramon “Bong” Revilla Jr. is arraigned before the Sandiganbayan in connection with a ₱92.8-million Bulacan flood-control contract. The court enters a not-guilty plea on his behalf. Revilla has been here before: he faced plunder charges in the pork barrel scam and was acquitted in 2018. His lawyers say the new charges are similarly fabricated. The case is now pending trial.",
        source: {
          label: "Philstar",
          href: "https://www.philstar.com/headlines/2026/02/17/2508526/sandiganbayan-enters-not-guilty-plea-revilla",
        },
      },
      {
        date: "16 January",
        issue: "flood-control",
        headline:
          "Ombudsman charges Bong Revilla with graft and malversation over a Bulacan flood-control project.",
        detail:
          "The Office of the Ombudsman charges Revilla with one count of graft and malversation over a ₱92.8-million Bulacan River flood-control project certified as completed but allegedly never built or only partially constructed. The charge follows more than a year of Ombudsman investigation triggered by COA findings and Senate testimony. It is one of at least 79 criminal cases filed in connection with the scandal by this point.",
        source: {
          label: "Inquirer",
          href: "https://newsinfo.inquirer.net/2142388/ombudsman-files-cases-before-sandiganbayan",
        },
      },
    ],
  },
  {
    year: "2025",
    context:
      "The year begins with a sealed ICC warrant and ends with the Supreme Court’s most significant drug-war ruling. Duterte is arrested in March. The flood-control scandal produces its first batch of charges.",
    events: [
      {
        date: "22 December",
        issue: "drug-war",
        headline:
          "The Supreme Court affirms the murder convictions of three officers who killed Kian delos Santos.",
        detail:
          "Eight years, four months, and six days after Kian was shot dead in Caloocan, the Supreme Court’s ruling is final. The three officers are convicted of murder and sentenced to reclusion perpetua. The Court orders ₱275,000 in damages payable to Kian’s family. His mother, Raquel delos Santos, who attended every single hearing for eight years and had travelled to The Hague for the ICC opening, calls it a small but necessary victory. Human rights groups note it is only the second EJK case to reach a final Supreme Court verdict, out of thousands of deaths.",
        source: {
          label: "Supreme Court",
          href: "https://sc.judiciary.gov.ph/sc-affirms-murder-conviction-of-police-officers-in-kian-delos-santos-case",
        },
      },
      {
        date: "November",
        issue: "flood-control",
        headline:
          "Zaldy Co charged with plunder. He goes into hiding and remains a fugitive.",
        detail:
          "The Ombudsman files the first batch of plunder and graft charges against Zaldy Co, a former Ako Bicol Partylist Representative identified as the central broker in the flood-control scam. Co is accused of conspiring with DPWH officials to overcharge contracts, certify ghost projects, and divide the proceeds. Phone records and bank documents link him to dozens of contractors and DPWH regional officials. Before an arrest warrant can be served, he disappears. As of December 2026, he remains a fugitive. A separate ₱7.4-billion plunder case names him alongside former House Speaker Martin Romualdez.",
      },
      {
        date: "11–12 March",
        issue: "drug-war",
        headline:
          "Duterte is arrested in a predawn operation and flown to The Hague.",
        detail:
          "Law enforcement agents arrive at Duterte’s home in Davao before dawn. He is transferred to Villamor Air Base in Manila with former Executive Secretary Salvador Medialdea. Within hours, both men are on a government aircraft bound for The Netherlands. Sara Duterte, his daughter and then-Vice President, says she was not informed in advance. The Marcos government, which had reversed the Duterte-era policy of non-cooperation with the ICC, confirms it facilitated the transfer. Crowds gather outside the ICC in The Hague. Thousands in Manila watch the arrest footage on television and their phones.",
        source: {
          label: "ICC",
          href: "https://www.icc-cpi.int/news/rodrigo-roa-duterte-surrendered-icc-custody",
        },
      },
      {
        date: "6 January",
        issue: "drug-war",
        headline:
          "ICC Pre-Trial Chamber II issues a sealed arrest warrant for Duterte.",
        detail:
          "The warrant is issued under seal to prevent Duterte from fleeing or destroying evidence. It charges him with crimes against humanity: murder and attempted murder in connection with the drug war. The existence of a warrant is confirmed only when it is executed in March. It covers killings carried out between 1 November 2011 — when the Philippines ratified the Rome Statute — and 17 March 2019, when the Philippines formally withdrew from the ICC.",
        source: {
          label: "ICC",
          href: "https://www.icc-cpi.int/philippines/duterte",
        },
      },
    ],
  },
  {
    year: "2024",
    context:
      "The Marcos-Duterte political alliance fractures publicly. Senate and House hearings on the flood-control scandal intensify. The Ombudsman begins filing the first formal criminal complaints. Duterte appears before the Senate and faces questions he has never answered under oath.",
    events: [
      {
        date: "October",
        issue: "drug-war",
        headline:
          "Duterte appears before the Senate Blue Ribbon Committee.",
        detail:
          "In a rare appearance, Duterte faces Senate questioning about EJK and the drug war. He neither admits to ordering killings in terms that could be used against him in court nor fully cooperates with the inquiry. Senators present excerpts of his public speeches — including statements that the ICC prosecutors later cite as evidence of criminal intent, such as his remarks that he would “do it again” and that drug dealers had no right to live. The session is broadcast live and watched by millions.",
        source: {
          label: "GMA News",
          href: "https://www.gmanetwork.com/news/topstories/nation/919155/duterte-senate-blue-ribbon-drug-war-probe/story/",
        },
      },
      {
        date: "Mid-year",
        issue: "flood-control",
        headline:
          "Senate hearings expose the architecture of the flood-control scam. Whistleblowers name names.",
        detail:
          "Senate hearings chaired by Senator Raffy Tulfo hear testimony from DPWH contractors, regional engineers, and whistleblowers. The pattern that emerges: contractors were required to give a percentage of contract values to brokers, who in turn funnelled money to officials who approved the projects and signed completion certificates for work never done. Zaldy Co is named as the central broker for Metro Manila and Region 3 projects. At least ₱10.78 billion in anomalous contracts is identified by this stage. The Office of the Ombudsman announces that 209 investigations are active.",
      },
      {
        date: "Early-Mid year",
        issue: "drug-war",
        headline:
          "House quad-committee hearings expand to cover drug-war killings and “ninja cops”.",
        detail:
          "House investigations originally focused on Philippine Offshore Gaming Operators (POGOs) expand to include testimony about the drug war. Former police officials and informants describe “ninja cops” — officers who stole drugs from seized contraband and re-sold them — as part of the same law enforcement culture that produced the EJK killings. The hearings damage the reputation of the Philippine National Police’s anti-drug apparatus and feed into the Senate’s parallel investigations.",
      },
      {
        date: "Early year",
        issue: "flood-control",
        headline:
          "COA and investigative reports published in 2023 trigger formal Ombudsman complaints in 2024.",
        detail:
          "Commission on Audit special audit reports, leaked contractor affidavits, and investigative journalism from Rappler, Inquirer, and PCIJ form the basis of the first formal Ombudsman complaints. The reports document flood-control projects in Metro Manila and Region 3 that were listed as completed in DPWH records but were either never built, structurally defective, or priced at two to five times market rates. Some contracts were awarded to companies with no track record in civil works.",
      },
    ],
  },
  {
    year: "2023",
    context:
      "Philippine inflation peaks at a 14-year high. The government rushes price controls. De Lima is finally freed after six years. The first systematic COA findings on flood-control corruption reach the public.",
    events: [
      {
        date: "Late year",
        issue: "flood-control",
        headline:
          "COA special audit reports flag billions in overpriced and ghost flood-control projects.",
        detail:
          "Commission on Audit reports on DPWH projects in the National Capital Region and Region 3 (Central Luzon) reveal a pattern of overpriced contracts, projects certified as completed with no physical evidence of construction, and payments made to contractors with connections to Zaldy Co. Some river-dredging contracts were paid in full but satellite imagery and field inspections find no corresponding work on the ground. The reports are referred to the Ombudsman, triggering the flood-control investigations that produce criminal charges starting in 2025.",
      },
      {
        date: "13 November",
        issue: "drug-war",
        headline:
          "The Supreme Court orders Leila de Lima’s temporary release after six years and nine months in detention.",
        detail:
          "De Lima walks out of Camp Crame where she has been held since her arrest in February 2017. The Supreme Court grants bail on her two remaining drug charges; courts had already dismissed all other cases against her. Supporters and rights advocates receive her outside the camp. She maintains the charges were fabricated to silence her investigation of the drug war. Within the year, she runs for a partylist seat and wins, returning to Congress as the ML Partylist Representative — continuing her work from inside the institution that once imprisoned her.",
        source: {
          label: "Inquirer",
          href: "https://newsinfo.inquirer.net/1861337/de-lima-freed-on-bail",
        },
      },
      {
        date: "5 September",
        issue: "inflation",
        headline:
          "Executive Order 39 cuts rice import tariffs from 35% to 10%.",
        detail:
          "Facing rice prices of ₱60–₱70 per kilo in public markets, Marcos signs EO 39, reducing the import tariff on rice from 35% to 10%. The order brings in an additional 1.9 million metric tons of imported rice within a year, mostly from Vietnam and Thailand. Retail prices drop in the short term, but the Philippine Rice Industry Roadmap and agricultural groups warn that cheap imports undercut local farmers who cannot compete at that price point. The government’s stated goal of food security through lower prices is contested by those who say it trades consumer welfare for farmer livelihoods.",
      },
      {
        date: "August",
        issue: "inflation",
        headline:
          "Marcos imposes a Suggested Retail Price of ₱41/kg on rice.",
        detail:
          "With well-milled rice selling at up to ₱70 per kilo in some Metro Manila markets — a price the urban poor cannot sustain — Marcos announces an SRP of ₱41. The directive is not legally binding on private retailers and compliance is uneven, particularly outside Metro Manila. Critics point out that the price ceiling does not address the causes of the price spike: low NFA buffer stocks, trader cartels, and poor post-harvest infrastructure. The measure provides temporary relief in some areas but does not resolve the underlying vulnerabilities.",
      },
      {
        date: "January",
        issue: "inflation",
        headline:
          "Philippine inflation peaks at 8.7% — the highest in 14 years.",
        detail:
          "The January 2023 headline inflation figure is the highest since 2008. Rice, cooking oil, fish, and vegetables account for most of the increase. For poor households, where food represents more than half of expenditure, the real impact is far higher than the headline figure suggests. The Bangko Sentral ng Pilipinas raises its benchmark interest rate seven times between mid-2022 and late 2023, from 2% to 6.5% — the fastest tightening cycle in decades. Higher rates slow lending and hit small businesses, further squeezing the urban poor who had already lost breadwinners to the drug war.",
        source: {
          label: "PSA",
          href: "https://psa.gov.ph/price-indices/cpi-ir",
        },
      },
    ],
  },
  {
    year: "2022",
    context:
      "Marcos wins the presidency in a landslide. Duterte leaves office. Russia’s invasion of Ukraine triggers global supply disruptions that drive Philippine inflation to multi-year highs.",
    events: [
      {
        date: "9 May",
        issue: "drug-war",
        headline:
          "Ferdinand Marcos Jr. and Sara Duterte win the presidential and vice-presidential elections.",
        detail:
          "Marcos wins in a landslide with 31 million votes — the largest mandate since his father’s martial-law era. Sara Duterte wins the vice presidency. The alliance between the Marcos and Duterte dynasties — two families whose fathers traded in state violence and impunity — is widely analysed as a reckoning for collective memory in the Philippines. Critics note that the win makes domestic accountability for the drug war even less likely under a government allied with the Duterte family. What was not anticipated: within two years, the alliance would fracture, and Marcos would facilitate Duterte’s arrest.",
      },
      {
        date: "30 June",
        issue: "drug-war",
        headline:
          "Duterte leaves office. The ICC investigation continues regardless.",
        detail:
          "Rodrigo Duterte’s six-year term ends. He had spent much of his final year calling the ICC illegitimate and warning that the investigation would go nowhere. He was wrong. The new Marcos administration initially signals it will cooperate with the ICC — a reversal of Duterte-era policy — and the investigation accelerates. Within less than three years, Duterte is in a cell in The Hague.",
      },
      {
        date: "Second half",
        issue: "inflation",
        headline:
          "Inflation begins rising sharply. Ukraine war disrupts global food and fuel supplies.",
        detail:
          "Russia’s February 2022 invasion of Ukraine disrupts global wheat, sunflower oil, and fertiliser supply chains. Combined with post-pandemic supply and demand imbalances, Philippine inflation accelerates from 3% at the start of the year to above 7% by year’s end. Fuel price increases feed through to transport, shipping, and food production costs. The poor — disproportionately those who had already lost breadwinners to the drug war — absorb the greatest share of the burden.",
      },
    ],
  },
  {
    year: "2021",
    context:
      "The ICC moves from examination to full investigation. Senate hearings resume after a one-year gap. Duterte makes public statements that prosecutors later cite as evidence of criminal intent.",
    events: [
      {
        date: "Late year",
        issue: "drug-war",
        headline:
          "Duterte publicly tells soldiers: “You can kill.” The ICC notes the statement.",
        detail:
          "In a speech to military officers, Duterte tells soldiers they may kill suspects who resist. It is one of several public statements that year — including references to killing drug dealers “again” if he had to — that the ICC prosecution cites as direct evidence of his criminal intent. Human rights lawyers have documented hundreds of such statements from his time as Davao mayor through his presidency. The ICC’s confirmation of charges decision in 2026 specifically references his public speeches as evidence of an organisational policy to kill.",
      },
      {
        date: "September–November",
        issue: "drug-war",
        headline:
          "Senate Blue Ribbon Committee hearings resume. Edgar Matobato and Arturo Lascañas testify again.",
        detail:
          "Under Senator Richard Gordon, the Senate holds renewed hearings into EJK. Edgar Matobato and Arturo Lascañas — two men who testified in 2016 about the Davao Death Squad, the alleged extrajudicial killing unit Duterte is said to have run as mayor — testify again with new details. Their accounts describe a systematic, organised killing operation that predated the national drug war by more than a decade. The ICC prosecution draws heavily on this testimony in its case.",
      },
      {
        date: "15 September",
        issue: "drug-war",
        headline:
          "ICC Pre-Trial Chamber I authorises a full investigation into the Philippines.",
        detail:
          "After more than three years of preliminary examination, the ICC formally opens a full investigation. The Philippines government says the ICC has no jurisdiction following the 2019 withdrawal. The ICC rejects this argument: crimes committed while the Philippines was a member (before March 2019) remain within its jurisdiction. The investigation covers the drug war, specifically killings carried out between November 2011 and March 2019.",
        source: {
          label: "ICC",
          href: "https://www.icc-cpi.int/philippines",
        },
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
          "The Philippines formally exits the ICC — the first country ever to withdraw from the Rome Statute.",
        detail:
          "The withdrawal — announced one year earlier — takes effect. Duterte celebrates what he calls a defence of Philippine sovereignty against foreign interference. But the ICC rules immediately that it retains jurisdiction over crimes committed while the Philippines was a member. The withdrawal does not stop the investigation. It does, however, limit Philippine courts’ obligation to cooperate with ICC evidence requests — a complication that the Marcos government later partially resolves by resuming cooperation.",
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
          "Calling the preliminary examination “baseless, malicious, and outright lies,” Duterte files the withdrawal notice. The move comes one year after the ICC opens its examination, and shortly after Duterte’s government submitted its own “response” to the ICC arguing that the drug war killings were lawful. International law scholars note that the withdrawal cannot retroactively remove jurisdiction over crimes already committed. Human rights groups call it an attempt to escape accountability.",
      },
    ],
  },
  {
    year: "2017",
    context:
      "The year that produced the most documented drug-war deaths also produced the most documented crimes. Three cases that would eventually produce convictions all begin here.",
    events: [
      {
        date: "October",
        issue: "drug-war",
        headline:
          "UN Special Rapporteur Agnes Callamard visits the Philippines and calls the drug war a “human rights catastrophe.”",
        detail:
          "Agnes Callamard — then UN Special Rapporteur on extrajudicial executions — visits the Philippines on an official fact-finding mission. Her report documents the pattern of killings: victims labelled as drug suspects with no judicial process, families told they resisted arrest, crime scenes cleaned before investigators arrived. She calls the drug war a “catastrophic human rights situation” and recommends an independent international investigation. Duterte responds by calling her a “fool” and threatening to have her slapped. Her documentation becomes central to the ICC case.",
        source: {
          label: "OHCHR",
          href: "https://www.ohchr.org/en/statements/2017/07/statement-un-special-rapporteur-extrajudicial-summary-or-arbitrary-executions",
        },
      },
      {
        date: "September",
        issue: "drug-war",
        headline:
          "Kulot’s body is found floating in a creek 100 kilometres from where he disappeared.",
        detail:
          "Reynaldo “Kulot” de Guzman, 14, had disappeared weeks earlier with 19-year-old Carl Angelo Arnaiz. His body is found in Gapan, Nueva Ecija — more than 100 kilometres from Cainta where he was last seen. He has 25 stab wounds and packaging tape wrapped around his head. The brutality of his death shocks the country even by the standards of a year in which dozens are dying every night. Police officer Jefrey Perez is later convicted of his murder.",
        source: {
          label: "Rappler",
          href: "https://www.rappler.com/philippines/navotas-court-decision-cop-arnaiz-de-guzman-killings",
        },
      },
      {
        date: "September",
        issue: "drug-war",
        headline:
          "The UN Human Rights Council passes a resolution calling for a comprehensive report on the Philippines.",
        detail:
          "Iceland leads 38 co-sponsors in passing a resolution at the Human Rights Council calling for a comprehensive report on the Philippines situation. It is the first formal multilateral political response to the drug war. The Philippines government denounces it as an attack on sovereignty. The resulting OHCHR report, published in 2020, finds reasonable grounds to believe thousands of unlawful killings were committed and recommends an international investigation.",
      },
      {
        date: "August",
        issue: "drug-war",
        headline:
          "Carl Angelo Arnaiz, 19, disappears and is found dead. His neighbor Kulot, 14, vanishes with him.",
        detail:
          "Carl, a University of the Philippines student, is last seen in Cainta with his 14-year-old neighbor. His body is found at a Caloocan funeral home days later. Police claim he robbed a taxi driver and fired at officers during an anti-drug operation. An eyewitness tells human rights groups that Carl was handcuffed, kneeling, and pleading for his life before he was shot. His mother initially accepts the police account; it is only when Kulot’s mutilated body is found weeks later that the full picture emerges.",
      },
      {
        date: "16 August",
        issue: "drug-war",
        headline:
          "Kian Loyd delos Santos, 17, is killed by police in Caloocan City. CCTV footage contradicts police accounts.",
        detail:
          "Police from Caloocan City Station 6 claim Kian fired first during an anti-drug operation and was killed in a gunfight. Witnesses say officers dragged him away from a basketball court, took him behind a pathway near a creek, and shot him. CCTV footage recovered from nearby homes shows Kian being walked away by officers before shots are heard. He had no weapon on him when found. The footage, broadcast on national television, turns his case into the drug war’s most visible moment of accountability. His mother, Raquel, begins attending every court hearing that follows — a vigil she will keep for eight years.",
        source: {
          label: "SC ruling",
          href: "https://sc.judiciary.gov.ph/sc-affirms-murder-conviction-of-police-officers-in-kian-delos-santos-case",
        },
      },
      {
        date: "23 February",
        issue: "drug-war",
        headline:
          "Senator Leila de Lima is arrested on drug charges. Critics call it political persecution.",
        detail:
          "De Lima is taken into custody after a Muntinlupa Regional Trial Court issues a warrant on charges of conspiracy to commit drug trading. She has been a vocal critic of the drug war and had led the Senate investigation into EJK. Her former lover, a Bureau of Corrections official, testifies against her in a deal that rights groups say was coerced. Amnesty International declares her a Prisoner of Conscience. She spends 2,374 days in detention before the Supreme Court orders her release in November 2023.",
        source: {
          label: "Rappler",
          href: "https://www.rappler.com/philippines/162107-leila-de-lima-arrested",
        },
      },
    ],
  },
  {
    year: "2016",
    context:
      "The drug war begins the day Duterte is inaugurated and kills thousands within its first months. The first international legal steps begin within the year.",
    events: [
      {
        date: "October",
        issue: "drug-war",
        headline:
          "ICC Prosecutor Fatou Bensouda opens a preliminary examination into the Philippines.",
        detail:
          "After monitoring open-source reports of mass killings for months, the ICC’s Office of the Prosecutor opens a preliminary examination — a formal watch, not yet an investigation. It is one of the first signals that the international community is treating the drug war as a potential crimes-against-humanity case. Duterte responds by calling the ICC a tool of Western imperialism and vowing to leave it.",
      },
      {
        date: "December",
        issue: "drug-war",
        headline:
          "Senator Leila de Lima opens the first Senate investigation into drug war killings. Duterte calls for her arrest.",
        detail:
          "De Lima chairs Senate hearings at which witnesses describe systematic killings by police and unidentified gunmen following the drug war’s launch. The hearings document cases across Metro Manila and other cities. Duterte accuses de Lima of protecting drug lords from prison and says she should be jailed. His allies in the Senate later strip her of her committee chairmanship. Within three months, she is arrested. Her hearings nevertheless produce documented testimony that feeds into both the ICC case and the domestic cases that eventually follow.",
      },
      {
        date: "23 July",
        issue: "drug-war",
        headline:
          "Michael Siaron, 30, is shot dead in Pasay. His partner’s photograph of his body becomes an icon.",
        detail:
          "Michael, a pedicab driver, is shot by motorcycle-riding gunmen who leave a cardboard sign labelling him a drug pusher. He had no prior arrest record. His partner, Jennilyn Olayres, cradles his lifeless body in a photo taken by Reuters photographer Czar Dancel. The image — immediately compared to Michelangelo’s Pietà — runs on the front pages of newspapers around the world and becomes the most-reproduced image of the drug war. No one is ever convicted for Michael’s death. Police say the case is closed.",
        source: {
          label: "Inquirer",
          href: "https://opinion.inquirer.net/96101/the-story-behind-the-viral-photo",
        },
      },
      {
        date: "30 June",
        issue: "drug-war",
        headline:
          "Duterte is inaugurated as President. The drug war begins hours later.",
        detail:
          "Hours after his inauguration, Rodrigo Duterte issues instructions to the Philippine National Police to kill drug suspects who resist arrest. Oplan Tokhang — from the Visayan words for “knock and plead” — is launched as a door-to-door anti-drug campaign. Within the first weeks, dozens of people die every night. The government claims all are killed in legitimate police operations. Human rights groups begin counting separately. The gap between those two counts will not close for the next decade.",
      },
    ],
  },
  {
    year: "2009",
    events: [
      {
        date: "26 September",
        issue: "flood-control",
        headline:
          "Typhoon Ondoy submerges 80% of Metro Manila. The disaster launches a decade of flood-control spending.",
        detail:
          "Tropical Storm Ketsana — called Ondoy locally — dumps a month’s worth of rainfall in just six hours. Eighty percent of Metro Manila floods. At least 464 people are killed; more than 700,000 are displaced. It is the worst flooding in the Philippine capital in living memory. The government responds by allocating billions of pesos for flood-control infrastructure every year for the following decade: river dredging, retaining walls, pumping stations, drainage channels. Those projects — worth at least ₱10.78 billion in flagged contracts alone — are what prosecutors are still untangling in 2026, seventeen years later. The disaster that demanded flood control became the pretext for the corruption that made the next flood worse.",
        source: {
          label: "NDRRMC",
          href: "https://reliefweb.int/report/philippines/final-report-tropical-storm-ondoy",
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
    title: "Philippines: US Tech Hub to Displace Hundreds",
    publisher: "Human Rights Watch",
    date: "16 November 2026",
    href: "https://www.hrw.org/news/2026/11/16/philippines-us-tech-hub-to-displace-hundreds",
  },
  {
    title: "Groups condemn alleged harassment of Ayta leader over anti-Pax Silica protest",
    publisher: "Philstar",
    date: "21 November 2026",
    href: "https://www.philstar.com/nation/2026/11/21/2571697/groups-condemn-alleged-harassment-ayta-leader-over-anti-pax-silica-protest",
  },
  {
    title: "Residents say Philippines’ Pax Silica Hub will force them off their ancestral land",
    publisher: "Radio Free Asia",
    date: "22 September 2026",
    href: "https://rfa.org/english/southchinasea/2026/09/22/aeta-philippines-pax-silica-tech-hub/",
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
    title: "Groups hold anti-Pax Silica protest in Angeles City",
    publisher: "Inquirer",
    date: "11 September 2026",
    href: "https://newsinfo.inquirer.net/2303644/groups-hold-anti-pax-silica-protest-in-angeles-city",
  },
  {
    title: "De Lima freed on bail",
    publisher: "Inquirer",
    date: "13 November 2023",
    href: "https://newsinfo.inquirer.net/1861337/de-lima-freed-on-bail",
  },
  {
    title: "Rodrigo Roa Duterte surrendered to ICC custody",
    publisher: "ICC",
    date: "12 March 2025",
    href: "https://www.icc-cpi.int/news/rodrigo-roa-duterte-surrendered-icc-custody",
  },
  {
    title: "Statement of UN Special Rapporteur on extrajudicial executions following Philippines mission",
    publisher: "OHCHR",
    date: "2017",
    href: "https://www.ohchr.org/en/statements/2017/07/statement-un-special-rapporteur-extrajudicial-summary-or-arbitrary-executions",
  },
  {
    title: "Sandiganbayan enters not-guilty plea for Revilla",
    publisher: "Philstar",
    date: "17 February 2026",
    href: "https://www.philstar.com/headlines/2026/02/17/2508526/sandiganbayan-enters-not-guilty-plea-revilla",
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
              A chronological record of the drug war, the flood-control scandal,
              the inflation crisis, and the fight for indigenous land. Most
              recent events first. Updated as cases move forward.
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
              className="border-b border-white/[0.08] pb-16 pt-0 first:pt-0 md:pb-24"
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
                    <li key={i} className="bg-background p-6 md:p-8">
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
            The timeline does not end here. The ICC trial continues. All
            flood-control cases are at the arraignment or early trial stage
            — none has produced a conviction. Anti-Pax Silica protests are
            ongoing. And for thousands of families who lost someone in the drug
            war, there has been no case, no charge, no trial.
          </p>
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-foreground/40">
            All accused persons are presumed innocent unless proven guilty by
            final judgment.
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

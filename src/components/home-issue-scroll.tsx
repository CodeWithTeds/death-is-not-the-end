"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

const photoSrc =
  "/issues/flood-control-scandal/02-2025-08-14-pbbm-inspects-unfinished-flyover-ongoing-flood-control-project-in-iloilo-01.jpg";

const drugWarImages = [
  {
    src: "/issues/drug-war/01-philippines-drug-war-protest.jpg",
    alt: "Protest against the Philippine war on drugs outside the Philippine Consulate General in New York.",
  },
  {
    src: "/issues/drug-war/02-protest-against-oplan-tokhang-remembering-victims.jpg",
    alt: "Protest mobilization against Oplan Tokhang remembering drug-war victims.",
  },
  {
    src: "/issues/drug-war/03-rally-against-duterte-after-icc-arrest-01.jpg",
    alt: "Rally against Rodrigo Duterte after his arrest by the International Criminal Court.",
  },
  {
    src: "/issues/drug-war/04-rally-against-duterte-after-icc-arrest-02.jpg",
    alt: "People gather at a rally against Duterte after his ICC arrest.",
  },
  {
    src: "/issues/drug-war/05-rally-against-duterte-after-icc-arrest-03.jpg",
    alt: "Another view of the anti-Duterte rally after his ICC arrest.",
  },
  {
    src: "/issues/drug-war/06-rally-for-justice-for-ejk-victims-01.jpg",
    alt: "Rally for justice for victims of extrajudicial killings on Duterte's birthday in March 2025.",
  },
  {
    src: "/issues/drug-war/07-rally-for-justice-for-ejk-victims-02.jpg",
    alt: "Families and supporters at a rally for justice for EJK victims.",
  },
  {
    src: "/issues/drug-war/08-duterte-senate-blue-ribbon-drug-war-probe.jpg",
    alt: "Former President Rodrigo Duterte at the Senate Blue Ribbon Committee probe into the drug war.",
  },
  {
    src: "/issues/drug-war/09-marcos-press-conference-on-duterte-arrest.jpg",
    alt: "President Ferdinand Marcos Jr. speaks at a press conference after Duterte's arrest.",
  },
  {
    src: "/issues/drug-war/10-duterte-and-medialdea-flying-to-the-hague.jpg",
    alt: "Rodrigo Duterte and Salvador Medialdea aboard a flight to The Hague in March 2025.",
  },
  {
    src: "/issues/drug-war/11-protest-against-duterte-arrest-in-the-hague.jpg",
    alt: "Supporters of Rodrigo Duterte protest against his arrest at the Malieveld in The Hague.",
  },
  {
    src: "/issues/drug-war/12-sara-duterte-speaks-to-hague-protesters.jpg",
    alt: "Vice President Sara Duterte addresses supporters of her father in The Hague.",
  },
  {
    src: "/issues/drug-war/13-national-day-of-protest-mendiola.jpg",
    alt: "National Day of Protest at Mendiola in Manila against extrajudicial killings and forced disappearances.",
  },
  {
    src: "/issues/drug-war/14-tondo-drug-raid-01.jpg",
    alt: "Suspected shabu seized in a Tondo, Manila drug operation in October 2022.",
  },
  {
    src: "/issues/drug-war/15-tondo-drug-raid-02.jpg",
    alt: "Another view of the suspected shabu seized in the Tondo drug operation.",
  },
  {
    src: "/issues/drug-war/16-tondo-drug-raid-03.jpg",
    alt: "Evidence displayed after the Tondo drug operation that yielded more than 990 kilograms of suspected shabu.",
  },
  {
    src: "/issues/drug-war/17-nbi-quezon-seized-shabu.jpg",
    alt: "NBI agents inspect shabu seized from suspects in Infanta, Quezon, in March 2022.",
  },
  {
    src: "/issues/drug-war/18-marcos-p62b-shabu-seized-01.jpg",
    alt: "President Marcos with shabu the government says was seized since 2022.",
  },
  {
    src: "/issues/drug-war/19-marcos-p62b-shabu-seized-02.jpg",
    alt: "Another view of the seized shabu presented by the Marcos administration.",
  },
  {
    src: "/issues/drug-war/20-duterte-inspects-seized-shabu-lab-01.jpg",
    alt: "Rodrigo Duterte inspects a seized shabu laboratory in Arayat, Pampanga.",
  },
  {
    src: "/issues/drug-war/21-duterte-inspects-seized-shabu-lab-02.jpg",
    alt: "Duterte visits the seized shabu laboratory in Arayat.",
  },
  {
    src: "/issues/drug-war/22-duterte-shows-drug-trade-diagram.jpg",
    alt: "Duterte presents a chart of an alleged drug trade network at a 2016 press conference.",
  },
  {
    src: "/issues/drug-war/23-duterte-with-peter-lim.jpg",
    alt: "Rodrigo Duterte with businessman Peter Lim at a PDEA office in Davao.",
  },
  {
    src: "/issues/drug-war/24-philippines-drug-war-scene.jpg",
    alt: "Another photograph from Duterte's meeting with Peter Lim at the PDEA office.",
  },
];

const drugWarFeature =
  drugWarImages.find((image) =>
    image.src.includes("08-duterte-senate-blue-ribbon-drug-war-probe"),
  ) ?? drugWarImages[0];

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function HomeIssueScroll() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const track = trackRef.current;
    const progressBar = progressRef.current;

    if (!section || !stage || !track || !progressBar) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const shortViewport = window.matchMedia("(max-height: 620px)");
    const shortMobile = window.matchMedia(
      "(max-height: 820px) and (max-width: 767px)",
    );

    let pinned = false;
    let travel = 0;
    let stageHeight = 0;
    let stickyTop = 0;
    let frame = 0;

    const draw = () => {
      if (!pinned) return;

      const sectionTop = section.getBoundingClientRect().top;
      const progress =
        travel > 0 ? clamp((stickyTop - sectionTop) / travel, 0, 1) : 0;

      track.style.transform = `translate3d(${-progress * travel}px, 0, 0)`;
      progressBar.style.transform = `scaleX(${progress})`;
    };

    const scheduleDraw = () => {
      if (!pinned || frame) return;

      frame = window.requestAnimationFrame(() => {
        frame = 0;
        draw();
      });
    };

    const measure = () => {
      if (!pinned) return;

      stageHeight = stage.offsetHeight;
      stage.style.setProperty("--issue-viewport", `${stage.clientWidth}px`);
      travel = Math.max(0, track.scrollWidth - stage.clientWidth);
      stickyTop = Number.parseFloat(window.getComputedStyle(stage).top) || 0;
      section.style.height = `${stageHeight + travel}px`;
      draw();
    };

    const disable = () => {
      if (frame) window.cancelAnimationFrame(frame);

      frame = 0;
      pinned = false;
      travel = 0;
      stageHeight = 0;
      stickyTop = 0;
      section.removeAttribute("data-pinned");
      section.style.removeProperty("height");
      section.style.removeProperty("--issue-viewport");
      track.style.removeProperty("transform");
      progressBar.style.removeProperty("transform");
    };

    const syncMode = () => {
      const panelCount = track.querySelectorAll(".issue-panel").length;
      const shouldPin =
        panelCount > 1 &&
        !reducedMotion.matches &&
        !shortViewport.matches &&
        !shortMobile.matches;

      if (!shouldPin) {
        disable();
        return;
      }

      if (!pinned) {
        pinned = true;
        section.dataset.pinned = "true";
      }

      measure();
    };

    const onScroll = () => scheduleDraw();

    const onResize = () => {
      if (pinned) measure();
    };

    const onFocusIn = (event: FocusEvent) => {
      if (!pinned) return;

      const target = event.target;
      if (!(target instanceof HTMLElement)) return;

      const panel = target.closest<HTMLElement>(".issue-panel");
      if (!panel || !travel) return;

      const panelOffset =
        panel.getBoundingClientRect().left - track.getBoundingClientRect().left;
      const panelProgress = clamp(panelOffset / travel, 0, 1);
      const sectionTop = window.scrollY + section.getBoundingClientRect().top;
      const targetScroll = sectionTop - stickyTop + panelProgress * travel;

      if (Math.abs(window.scrollY - targetScroll) > 2) {
        window.scrollTo({ top: targetScroll, behavior: "auto" });
        scheduleDraw();
      }
    };

    const observer = new ResizeObserver(onResize);

    reducedMotion.addEventListener("change", syncMode);
    shortViewport.addEventListener("change", syncMode);
    shortMobile.addEventListener("change", syncMode);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    track.addEventListener("focusin", onFocusIn);

    observer.observe(stage);
    observer.observe(track);

    syncMode();

    return () => {
      reducedMotion.removeEventListener("change", syncMode);
      shortViewport.removeEventListener("change", syncMode);
      shortMobile.removeEventListener("change", syncMode);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      track.removeEventListener("focusin", onFocusIn);
      observer.disconnect();
      disable();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Featured issues"
      className="issue-pin relative border-t border-white/[0.08]"
    >
      <div ref={stageRef} className="issue-stage">
        <div aria-hidden className="issue-progress">
          <span ref={progressRef} className="issue-progress-bar" />
        </div>

        <div ref={trackRef} className="issue-track">
          <div className="issue-panel issue-panel-flood">
            <div className="issue-flood-inner">
              <div className="issue-flood-top">
                <div>
                  <p className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-foreground/45">
                    <span aria-hidden className="h-px w-7 bg-foreground/30" />
                    The issue &middot; Flood control
                  </p>

                  <h2
                    id="the-issue"
                    className="mt-8 max-w-xl text-balance text-[clamp(2.75rem,5.8vw,76px)] font-bold leading-[0.94] tracking-[-0.04em] text-foreground"
                  >
                    Ghost projects.
                    <br />
                    Real money.
                  </h2>

                  <p className="mt-8 max-w-lg text-base leading-relaxed text-foreground/60 md:text-lg">
                    In 2025, hearings and inspections exposed anomalous
                    flood-control projects, alleged kickbacks, and billions of
                    pesos in public funds. Cases were filed. Arrests followed.
                    No one has been convicted.
                  </p>

                  <p className="mt-8 text-[10px] uppercase tracking-[0.16em] text-foreground/35">
                    Status: 13 December 2026
                  </p>
                </div>

                <figure className="mt-10 md:mt-0">
                  <div className="issue-flood-frame">
                    <Image
                      src={photoSrc}
                      alt="President Marcos inspects a concrete flood-control project beside an excavator in Iloilo."
                      fill
                      sizes="(max-width: 767px) 100vw, 45vw"
                      className="object-cover grayscale"
                    />
                  </div>
                  <figcaption className="mt-3 flex flex-col gap-2 text-[10px] leading-relaxed text-foreground/35 sm:flex-row sm:items-start sm:justify-between">
                    <span className="max-w-sm">
                      President Marcos inspects an unfinished flood-control
                      project in Iloilo, August 2025.
                    </span>
                    <span className="shrink-0 uppercase tracking-[0.14em]">
                      PCO / Public domain
                    </span>
                  </figcaption>
                </figure>
              </div>

              <div className="issue-record">
                <p className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-foreground/45">
                  <span aria-hidden className="h-px w-7 bg-foreground/30" />
                  The record &middot; Flood control
                </p>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-foreground/60">
                  Cases were filed. Arrests followed. Still no convictions. The
                  cases remain in court. No final judgment has been reached.
                </p>

                <dl className="mt-8 grid grid-cols-2 border-y border-white/[0.08] sm:grid-cols-4">
                  <div className="border-b border-r border-white/[0.08] bg-[#0c0c0e] px-3 py-4 text-center sm:border-b-0 sm:px-2 md:px-3">
                    <dt className="text-[7px] font-medium uppercase leading-tight tracking-[0.08em] text-foreground/35 sm:text-[8px] md:tracking-[0.12em]">
                      Cases filed
                    </dt>
                    <dd className="mt-1 whitespace-nowrap text-sm font-semibold tracking-[-0.03em] text-foreground sm:text-lg md:text-xl">
                      79
                    </dd>
                  </div>
                  <div className="border-b border-white/[0.08] bg-[#0c0c0e] px-3 py-4 text-center sm:border-b-0 sm:border-r sm:px-2 md:px-3">
                    <dt className="text-[7px] font-medium uppercase leading-tight tracking-[0.08em] text-foreground/35 sm:text-[8px] md:tracking-[0.12em]">
                      People accused
                    </dt>
                    <dd className="mt-1 whitespace-nowrap text-sm font-semibold tracking-[-0.03em] text-foreground sm:text-lg md:text-xl">
                      67
                    </dd>
                  </div>
                  <div className="border-r border-white/[0.08] bg-[#0c0c0e] px-3 py-4 text-center sm:px-2 md:px-3">
                    <dt className="text-[7px] font-medium uppercase leading-tight tracking-[0.08em] text-foreground/35 sm:text-[8px] md:tracking-[0.12em]">
                      Projects in the cases
                    </dt>
                    <dd className="mt-1 whitespace-nowrap text-sm font-semibold tracking-[-0.03em] text-foreground sm:text-lg md:text-xl">
                      ₱10.78B
                    </dd>
                  </div>
                  <div className="bg-[#0c0c0e] px-3 py-4 text-center sm:px-2 md:px-3">
                    <dt className="text-[7px] font-medium uppercase leading-tight tracking-[0.08em] text-foreground/35 sm:text-[8px] md:tracking-[0.12em]">
                      Convictions
                    </dt>
                    <dd className="mt-1 whitespace-nowrap text-sm font-semibold tracking-[-0.03em] text-foreground sm:text-lg md:text-xl">
                      0
                    </dd>
                  </div>
                </dl>

                <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                  <Link
                    href="/what-happened"
                    className="group inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-foreground/70 transition-colors duration-300 hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
                  >
                    Read the full account
                    <span
                      aria-hidden
                      className="inline-block transition-transform duration-300 group-hover:translate-x-0.5"
                    >
                      &#8594;
                    </span>
                  </Link>
                </div>

                <p className="mt-5 max-w-3xl text-[10px] leading-relaxed text-foreground/30">
                  As of 3 December 2026. Sources: Office of the Ombudsman, 6
                  November 2026; Daily Tribune, 9 December 2026. All accused are
                  presumed innocent unless proven guilty by final judgment.
                </p>
              </div>
            </div>
          </div>

          <div className="issue-panel issue-panel-drug">
            <div className="issue-drug-inner">
              <div>
                <p className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-foreground/45">
                  <span aria-hidden className="h-px w-7 bg-foreground/30" />
                  The issue &middot; Drug war
                </p>

                <h2
                  id="drug-war"
                  className="mt-8 max-w-xl text-balance text-[clamp(2.75rem,5.8vw,76px)] font-bold leading-[0.94] tracking-[-0.04em] text-foreground"
                >
                  The war on drugs.
                  <br />
                  The fight for justice.
                </h2>

                <p className="mt-8 max-w-lg text-base leading-relaxed text-foreground/60 md:text-lg">
                  Thousands were killed. Police counts run into the thousands;
                  rights groups say the toll is far higher. Families are still
                  seeking accountability.
                </p>

                <p className="mt-5 max-w-lg text-base leading-relaxed text-foreground/60 md:text-lg">
                  The ICC charges him with crimes against humanity of murder
                  and attempted murder. He has pleaded not guilty and is
                  presumed innocent.
                </p>

                <p className="mt-4 max-w-lg text-[10px] leading-relaxed text-foreground/35">
                  <span className="uppercase tracking-[0.16em] text-foreground/45">
                    Latest update &middot; 10 December 2026
                  </span>{" "}
                  Hearings are adjourned for the year and resume on 12 January
                  2027.{" "}
                  <a
                    href="https://www.philstar.com/headlines/2026/12/10/2576049/duterte-icc-trial-breaks-year-hearings-resume-january-12"
                    target="_blank"
                    rel="noreferrer"
                    className="underline decoration-foreground/20 underline-offset-2 transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
                  >
                    Philstar
                  </a>
                </p>
              </div>

              <figure className="issue-drug-gallery">
                <div className="issue-drug-feature group">
                  <Image
                    src={drugWarFeature.src}
                    alt={drugWarFeature.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, 45vw"
                    className="object-cover grayscale transition-[filter] duration-300 group-hover:grayscale-0"
                  />
                </div>
                <figcaption className="mt-3 flex flex-col gap-2 text-[10px] leading-relaxed text-foreground/35 sm:flex-row sm:items-start sm:justify-between">
                  <span>
                    Rodrigo Duterte at the Senate Blue Ribbon Committee probe
                    into the drug war, October 2024. Senate Public Relations
                    and Information Bureau / Public domain.
                  </span>
                  <Link
                    href="/drug-war"
                    className="shrink-0 uppercase tracking-[0.14em] transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
                  >
                    Read the full account &#8594;
                  </Link>
                </figcaption>

                <dl className="mt-4 grid grid-cols-2 border-y border-white/[0.08] sm:grid-cols-4">
                  <div className="border-b border-r border-white/[0.08] bg-[#0c0c0e] px-3 py-4 text-center sm:border-b-0 sm:px-2 md:px-3">
                    <dt className="text-[7px] font-medium uppercase leading-tight tracking-[0.08em] text-foreground/35 sm:text-[8px] md:tracking-[0.12em]">
                      Official count (2022)
                    </dt>
                    <dd className="mt-1 whitespace-nowrap text-sm font-semibold tracking-[-0.03em] text-foreground sm:text-lg md:text-xl">
                      6,252
                    </dd>
                  </div>
                  <div className="border-b border-white/[0.08] bg-[#0c0c0e] px-3 py-4 text-center sm:border-b-0 sm:border-r sm:px-2 md:px-3">
                    <dt className="text-[7px] font-medium uppercase leading-tight tracking-[0.08em] text-foreground/35 sm:text-[8px] md:tracking-[0.12em]">
                      Truth Commission (documented)
                    </dt>
                    <dd className="mt-1 whitespace-nowrap text-sm font-semibold tracking-[-0.03em] text-foreground sm:text-lg md:text-xl">
                      8,320
                    </dd>
                  </div>
                  <div className="border-r border-white/[0.08] bg-[#0c0c0e] px-3 py-4 text-center sm:px-2 md:px-3">
                    <dt className="text-[7px] font-medium uppercase leading-tight tracking-[0.08em] text-foreground/35 sm:text-[8px] md:tracking-[0.12em]">
                      Cited by ICC prosecutor
                    </dt>
                    <dd className="mt-1 whitespace-nowrap text-sm font-semibold tracking-[-0.03em] text-foreground sm:text-lg md:text-xl">
                      12,000–30,000
                    </dd>
                  </div>
                  <div className="bg-[#0c0c0e] px-3 py-4 text-center sm:px-2 md:px-3">
                    <dt className="text-[7px] font-medium uppercase leading-tight tracking-[0.08em] text-foreground/35 sm:text-[8px] md:tracking-[0.12em]">
                      Rights groups
                    </dt>
                    <dd className="mt-1 whitespace-nowrap text-sm font-semibold tracking-[-0.03em] text-foreground sm:text-lg md:text-xl">
                      20,000–30,000
                    </dd>
                  </div>
                </dl>
              </figure>
            </div>
          </div>

          <div className="issue-panel issue-panel-inflation">
            <div className="issue-drug-inner">
              <div>
                <p className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-foreground/45">
                  <span aria-hidden className="h-px w-7 bg-foreground/30" />
                  The issue &middot; Inflation
                </p>

                <h2
                  id="inflation"
                  className="mt-8 max-w-xl text-balance text-[clamp(2.75rem,5.8vw,76px)] font-bold leading-[0.94] tracking-[-0.04em] text-foreground"
                >
                  ₱800 for
                  <br />
                  Noche Buena.
                </h2>

                <p className="mt-8 max-w-lg text-base leading-relaxed text-foreground/60 md:text-lg">
                  Rising food prices make holiday spending a question of choice.
                  Palace press officer Claire Castro said the final cost of an
                  ₱800 Noche Buena depends on the menu and products families
                  choose.
                </p>

                <p className="mt-5 max-w-lg text-[10px] leading-relaxed text-foreground/35">
                  <span className="uppercase tracking-[0.16em] text-foreground/45">
                    Reported &middot; 2 December 2026
                  </span>{" "}
                  The Philippine Amalgamated Supermarkets Association said ₱800
                  could prepare a meal for five.
                </p>

                <p className="mt-5 max-w-lg text-[10px] leading-relaxed text-foreground/35">
                  <span className="uppercase tracking-[0.16em] text-foreground/45">
                    Context &middot; November 2026
                  </span>{" "}
                  Headline inflation eased to 7.4% in November 2026 from 7.8% in
                  October, but remains well above the 1.5% recorded in November
                  2025. Source: Philippine Statistics Authority, as reported by{" "}
                  <a
                    href="https://www.philstar.com/headlines/2026/12/05/2574682/inflation-slows-74-percent-november"
                    target="_blank"
                    rel="noreferrer"
                    className="underline decoration-foreground/20 underline-offset-2 transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
                  >
                    Philstar
                  </a>
                  .
                </p>

                <a
                  href="https://newsinfo.inquirer.net/2350826/how-far-can-p800-go-for-noche-buena-depends-on-menu-says-palace"
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-8 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-foreground/70 transition-colors duration-300 hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
                >
                  Read the full report
                  <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-0.5">
                    &#8594;
                  </span>
                </a>
              </div>

              <aside
                aria-label="Noche Buena inflation context"
                className="issue-drug-gallery border-y border-white/[0.08] py-6 md:py-8"
              >
                <figure>
                  <div className="relative aspect-[16/7] overflow-hidden border border-white/[0.08] bg-white/[0.03]">
                    <Image
                      src="/issues/inflation-spike/01-how-far-can-p800-go-for-noche-buena.png"
                      alt="An illustration for the report on P800 Noche Buena meals in the Philippines."
                      fill
                      sizes="(max-width: 767px) 100vw, 45vw"
                      className="object-cover grayscale"
                    />
                  </div>
                  <figcaption className="mt-3 text-[10px] leading-relaxed text-foreground/35">
                    “How far can P800 go for Noche Buena?” INQUIRER.net / 2
                    December 2026.
                  </figcaption>
                </figure>

                <dl className="mt-5 grid grid-cols-1 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                  <div className="grid grid-cols-[1fr_auto] items-baseline gap-6 py-5">
                    <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-foreground/40">
                      Proposed budget
                    </dt>
                    <dd className="text-2xl font-semibold tracking-[-0.03em] text-foreground md:text-3xl">
                      ₱800
                    </dd>
                  </div>
                  <div className="grid grid-cols-[1fr_auto] items-baseline gap-6 py-5">
                    <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-foreground/40">
                      Estimated household size
                    </dt>
                    <dd className="text-2xl font-semibold tracking-[-0.03em] text-foreground md:text-3xl">
                      5 people
                    </dd>
                  </div>
                  <div className="grid grid-cols-[1fr_auto] items-baseline gap-6 py-5">
                    <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-foreground/40">
                      Final cost depends on
                    </dt>
                    <dd className="text-2xl font-semibold tracking-[-0.03em] text-foreground md:text-3xl">
                      Menu
                    </dd>
                  </div>
                </dl>

                <p className="mt-5 max-w-xl text-[10px] leading-relaxed text-foreground/35">
                  The debate is not only about a meal budget. It also reflects
                  how rising grocery costs can stretch—or fail to stretch—what
                  families can afford.
                </p>

                <a
                  href="https://newsinfo.inquirer.net/2350826/how-far-can-p800-go-for-noche-buena-depends-on-menu-says-palace"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex text-[10px] uppercase tracking-[0.14em] text-foreground/55 transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
                >
                  INQUIRER.net &#8599;
                </a>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

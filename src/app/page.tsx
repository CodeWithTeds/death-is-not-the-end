import Link from "next/link";
import { HomeIssueScroll } from "@/components/home-issue-scroll";

export default function Home() {
  return (
    <main className="relative flex flex-1 flex-col">
      <section className="hero-screen relative flex flex-1 flex-col items-center justify-center px-6 py-24 text-center md:px-10">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(115%_85%_at_50%_-12%,rgba(250,250,250,0.08),rgba(250,250,250,0)_62%)]" />
          <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-black/40 to-transparent" />
        </div>

        <div className="relative flex w-full max-w-[1320px] flex-col items-center">
          <h1 className="hero-title rise rise-delay-1 text-balance text-foreground">
            <span className="md:block">They don’t&nbsp;fear</span>{" "}
            <span className="md:block">the truth. They fear</span>{" "}
            <span className="md:block">
              being <span className="text-[#E11D2E]">remembered.</span>
            </span>
          </h1>

          <p
            lang="tl"
            className="rise rise-delay-2 mt-10 max-w-xl text-balance text-base leading-relaxed text-foreground/65 md:mt-12 md:text-lg"
          >
            Bakit kumukupas at nawawala ang galit ng mga Pilipino?
          </p>

          <Link
            href="/remember"
            className="rise rise-delay-3 group mt-14 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.24em] text-foreground/60 transition-colors duration-300 hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground md:mt-16"
          >
            Why this exists
            <span
              aria-hidden
              className="inline-block transition-transform duration-300 group-hover:translate-x-0.5"
            >
              &#8594;
            </span>
          </Link>
        </div>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center md:bottom-7"
        >
          <span className="flex flex-col items-center gap-3 text-[9px] font-medium uppercase tracking-[0.26em] text-foreground/30">
            Scroll
            <span className="h-9 w-px bg-gradient-to-b from-foreground/25 to-transparent" />
          </span>
        </div>
      </section>

      <HomeIssueScroll />
    </main>
  );
}

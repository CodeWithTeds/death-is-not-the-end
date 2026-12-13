import Link from "next/link";

export default function Home() {
  return (
    <main className="relative flex min-h-svh flex-col overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(115%_85%_at_50%_-12%,rgba(250,250,250,0.08),rgba(250,250,250,0)_62%)]" />
        <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-black/40 to-transparent" />
      </div>

      <header className="rise mx-auto flex w-full max-w-[1320px] items-center justify-end px-6 pt-7 md:px-10 md:pt-9">
        <a
          href="https://github.com/CodeWithTeds/death-is-not-the-end"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.24em] text-foreground/60 transition-colors duration-300 hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
        >
          GitHub
          <span
            aria-hidden
            className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          >
            &#8599;
          </span>
        </a>
      </header>

      <section className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col items-center justify-center px-6 py-24 text-center md:px-10">
        <h1 className="hero-title rise rise-delay-1 text-foreground">
          <span className="block">They don’t fear</span>
          <span className="block">the truth. They fear</span>
          <span className="block">being remembered.</span>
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
      </section>
    </main>
  );
}

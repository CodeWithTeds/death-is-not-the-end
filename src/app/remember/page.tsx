import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Why We Remember — Death Is Not the End",
  description:
    "How easily accountability can be overshadowed by time, political loyalty, misinformation, and the constant cycle of new controversies.",
};

export default function Remember() {
  return (
    <main className="relative flex min-h-svh flex-col overflow-hidden">
      <header className="rise mx-auto flex w-full max-w-[1320px] items-center px-6 pt-7 md:px-10 md:pt-9">
        <Link
          href="/"
          className="group flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.24em] text-foreground/60 transition-colors duration-300 hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
        >
          <span
            aria-hidden
            className="inline-block transition-transform duration-300 group-hover:-translate-x-0.5"
          >
            &#8592;
          </span>
          Back
        </Link>
      </header>

      <section className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center px-6 py-24 md:px-10">
        <div className="max-w-4xl">
          <p className="statement-title rise rise-delay-1 text-foreground">
            How easily accountability can be overshadowed by time, political
            loyalty, misinformation, and the constant cycle of new
            controversies.
          </p>

          <p className="rise rise-delay-2 mt-10 max-w-xl text-balance text-base leading-relaxed text-foreground/65 md:mt-12 md:text-lg">
            A website that ensures these issues are never forgotten.
          </p>
        </div>
      </section>
    </main>
  );
}

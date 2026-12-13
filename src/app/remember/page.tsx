import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Why This Exists — Death Is Not the End",
  description:
    "How easily accountability can be overshadowed by time, political loyalty, misinformation, and the constant cycle of new controversies.",
};

export default function Remember() {
  return (
    <main className="relative flex flex-1 flex-col overflow-hidden">
      <section className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center px-6 py-24 md:px-10">
        <div className="mx-auto max-w-4xl text-center">
          <p className="statement-title rise rise-delay-1 text-foreground">
            How easily accountability can be overshadowed by time, political
            loyalty, misinformation, and the constant cycle of new
            controversies.
          </p>

          <p className="rise rise-delay-2 mx-auto mt-10 max-w-xl text-balance text-base leading-relaxed text-foreground/65 md:mt-12 md:text-lg">
            A website that ensures these issues are never forgotten.
          </p>
        </div>
      </section>
    </main>
  );
}

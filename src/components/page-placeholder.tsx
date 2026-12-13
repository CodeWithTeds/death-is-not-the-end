export function PagePlaceholder({ title }: { title: string }) {
  return (
    <main className="relative flex flex-1 flex-col overflow-hidden">
      <section className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center px-6 py-24 md:px-10">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="statement-title rise rise-delay-1 text-balance text-foreground">
            {title}
          </h1>

          <p className="rise rise-delay-2 mx-auto mt-10 max-w-xl text-balance text-base leading-relaxed text-foreground/65 md:mt-12 md:text-lg">
            Coming soon.
          </p>
        </div>
      </section>
    </main>
  );
}

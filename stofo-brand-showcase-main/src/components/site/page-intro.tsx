export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-background">
      <div
        aria-hidden="true"
        className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-brand-blue-soft/80 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-7 md:py-20 lg:px-10">
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-red/20 bg-brand-red-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-red">
          <span className="size-1.5 rounded-full bg-brand-red" aria-hidden="true" />
          {eyebrow}
        </span>
        <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">{description}</p>
      </div>
    </section>
  );
}

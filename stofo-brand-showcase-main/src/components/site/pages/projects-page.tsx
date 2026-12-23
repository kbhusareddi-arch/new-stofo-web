import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { PageIntro } from "@/components/site/page-intro";
import { products } from "@/lib/site-data";

export function ProjectsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Projects"
        title="Ideas turned into technology."
        description="A snapshot of STOFO product initiatives across mobility, IoT, automation, prototyping and campus technology."
      />
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-7 md:py-16 lg:px-10">
        <div className="grid gap-6 md:grid-cols-2">
          {products.map((product) => (
            <Link
              key={product.slug}
              to={product.path}
              className="group grid overflow-hidden rounded-2xl border border-line bg-paper shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-blue/35 hover:shadow-lg sm:grid-cols-[0.9fr_1.1fr]"
            >
              <div className="overflow-hidden bg-surface">
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  className="aspect-[4/3] h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-col justify-center p-6">
                <span className="inline-flex w-fit rounded-full bg-brand-red-soft px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-brand-red">
                  {product.category}
                </span>
                <h2 className="mt-3 text-xl font-bold text-ink">{product.name}</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{product.summary}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue transition-colors group-hover:text-brand-red">
                  View product <ArrowRight size={15} aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

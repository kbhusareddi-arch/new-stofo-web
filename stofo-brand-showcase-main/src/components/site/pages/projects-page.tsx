import { useState, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight, Lightbulb } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { PageIntro } from "@/components/site/page-intro";
import { Button } from "@/components/ui/button";
import { buildProjectIdeaMailto } from "@/lib/contact";
import { products } from "@/lib/site-data";

export function ProjectsPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const url = buildProjectIdeaMailto({
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      title: String(formData.get("title") || ""),
      domain: String(formData.get("domain") || "Software & Apps"),
      description: String(formData.get("description") || ""),
    });
    setSubmitted(true);
    window.location.href = url;
  };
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

      <section className="border-t border-line bg-surface">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-7 md:grid-cols-[0.85fr_1.15fr] md:py-16 lg:px-10">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-blue-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-blue">
              <Lightbulb size={13} aria-hidden="true" />
              Share your idea
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink">
              Submit your own project idea.
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Have a concept in software, IoT, automation, or hardware prototyping? Share your
              project idea with the STOFO team and let&apos;s explore how we can build it together.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid gap-4 rounded-2xl border border-line bg-paper p-6 shadow-xs sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm font-medium text-ink">
                Your name
                <input
                  required
                  name="name"
                  type="text"
                  placeholder="Alex Rivera"
                  className="rounded-lg border border-input bg-background px-3.5 py-2.5 font-normal outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                />
              </label>
              <label className="grid gap-1.5 text-sm font-medium text-ink">
                Email address
                <input
                  required
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  className="rounded-lg border border-input bg-background px-3.5 py-2.5 font-normal outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm font-medium text-ink">
                Project title
                <input
                  required
                  name="title"
                  type="text"
                  placeholder="Smart Campus Locker"
                  className="rounded-lg border border-input bg-background px-3.5 py-2.5 font-normal outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                />
              </label>
              <label className="grid gap-1.5 text-sm font-medium text-ink">
                Domain / Category
                <select
                  name="domain"
                  defaultValue="Software & Apps"
                  className="rounded-lg border border-input bg-background px-3.5 py-2.5 font-normal outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="Software & Apps">Software & Apps</option>
                  <option value="IoT & Connected Devices">IoT & Connected Devices</option>
                  <option value="Smart Automation">Smart Automation</option>
                  <option value="3D Prototyping & Hardware">3D Prototyping & Hardware</option>
                  <option value="Other">Other</option>
                </select>
              </label>
            </div>

            <label className="grid gap-1.5 text-sm font-medium text-ink">
              Describe your project idea
              <textarea
                required
                name="description"
                rows={4}
                placeholder="Tell us about the problem you want to solve, target users, and what you'd like to build..."
                className="resize-y rounded-lg border border-input bg-background px-3.5 py-2.5 font-normal outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
              />
            </label>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Button type="submit" size="lg" className="gap-2 rounded-lg">
                Submit project idea <ArrowUpRight size={16} aria-hidden="true" />
              </Button>
              {submitted && (
                <p role="status" className="text-sm font-medium text-brand-blue">
                  Your email app is opening with your project idea ready to send.
                </p>
              )}
            </div>
          </form>
        </div>
      </section>
    </>
  );
}

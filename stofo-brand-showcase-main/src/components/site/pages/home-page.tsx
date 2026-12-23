import { useState } from "react";
import { ArrowRight, ArrowUpRight, Cpu, Layers, Lightbulb, Network, Sparkles, Workflow } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { products, siteImages } from "@/lib/site-data";

const marqueeItems = [
  "Software Engineering",
  "Connected IoT Systems",
  "Smart Automation",
  "Rapid 3D Prototyping",
  "Mobility Platforms",
  "Campus Ecosystems",
  "Hardware & Embedded",
  "Product Design",
] as const;

const disciplines = [
  {
    id: "software",
    title: "Software engineering",
    subtitle: "Web, mobile & cloud platforms",
    description:
      "Full-stack digital products engineered around intuitive user journeys, reliable APIs, and responsive interfaces across web and mobile.",
    image: "/images/about-studio.jpg",
    imageAlt: "Modern software and hardware engineering workstation with live UI and prototypes",
    tags: ["React & TypeScript", "Mobile Apps", "API Architecture"],
    featuredProduct: { name: "Campulse", path: "/products/campulse" },
    icon: Cpu,
    accent: "blue" as const,
  },
  {
    id: "iot",
    title: "Connected devices",
    subtitle: "IoT hardware & smart monitoring",
    description:
      "Embedded electronics and connected tag systems that bridge physical assets with real-time status visibility and cloud telemetry.",
    image: "/images/innovation-lab.jpg",
    imageAlt: "Smart connected IoT hardware module with illuminated circuit traces",
    tags: ["Embedded Sensors", "Status Telemetry", "Wireless Sync"],
    featuredProduct: { name: "Status Tag", path: "/products/status-tag" },
    icon: Network,
    accent: "red" as const,
  },
  {
    id: "innovation",
    title: "Product innovation",
    subtitle: "Prototyping & design thinking",
    description:
      "Turning early concepts into tangible engineering models and custom physical products through iterative 3D printing and hardware design.",
    image: siteImages.printing,
    imageAlt: "Desktop 3D printer producing custom physical prototypes in a studio",
    tags: ["3D Printing", "CAD Prototyping", "Physical Iteration"],
    featuredProduct: { name: "3D Printing", path: "/products/3d-printing" },
    icon: Lightbulb,
    accent: "blue" as const,
  },
  {
    id: "automation",
    title: "Smart automation",
    subtitle: "Intelligent workflows & systems",
    description:
      "Automated hardware-software systems—from self-service smart vending units to digital booking platforms—built for everyday reliability.",
    image: siteImages.smartVending,
    imageAlt: "Smart self-service automated vending machine in a contemporary space",
    tags: ["Self-Service Hardware", "Digital Interfaces", "Connected Operations"],
    featuredProduct: { name: "Smart Vending Machine", path: "/products/smart-vending" },
    icon: Workflow,
    accent: "red" as const,
  },
] as const;

const reasons = [
  {
    title: "Software and hardware under one roof",
    detail: "Unified teams align firmware, electronics, and user-facing apps from day one.",
  },
  {
    title: "Real-world problem solving",
    detail: "Every build starts with practical constraints, field context, and measurable utility.",
  },
  {
    title: "An innovation-focused mindset",
    detail: "Exploring connected systems, automation, and emerging tools with clear intent.",
  },
  {
    title: "End-to-end product development",
    detail: "From early concept validation and prototyping through production-ready delivery.",
  },
  {
    title: "Multidisciplinary engineering",
    detail: "Web, mobile, IoT, and physical product design working together seamlessly.",
  },
  {
    title: "Solutions designed to scale",
    detail: "Clean architectures built to grow reliably from pilot deployments to everyday use.",
  },
] as const;

export function HomePage() {
  const [activeDisciplineId, setActiveDisciplineId] = useState<string>(disciplines[0].id);
  const activeDiscipline =
    disciplines.find((item) => item.id === activeDisciplineId) ?? disciplines[0];
  const ActiveIcon = activeDiscipline.icon;

  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-background">
        <div
          aria-hidden="true"
          className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-36 right-0 h-[480px] w-[480px] rounded-full bg-brand-blue-soft blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-16 h-[360px] w-[360px] rounded-full bg-brand-red-soft/85 blur-3xl"
        />

        <div className="relative mx-auto grid min-h-[620px] max-w-7xl items-center gap-10 px-5 py-14 sm:px-7 md:grid-cols-[1.02fr_0.98fr] lg:gap-14 lg:px-10 lg:py-20">
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-blue/25 bg-paper/90 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-blue shadow-2xs">
              <Sparkles size={13} className="text-brand-red" aria-hidden="true" />
              Software × Hardware × Innovation
            </span>
            <h1 className="mt-6 max-w-2xl text-5xl font-extrabold leading-[1.03] tracking-tight text-ink sm:text-6xl">
              Building Technology.
              <span className="mt-1.5 block text-brand-red">Creating Impact.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
              We engineer intelligent software, connected devices and innovative technology
              solutions that transform ideas into real-world products.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Button asChild size="lg" className="gap-2 rounded-xl px-6 shadow-md">
                <Link to="/products">
                  Explore our products <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="gap-2 rounded-xl bg-paper/85 px-6"
              >
                <Link to="/contact">
                  Let’s build together <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-line/80 pt-6">
              <div className="flex -space-x-2.5">
                {products.map((product) => (
                  <Link
                    key={product.slug}
                    to={product.path}
                    title={product.name}
                    className="relative size-9 overflow-hidden rounded-full border-2 border-paper bg-surface shadow-xs transition-transform hover:z-10 hover:scale-110"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="size-full object-cover"
                    />
                  </Link>
                ))}
              </div>
              <div className="text-xs">
                <p className="font-bold text-ink">5 Active Product Initiatives</p>
                <p className="text-muted-foreground">
                  Mobility · IoT · Automation · Prototyping · Campus
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="bg-dot-matrix pointer-events-none absolute -bottom-6 -right-6 h-44 w-44 rounded-2xl opacity-75"
            />
            <div className="hero-media group relative overflow-hidden rounded-2xl bg-brand-blue-soft">
              <img
                src={siteImages.home}
                alt="Connected electronics and a software interface in a product design studio"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/5 to-transparent"
              />
              <div className="absolute inset-x-4 bottom-4 flex items-center gap-3.5 rounded-xl border border-paper/40 bg-paper/92 px-4 py-3.5 shadow-xl backdrop-blur-md sm:inset-x-6 sm:bottom-6">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-blue text-paper shadow-xs">
                  <Cpu size={18} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold text-ink">
                    Engineering ideas into practical products
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    Integrated software, embedded hardware & product design
                  </p>
                </div>
              </div>
            </div>

            <div className="floating-label absolute -right-3 -top-5 hidden w-44 overflow-hidden rounded-xl border-2 border-paper bg-ink shadow-xl sm:block">
              <img
                src="/images/innovation-lab.jpg"
                alt="Smart IoT hardware module"
                className="aspect-[16/10] w-full object-cover opacity-90"
              />
              <div className="flex items-center justify-between px-3 py-2 text-[11px] font-semibold text-paper">
                <span>Hardware × Cloud</span>
                <span className="size-2 rounded-full bg-brand-red" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="marquee-wrap overflow-hidden border-b border-paper/10 bg-ink py-3.5 text-paper">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-4 px-5 text-xs font-semibold uppercase tracking-widest text-paper/85"
            >
              <span
                className={`size-1.5 rounded-full ${idx % 2 === 0 ? "bg-brand-red" : "bg-brand-blue"}`}
                aria-hidden="true"
              />
              {item}
            </span>
          ))}
        </div>
      </div>

      <Reveal>
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-7 lg:px-10 lg:py-22">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-red">
                <Layers size={14} aria-hidden="true" />
                What we do
              </span>
              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
                Technology built to solve real problems.
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-muted-foreground">
              Select a discipline below to see how STOFO connects software, hardware, and
              human-centered design across our product work.
            </p>
          </div>

          <div className="grid items-stretch gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="grid gap-3">
              {disciplines.map((item) => {
                const Icon = item.icon;
                const isActive = item.id === activeDiscipline.id;
                const isBlue = item.accent === "blue";
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveDisciplineId(item.id)}
                    className={`flex w-full cursor-pointer items-center gap-4 rounded-xl border p-4 text-left transition-all ${
                      isActive
                        ? "border-brand-blue/50 bg-paper shadow-md"
                        : "border-line bg-surface/65 hover:border-brand-blue/25 hover:bg-paper"
                    }`}
                  >
                    <div
                      className={`flex size-11 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        isActive
                          ? isBlue
                            ? "bg-brand-blue text-paper"
                            : "bg-brand-red text-paper"
                          : isBlue
                            ? "bg-brand-blue-soft text-brand-blue"
                            : "bg-brand-red-soft text-brand-red"
                      }`}
                    >
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-base font-bold text-ink">{item.title}</p>
                      <p className="text-xs text-muted-foreground">{item.subtitle}</p>
                    </div>
                    <ArrowRight
                      size={16}
                      aria-hidden="true"
                      className={`shrink-0 transition-transform ${
                        isActive ? "translate-x-0.5 text-brand-blue" : "text-muted-foreground/50"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col overflow-hidden rounded-2xl border border-line bg-paper shadow-sm">
              <div className="relative aspect-[16/9] overflow-hidden bg-ink">
                <img
                  key={activeDiscipline.image}
                  src={activeDiscipline.image}
                  alt={activeDiscipline.imageAlt}
                  className="size-full object-cover transition-transform duration-500"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent"
                />
                <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 rounded-full bg-paper/95 px-3 py-1 text-xs font-bold text-ink shadow-sm">
                    <ActiveIcon size={14} className="text-brand-blue" aria-hidden="true" />
                    {activeDiscipline.title}
                  </div>
                  <Link
                    to={activeDiscipline.featuredProduct.path}
                    className="inline-flex items-center gap-1.5 rounded-full bg-brand-blue px-3.5 py-1.5 text-xs font-semibold text-paper shadow-sm transition-colors hover:bg-brand-red"
                  >
                    See {activeDiscipline.featuredProduct.name}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <p className="text-sm leading-7 text-muted-foreground">
                  {activeDiscipline.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
                  {activeDiscipline.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-line bg-surface px-2.5 py-1 text-xs font-medium text-ink"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="border-y border-line bg-surface py-16 lg:py-22">
          <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-10">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                  Products
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  Innovation across multiple industries.
                </h2>
              </div>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-paper px-4 py-2.5 text-sm font-semibold text-brand-blue shadow-2xs transition-colors hover:border-brand-blue/40 hover:text-brand-red"
              >
                View all products <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-6">
              {products.map((product, index) => {
                const isFeaturedRow = index < 2;
                return (
                  <Link
                    key={product.slug}
                    to={product.path}
                    className={`group flex flex-col overflow-hidden rounded-2xl border border-line bg-paper shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/35 hover:shadow-xl ${
                      isFeaturedRow ? "md:col-span-3" : "md:col-span-2"
                    }`}
                  >
                    <div className="relative overflow-hidden bg-surface">
                      <img
                        src={product.image}
                        alt={product.imageAlt}
                        className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.05] ${
                          isFeaturedRow ? "aspect-[16/10]" : "aspect-[4/3]"
                        }`}
                        loading="lazy"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent"
                      />
                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                        <span className="inline-flex rounded-full bg-paper/92 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-brand-red backdrop-blur-sm">
                          {product.category}
                        </span>
                        <span className="rounded-md bg-ink/75 px-2 py-0.5 text-[11px] font-bold text-paper backdrop-blur-sm">
                          0{index + 1}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-xl font-bold text-ink">{product.name}</h3>
                        <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-blue-soft text-brand-blue transition-colors group-hover:bg-brand-blue group-hover:text-paper">
                          <ArrowUpRight size={16} aria-hidden="true" />
                        </span>
                      </div>
                      <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                        {product.summary}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-7 sm:py-20 lg:px-10 lg:py-24">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-red">
                Multidisciplinary architecture
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Three layers working in sync.
              </h2>
            </div>
            <p className="max-w-lg text-sm leading-6 text-muted-foreground">
              Every STOFO initiative connects user-facing software, embedded electronics, and
              physical form factor into a single cohesive product experience.
            </p>
          </div>

          <div className="relative grid gap-6 md:grid-cols-3">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-12 right-12 top-11 hidden h-px bg-gradient-to-r from-brand-blue/35 via-brand-red/35 to-brand-blue/35 md:block"
            />
            {[
              {
                step: "01",
                title: "Digital Software",
                description:
                  "Intuitive web and mobile experiences, dashboards, and booking platforms built for clarity and speed.",
                linkLabel: "Explore DriveMe",
                to: "/products/driveme",
                accent: "blue",
              },
              {
                step: "02",
                title: "Connected Hardware",
                description:
                  "Smart tags, sensor nodes, and automated kiosks bridging physical environments with live data.",
                linkLabel: "Explore Status Tag",
                to: "/products/status-tag",
                accent: "red",
              },
              {
                step: "03",
                title: "Physical Prototyping",
                description:
                  "Rapid 3D-printed enclosures and custom industrial models that validate real-world ergonomics.",
                linkLabel: "Explore 3D Printing",
                to: "/products/3d-printing",
                accent: "blue",
              },
            ].map((pillar) => (
              <div
                key={pillar.step}
                className="relative flex flex-col rounded-2xl border border-line bg-paper p-7 shadow-xs transition-all hover:-translate-y-0.5 hover:border-brand-blue/35 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex size-9 items-center justify-center rounded-xl text-xs font-bold shadow-2xs ${
                      pillar.accent === "blue"
                        ? "bg-brand-blue text-paper"
                        : "bg-brand-red text-paper"
                    }`}
                  >
                    {pillar.step}
                  </span>
                  <span className="h-px flex-1 mx-4 bg-line" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-ink">{pillar.title}</h3>
                <p className="mt-2.5 flex-1 text-sm leading-6 text-muted-foreground">
                  {pillar.description}
                </p>
                <Link
                  to={pillar.to}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue transition-colors hover:text-brand-red"
                >
                  {pillar.linkLabel} <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="relative overflow-hidden bg-ink py-16 text-paper sm:py-20 lg:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-brand-blue/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-brand-red/20 blur-3xl"
          />

          <div className="relative mx-auto max-w-7xl px-5 sm:px-7 lg:px-10">
            <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-red">
                  Why STOFO
                </span>
                <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                  One team. Multiple technologies. Endless possibilities.
                </h2>
                <p className="mt-4 leading-7 text-paper/75">
                  A multidisciplinary approach helps connect ideas, engineering and practical
                  outcomes—combining digital craftsmanship with real-world hardware.
                </p>
                <div className="mt-7 overflow-hidden rounded-2xl border border-paper/15 shadow-2xl">
                  <img
                    src="/images/about-studio.jpg"
                    alt="STOFO software and hardware engineering studio workspace"
                    className="aspect-[16/10] w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button asChild size="lg" variant="secondary" className="gap-2 rounded-xl">
                    <Link to="/about">
                      About STOFO <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="rounded-xl border-paper/25 bg-transparent text-paper hover:bg-paper/10 hover:text-paper"
                  >
                    <Link to="/careers">Join our team</Link>
                  </Button>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {reasons.map((reason, index) => (
                  <div
                    key={reason.title}
                    className="rounded-2xl border border-paper/12 bg-paper/5 p-5 backdrop-blur-sm transition-all hover:border-paper/30 hover:bg-paper/10"
                  >
                    <span className="inline-flex rounded-md bg-brand-red/20 px-2.5 py-1 text-xs font-bold text-brand-red">
                      0{index + 1}
                    </span>
                    <h3 className="mt-3.5 text-base font-bold text-paper">{reason.title}</h3>
                    <p className="mt-2 text-xs leading-6 text-paper/70">{reason.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="bg-background py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-10">
            <div className="relative overflow-hidden rounded-2xl border border-brand-blue/20 bg-gradient-to-br from-brand-blue-soft/75 via-paper to-brand-red-soft/65 px-6 py-12 shadow-sm sm:px-10 lg:px-14 lg:py-16">
              <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl">
                  <span className="inline-flex rounded-full bg-paper px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-red shadow-2xs">
                    Start a project
                  </span>
                  <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                    Have an idea? Let’s engineer it.
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
                    Whether you are building a digital platform, a connected device or an entirely
                    new product, let’s turn your vision into reality.
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-3">
                  <Button asChild size="lg" className="gap-2 rounded-xl shadow-md">
                    <Link to="/contact">
                      Start a project <ArrowUpRight size={16} aria-hidden="true" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="rounded-xl bg-paper">
                    <Link to="/careers">Explore career</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </>
  );
}

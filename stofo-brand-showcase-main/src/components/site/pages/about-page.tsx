import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Cpu,
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { Link } from "@tanstack/react-router";

import { PageIntro } from "@/components/site/page-intro";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { coreValues } from "@/lib/site-data";

const valueIcons = [Lightbulb, ShieldCheck, Users, Cpu, HeartHandshake, Sparkles];

export function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About STOFO"
        title="One team. Multiple technologies. Endless possibilities."
        description="STOFO Technologies brings software, hardware and innovation together to build meaningful solutions for real-world challenges."
      />

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-7 md:py-16 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative overflow-hidden rounded-2xl border border-line bg-surface shadow-lg">
            <img
              src="/images/about-studio.jpg"
              alt="STOFO engineering workstation combining software interfaces, PCB hardware, and prototypes"
              className="aspect-[16/10] w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent"
            />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-paper/40 bg-paper/92 px-4 py-3 backdrop-blur-md">
              <span className="text-xs font-bold text-ink">
                Multidisciplinary Engineering Studio
              </span>
              <span className="rounded-full bg-brand-blue-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand-blue">
                Software · IoT · Prototyping
              </span>
            </div>
          </div>

          <div className="grid gap-5">
            <div className="rounded-2xl border border-line bg-paper p-7 shadow-xs transition-all hover:border-brand-blue/35 hover:shadow-md">
              <div className="inline-flex size-10 items-center justify-center rounded-lg bg-brand-blue-soft text-brand-blue">
                <Target size={20} aria-hidden="true" />
              </div>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-brand-blue">
                Our mission
              </p>
              <h2 className="mt-2 text-2xl font-bold text-ink">
                Make technology useful and accessible.
              </h2>
              <p className="mt-3 leading-7 text-muted-foreground">
                To build innovative and accessible technology solutions that solve real-world
                challenges through software, connected systems and engineering.
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-paper p-7 shadow-xs transition-all hover:border-brand-red/35 hover:shadow-md">
              <div className="inline-flex size-10 items-center justify-center rounded-lg bg-brand-red-soft text-brand-red">
                <Compass size={20} aria-hidden="true" />
              </div>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-brand-red">
                Our vision
              </p>
              <h2 className="mt-2 text-2xl font-bold text-ink">
                Create impact across disciplines.
              </h2>
              <p className="mt-3 leading-7 text-muted-foreground">
                To become a technology-driven company creating impactful products across software,
                IoT, automation and emerging technologies.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Reveal>
        <section className="mx-auto max-w-7xl px-5 pb-12 sm:px-7 md:pb-16 lg:px-10">
          <div className="grid overflow-hidden rounded-2xl border border-line bg-ink text-paper shadow-xl lg:grid-cols-[1fr_1fr]">
            <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
              <span className="inline-flex w-fit rounded-full bg-brand-red/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-red">
                Our approach
              </span>
              <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight">
                Where digital intelligence meets physical hardware.
              </h2>
              <p className="mt-4 text-sm leading-7 text-paper/75">
                Instead of treating apps, embedded electronics, and physical enclosures as separate
                silos, STOFO brings them together early—so products feel cohesive, dependable, and
                ready for real-world use.
              </p>
            </div>
            <div className="relative min-h-[260px] overflow-hidden">
              <img
                src="/images/innovation-lab.jpg"
                alt="Precision IoT prototype hardware with glowing circuit accents"
                className="size-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="mx-auto max-w-7xl px-5 pb-12 sm:px-7 md:pb-16 lg:px-10">
          <div className="rounded-2xl border border-line bg-surface p-8 sm:p-10 lg:p-12">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                Our story
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink">
                How STOFO came to life.
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                STOFO Technologies began with a simple observation: great ideas often stall in the
                gap between digital software and physical engineering. We set out to close that gap
                by building a studio where both happen side by side.
              </p>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              <div className="rounded-2xl border border-line bg-paper p-6 shadow-2xs">
                <span className="inline-flex rounded-full bg-brand-blue-soft px-2.5 py-1 text-xs font-bold text-brand-blue">
                  01 · The Spark
                </span>
                <h3 className="mt-4 text-lg font-bold text-ink">Bridging the divide</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Started by engineers and builders frustrated by fragmented handoffs between app
                  developers, embedded teams, and hardware fabricators.
                </p>
              </div>

              <div className="rounded-2xl border border-line bg-paper p-6 shadow-2xs">
                <span className="inline-flex rounded-full bg-brand-red-soft px-2.5 py-1 text-xs font-bold text-brand-red">
                  02 · The Studio
                </span>
                <h3 className="mt-4 text-lg font-bold text-ink">One integrated roof</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  We combined full-stack software, IoT telemetry, smart automation, and rapid 3D
                  prototyping into a single collaborative workflow.
                </p>
              </div>

              <div className="rounded-2xl border border-line bg-paper p-6 shadow-2xs">
                <span className="inline-flex rounded-full bg-brand-blue-soft px-2.5 py-1 text-xs font-bold text-brand-blue">
                  03 · Today
                </span>
                <h3 className="mt-4 text-lg font-bold text-ink">Built for real impact</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Today, STOFO partners with teams and communities to turn practical everyday
                  challenges into dependable, scalable technology.
                </p>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="border-y border-line bg-surface">
          <div className="mx-auto max-w-7xl px-5 py-12 sm:px-7 md:py-16 lg:px-10">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-blue">
              What guides us
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink">Core values</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {coreValues.map((value, index) => {
                const Icon = valueIcons[index] ?? Lightbulb;
                const isBlue = index % 2 === 0;
                return (
                  <div
                    key={value}
                    className="rounded-2xl border border-line bg-paper p-6 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-brand-blue/35 hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <div
                        className={`inline-flex size-10 items-center justify-center rounded-lg ${
                          isBlue
                            ? "bg-brand-blue-soft text-brand-blue"
                            : "bg-brand-red-soft text-brand-red"
                        }`}
                      >
                        <Icon size={18} aria-hidden="true" />
                      </div>
                      <span className="text-xs font-bold text-muted-foreground">0{index + 1}</span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-ink">{value}</h3>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </Reveal>

      <section className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-12 sm:px-7 md:flex-row md:items-center md:justify-between md:py-16 lg:px-10">
        <div>
          <h2 className="text-2xl font-bold text-ink">Ready to build with us?</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Explore open roles at STOFO or start a conversation with the team.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="outline" className="gap-2 rounded-xl">
            <Link to="/careers">
              Explore career <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild className="gap-2 rounded-xl">
            <Link to="/contact">
              Contact us <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}

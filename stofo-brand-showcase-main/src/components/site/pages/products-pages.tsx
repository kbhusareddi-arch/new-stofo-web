import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Expand,
  Film,
  Info,
  Layers,
  Play,
  Sparkles,
} from "lucide-react";
import { Link } from "@tanstack/react-router";

import { PageIntro } from "@/components/site/page-intro";
import { Reveal } from "@/components/site/reveal";
import { TypewriterText } from "@/components/site/typewriter-text";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { products } from "@/lib/site-data";

const portfolioTypingPhrases = [
  "Mobility platforms connecting learners and driving trainers.",
  "Smart IoT tags delivering real-time status visibility.",
  "Automated self-service vending and rapid 3D prototyping.",
  "Unified digital ecosystems built for modern campuses.",
] as const;

export function ProductsPage() {
  const [introPopupOpen, setIntroPopupOpen] = useState(false);
  const [activeVideoSlug, setActiveVideoSlug] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setIntroPopupOpen(true), 220);
    return () => window.clearTimeout(timer);
  }, []);

  const videoProduct = products.find((item) => item.slug === activeVideoSlug) ?? null;

  return (
    <>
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
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-red/20 bg-brand-red-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-red">
              <span className="size-1.5 rounded-full bg-brand-red" aria-hidden="true" />
              Our products
            </span>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setIntroPopupOpen(true)}
              className="gap-2 rounded-lg bg-paper"
            >
              <Info size={14} className="text-brand-blue" aria-hidden="true" />
              Portfolio quick brief
            </Button>
          </div>
          <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl">
            Innovation across multiple industries.
          </h1>
          <p className="mt-4 min-h-[2rem] text-lg font-semibold text-brand-blue sm:text-xl">
            <TypewriterText phrases={portfolioTypingPhrases} />
          </p>
          <p className="mt-3 max-w-3xl text-base leading-7 text-muted-foreground">
            Explore STOFO product initiatives spanning mobility, connected monitoring, smart
            automation, rapid prototyping, and campus experiences—complete with demo videos,
            architecture workflows, and technical specifications.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-14 sm:grid-cols-2 sm:px-7 lg:grid-cols-3 lg:px-10 lg:py-18">
        {products.map((product, index) => (
          <article
            key={product.slug}
            className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-paper shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/35 hover:shadow-xl"
          >
            <Link to={product.path} className="relative block overflow-hidden bg-surface">
              <img
                src={product.image}
                alt={product.imageAlt}
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                loading="lazy"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent"
              />
              <span className="absolute bottom-3 right-3 rounded-md bg-ink/80 px-2 py-0.5 text-[11px] font-bold text-paper backdrop-blur-sm">
                0{index + 1}
              </span>
            </Link>
            <div className="flex flex-1 flex-col p-6">
              <span className="inline-flex w-fit rounded-full bg-brand-red-soft px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-brand-red">
                {product.category}
              </span>
              <h2 className="mt-3 text-xl font-bold text-ink">{product.name}</h2>
              <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">
                {product.summary}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                <Link
                  to={product.path}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue transition-colors hover:text-brand-red"
                >
                  Full details <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => setActiveVideoSlug(product.slug)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-brand-blue/40 hover:bg-brand-blue-soft hover:text-brand-blue"
                >
                  <Play size={12} aria-hidden="true" />
                  Watch demo
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>

      <Dialog open={introPopupOpen} onOpenChange={setIntroPopupOpen}>
        <DialogContent className="max-w-lg rounded-2xl border-line bg-paper p-6 sm:p-7">
          <DialogHeader>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-brand-blue-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-blue">
              <Sparkles size={12} aria-hidden="true" />
              STOFO Product Portfolio
            </span>
            <DialogTitle className="mt-3 text-2xl font-bold text-ink">
              5 Initiatives Across Software & Hardware
            </DialogTitle>
            <DialogDescription className="mt-2 text-sm leading-6 text-muted-foreground">
              Select any product card to view its interactive walkthrough video, system
              architecture, specifications, and visual gallery—or watch a quick demo right here.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-2.5 py-2">
            {products.map((product) => (
              <Link
                key={product.slug}
                to={product.path}
                onClick={() => setIntroPopupOpen(false)}
                className="flex items-center justify-between rounded-xl border border-line bg-surface/75 px-4 py-2.5 text-sm transition-colors hover:border-brand-blue/35 hover:bg-brand-blue-soft/35"
              >
                <span className="font-semibold text-ink">{product.name}</span>
                <span className="text-xs text-brand-blue">{product.category}</span>
              </Link>
            ))}
          </div>
          <DialogFooter className="gap-2 sm:justify-between">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIntroPopupOpen(false)}
              className="rounded-xl"
            >
              Browse portfolio
            </Button>
            <Button asChild className="gap-2 rounded-xl">
              <Link to="/contact" onClick={() => setIntroPopupOpen(false)}>
                Discuss a product <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(videoProduct)} onOpenChange={(open) => !open && setActiveVideoSlug(null)}>
        <DialogContent className="max-w-3xl rounded-2xl border-line bg-ink p-5 text-paper sm:p-7">
          {videoProduct && (
            <>
              <DialogHeader>
                <span className="inline-flex w-fit rounded-full bg-brand-red/20 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-brand-red">
                  {videoProduct.name} · Demo Video
                </span>
                <DialogTitle className="mt-2 text-xl font-bold text-paper">
                  {videoProduct.video.title}
                </DialogTitle>
                <DialogDescription className="text-sm text-paper/70">
                  {videoProduct.video.caption}
                </DialogDescription>
              </DialogHeader>
              <div className="overflow-hidden rounded-xl border border-paper/15 bg-black">
                <video
                  key={videoProduct.video.src}
                  src={videoProduct.video.src}
                  poster={videoProduct.image}
                  controls
                  autoPlay
                  playsInline
                  className="aspect-video w-full object-cover"
                />
              </div>
              <DialogFooter className="gap-2">
                <Button
                  asChild
                  variant="secondary"
                  className="gap-2 rounded-xl"
                  onClick={() => setActiveVideoSlug(null)}
                >
                  <Link to={videoProduct.path}>
                    Open full {videoProduct.name} page <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

export function ProductDetailPage({ slug }: { slug: (typeof products)[number]["slug"] }) {
  const product = products.find((item) => item.slug === slug);
  const [briefOpen, setBriefOpen] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
    caption: string;
  } | null>(null);

  useEffect(() => {
    setBriefOpen(false);
    setVideoModalOpen(false);
    setLightboxImage(null);
    const timer = window.setTimeout(() => {
      setBriefOpen(true);
    }, 240);
    return () => window.clearTimeout(timer);
  }, [slug]);

  if (!product)
    return (
      <PageIntro
        eyebrow="Product"
        title="Product not found"
        description="This product page is unavailable."
      />
    );

  const siblingProducts = products.filter((item) => item.slug !== product.slug).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-background">
        <div
          aria-hidden="true"
          className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-0 h-80 w-80 rounded-full bg-brand-blue-soft/90 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-7 md:grid-cols-[0.95fr_1.05fr] md:py-20 lg:px-10">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex rounded-full border border-brand-red/20 bg-brand-red-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-red">
                {product.category}
              </span>
              <button
                type="button"
                onClick={() => setBriefOpen(true)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-brand-blue/25 bg-brand-blue-soft px-3 py-1 text-xs font-semibold text-brand-blue transition-colors hover:bg-brand-blue hover:text-paper"
              >
                <Info size={12} aria-hidden="true" />
                Product brief
              </button>
            </div>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-3 min-h-[1.75rem] text-base font-semibold text-brand-blue sm:text-lg">
              <TypewriterText phrases={product.typingPhrases} />
            </p>
            <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              {product.summary}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg" className="gap-2 rounded-xl shadow-sm">
                <Link to="/contact">
                  Discuss this product <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </Button>
              <Button
                type="button"
                size="lg"
                variant="outline"
                onClick={() => setVideoModalOpen(true)}
                className="gap-2 rounded-xl bg-paper"
              >
                <Play size={15} className="text-brand-red" aria-hidden="true" />
                Watch demo video
              </Button>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 border-t border-line pt-6">
              {product.specs.slice(0, 2).map((spec) => (
                <div key={spec.label} className="rounded-xl border border-line bg-paper p-3.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    {spec.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-ink">{spec.value}</p>
                </div>
              ))}
            </div>
          </div>

          <figure className="group relative overflow-hidden rounded-2xl border border-line bg-surface shadow-xl">
            <img
              src={product.image}
              alt={product.imageAlt}
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <button
              type="button"
              onClick={() =>
                setLightboxImage({
                  src: product.image,
                  alt: product.imageAlt,
                  caption: product.name,
                })
              }
              aria-label={`Expand ${product.name} image`}
              className="absolute right-4 top-4 inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-ink/75 px-3 py-1.5 text-xs font-semibold text-paper backdrop-blur-sm transition-colors hover:bg-brand-blue"
            >
              <Expand size={13} aria-hidden="true" />
              Preview
            </button>
            <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-paper px-5 py-3.5 text-xs text-muted-foreground">
              <span>
                Illustrative product visualization
                {"conceptVisual" in product && product.conceptVisual ? " · concept preview" : ""}
              </span>
              <a
                href="#product-video"
                className="inline-flex items-center gap-1 font-semibold text-brand-blue hover:text-brand-red"
              >
                <Film size={13} aria-hidden="true" />
                Jump to video
              </a>
            </figcaption>
          </figure>
        </div>
      </section>

      <Reveal>
        <section className="border-b border-line bg-surface py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-10">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="rounded-2xl border border-line bg-paper p-7 shadow-2xs sm:p-8">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                  Product overview
                </p>
                <h2 className="mt-3 text-2xl font-bold text-ink sm:text-3xl">
                  Built around a practical idea.
                </h2>
                <p className="mt-4 leading-7 text-muted-foreground">{product.overview}</p>

                <div className="mt-7 border-t border-line pt-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-red">
                    Focus areas
                  </p>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {product.highlights.map((highlight, index) => (
                      <li
                        key={highlight}
                        className="flex items-center gap-2.5 rounded-xl border border-line bg-surface/65 px-3.5 py-2.5 text-sm font-medium text-ink"
                      >
                        <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-md bg-brand-red-soft text-[11px] font-bold text-brand-red">
                          0{index + 1}
                        </span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {product.keyModules.map((mod, index) => (
                  <div
                    key={mod.title}
                    className="rounded-2xl border border-line bg-paper p-6 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-brand-blue/35 hover:shadow-md"
                  >
                    <span
                      className={`inline-flex rounded-md px-2.5 py-1 text-xs font-bold ${
                        index % 2 === 0
                          ? "bg-brand-blue-soft text-brand-blue"
                          : "bg-brand-red-soft text-brand-red"
                      }`}
                    >
                      Module 0{index + 1}
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-ink">{mod.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {mod.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section id="product-video" className="scroll-mt-24 bg-ink py-16 text-paper md:py-22">
          <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-10">
            <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-brand-red/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-red">
                  <Film size={13} aria-hidden="true" />
                  Product demo video
                </span>
                <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                  {product.video.title}
                </h2>
                <p className="mt-4 text-sm leading-7 text-paper/75">{product.video.caption}</p>

                <div className="mt-6 space-y-3 border-t border-paper/15 pt-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-paper/60">
                    How it works
                  </p>
                  {product.workflowSteps.map((wf) => (
                    <div key={wf.step} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-md bg-brand-blue text-xs font-bold text-paper">
                        {wf.step}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-paper">{wf.title}</p>
                        <p className="text-xs leading-5 text-paper/70">{wf.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setVideoModalOpen(true)}
                  className="mt-7 gap-2 rounded-xl"
                >
                  <Expand size={15} aria-hidden="true" />
                  Open theater view
                </Button>
              </div>

              <div className="overflow-hidden rounded-2xl border border-paper/15 bg-black shadow-2xl">
                <video
                  key={product.video.src}
                  src={product.video.src}
                  poster={product.image}
                  controls
                  playsInline
                  preload="metadata"
                  className="aspect-video w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-7 md:py-20 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                Visual gallery
              </p>
              <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
                Inside {product.name}
              </h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {product.gallery.map((item) => (
                  <button
                    key={item.caption}
                    type="button"
                    onClick={() => setLightboxImage(item)}
                    className="group cursor-pointer overflow-hidden rounded-2xl border border-line bg-paper text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-brand-blue/35 hover:shadow-md"
                  >
                    <div className="relative overflow-hidden bg-surface">
                      <img
                        src={item.src}
                        alt={item.alt}
                        className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        loading="lazy"
                      />
                    </div>
                    <p className="p-4 text-xs leading-5 text-muted-foreground">{item.caption}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-2xl border border-line bg-paper p-7 shadow-xs">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-red">
                  Specifications
                </p>
                <dl className="mt-4 divide-y divide-line">
                  {product.specs.map((spec) => (
                    <div key={spec.label} className="flex items-center justify-between gap-4 py-3">
                      <dt className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        {spec.label}
                      </dt>
                      <dd className="text-right text-sm font-semibold text-ink">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-2xl border border-brand-blue/20 bg-brand-blue-soft/45 p-6">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-blue">
                  <Layers size={14} aria-hidden="true" />
                  Ideal environments
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.useCases.map((useCase) => (
                    <span
                      key={useCase}
                      className="rounded-lg border border-line bg-paper px-3 py-1.5 text-xs font-semibold text-ink"
                    >
                      {useCase}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <section className="border-t border-line bg-surface py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-ink">Explore more STOFO products</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                See how software, hardware, and engineering connect across our portfolio.
              </p>
            </div>
            <Button asChild variant="outline" className="rounded-xl bg-paper">
              <Link to="/products">All products</Link>
            </Button>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {siblingProducts.map((item) => (
              <Link
                key={item.slug}
                to={item.path}
                className="flex items-center gap-4 rounded-2xl border border-line bg-paper p-3.5 shadow-2xs transition-all hover:border-brand-blue/35 hover:shadow-md"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="size-16 shrink-0 rounded-xl object-cover"
                  loading="lazy"
                />
                <div className="min-w-0">
                  <p className="truncate font-bold text-ink">{item.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{item.category}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Dialog open={briefOpen} onOpenChange={setBriefOpen}>
        <DialogContent className="max-w-lg rounded-2xl border-line bg-paper p-6 sm:p-7">
          <DialogHeader>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-brand-red-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-red">
              <Sparkles size={12} aria-hidden="true" />
              {product.popupBrief.badge}
            </span>
            <DialogTitle className="mt-3 text-2xl font-bold text-ink">
              {product.popupBrief.headline}
            </DialogTitle>
            <DialogDescription className="mt-2 text-sm leading-6 text-muted-foreground">
              {product.popupBrief.summary}
            </DialogDescription>
          </DialogHeader>

          <ul className="space-y-2.5 py-2">
            {product.popupBrief.takeaways.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-ink">
                <CheckCircle2
                  size={16}
                  className="mt-0.5 shrink-0 text-brand-blue"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <DialogFooter className="gap-2 sm:justify-between">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setBriefOpen(false);
                setVideoModalOpen(true);
              }}
              className="gap-2 rounded-xl"
            >
              <Play size={14} className="text-brand-red" aria-hidden="true" />
              Watch demo video
            </Button>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setBriefOpen(false)}
                className="rounded-xl"
              >
                Explore page
              </Button>
              <Button asChild className="gap-1.5 rounded-xl">
                <Link to="/contact" onClick={() => setBriefOpen(false)}>
                  Inquire <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={videoModalOpen} onOpenChange={setVideoModalOpen}>
        <DialogContent className="max-w-3xl rounded-2xl border-line bg-ink p-5 text-paper sm:p-7">
          <DialogHeader>
            <span className="inline-flex w-fit rounded-full bg-brand-red/20 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-brand-red">
              {product.name} · Video Walkthrough
            </span>
            <DialogTitle className="mt-2 text-xl font-bold text-paper">
              {product.video.title}
            </DialogTitle>
            <DialogDescription className="text-sm text-paper/70">
              {product.video.caption}
            </DialogDescription>
          </DialogHeader>
          <div className="overflow-hidden rounded-xl border border-paper/15 bg-black">
            <video
              key={`modal-${product.video.src}`}
              src={product.video.src}
              poster={product.image}
              controls
              autoPlay
              playsInline
              className="aspect-video w-full object-cover"
            />
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(lightboxImage)} onOpenChange={(open) => !open && setLightboxImage(null)}>
        <DialogContent className="max-w-3xl rounded-2xl border-line bg-paper p-4 sm:p-6">
          {lightboxImage && (
            <>
              <DialogHeader>
                <DialogTitle className="text-lg font-bold text-ink">{product.name}</DialogTitle>
                <DialogDescription className="text-sm text-muted-foreground">
                  {lightboxImage.caption}
                </DialogDescription>
              </DialogHeader>
              <div className="overflow-hidden rounded-xl border border-line bg-surface">
                <img
                  src={lightboxImage.src}
                  alt={lightboxImage.alt}
                  className="max-h-[70vh] w-full object-contain"
                />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

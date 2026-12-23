import { useState } from "react";
import { ArrowUpRight, Mail } from "lucide-react";

import { PageIntro } from "@/components/site/page-intro";
import { ProductDetailPage, ProductsPage } from "@/components/site/pages/products-pages";
import { Button } from "@/components/ui/button";
import { buildContactMailto, STOFO_CONTACT_EMAIL } from "@/lib/contact";
import { services } from "@/lib/site-data";

export { ProductDetailPage, ProductsPage };

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const formData = new FormData(form);
    const href = buildContactMailto({
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      organization: String(formData.get("organization") ?? ""),
      service: String(formData.get("service") ?? ""),
      message: String(formData.get("message") ?? ""),
    });
    window.location.href = href;
    setSubmitted(true);
  }

  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="Let’s build something meaningful."
        description="Tell us about the challenge, the product idea or the technology you are exploring."
      />
      <section className="mx-auto grid max-w-7xl items-start gap-10 px-5 py-12 sm:px-7 md:grid-cols-[0.85fr_1.15fr] md:py-16 lg:px-10">
        <div className="space-y-6">
          <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
            <img
              src="/images/about-studio.jpg"
              alt="STOFO engineering studio"
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="p-7">
              <h2 className="text-2xl font-bold text-ink">Start a conversation.</h2>
              <p className="mt-3 leading-7 text-muted-foreground">
                Share a little context and the email app on your device will open with your message
                ready to send.
              </p>
              <a
                href={`mailto:${STOFO_CONTACT_EMAIL}`}
                className="mt-6 inline-flex max-w-full items-center gap-2.5 break-all rounded-xl border border-line bg-paper px-4 py-2.5 text-sm font-semibold text-brand-blue shadow-2xs transition-colors hover:border-brand-blue/40"
              >
                <Mail size={17} aria-hidden="true" />
                {STOFO_CONTACT_EMAIL}
              </a>
            </div>
          </div>
        </div>
        <form
          onSubmit={handleSubmit}
          className="grid gap-5 rounded-2xl border border-line bg-paper p-6 shadow-xs sm:p-8"
          aria-label="Contact STOFO"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-semibold text-ink">
              Name
              <input
                required
                name="name"
                autoComplete="name"
                className="h-11 rounded-lg border border-input bg-background px-3.5 font-normal outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-ink">
              Email
              <input
                required
                type="email"
                name="email"
                autoComplete="email"
                className="h-11 rounded-lg border border-input bg-background px-3.5 font-normal outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
              />
            </label>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-semibold text-ink">
              Organization <span className="font-normal text-muted-foreground">Optional</span>
              <input
                name="organization"
                autoComplete="organization"
                className="h-11 rounded-lg border border-input bg-background px-3.5 font-normal outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-ink">
              Area of interest
              <select
                name="service"
                defaultValue=""
                className="h-11 rounded-lg border border-input bg-background px-3.5 font-normal outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="">Choose an area</option>
                {services.map((service) => (
                  <option key={service.title} value={service.title}>
                    {service.title}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className="grid gap-2 text-sm font-semibold text-ink">
            Project details
            <textarea
              required
              name="message"
              rows={5}
              className="resize-y rounded-lg border border-input bg-background px-3.5 py-2.5 font-normal outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            />
          </label>
          <div className="flex flex-wrap items-center gap-4">
            <Button type="submit" size="lg" className="gap-2 rounded-lg">
              Prepare email <ArrowUpRight size={16} aria-hidden="true" />
            </Button>
            {submitted && (
              <p role="status" className="text-sm font-medium text-brand-blue">
                Your email app is opening with your message ready to send.
              </p>
            )}
          </div>
        </form>
      </section>
    </>
  );
}

export function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const isPrivacy = kind === "privacy";
  return (
    <>
      <PageIntro
        eyebrow="STOFO Technologies"
        title={isPrivacy ? "Privacy policy" : "Terms & conditions"}
        description={
          isPrivacy
            ? "A starter privacy notice for the STOFO website."
            : "A starter terms page for the STOFO website."
        }
      />
      <section className="mx-auto max-w-3xl px-5 py-12 sm:px-7 md:py-16 lg:px-10">
        <p className="rounded-r-lg border-l-2 border-brand-red bg-surface px-5 py-4 text-sm leading-7 text-muted-foreground">
          This page is an editable draft and should be reviewed and completed by STOFO before
          publication.
        </p>
        <h2 className="mt-8 text-xl font-bold text-ink">
          {isPrivacy ? "Contact enquiries" : "Use of this website"}
        </h2>
        <p className="mt-3 leading-7 text-muted-foreground">
          {isPrivacy
            ? "The contact form prepares a message in your email app. This website does not store the submitted message."
            : "Website descriptions and product visuals are provided for general information. Product details may change as concepts develop."}
        </p>
        <p className="mt-5 leading-7 text-muted-foreground">
          {isPrivacy
            ? "Update this notice to reflect any analytics, cookies, hosting records, or other information practices used by the published site."
            : "Replace this draft with terms reviewed for STOFO’s services, products, and applicable requirements."}
        </p>
      </section>
    </>
  );
}

import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Cpu,
  FileText,
  Layers,
  Mail,
  Paperclip,
  Sparkles,
  Trash2,
  Upload,
  Users,
  Wrench,
} from "lucide-react";

import { PageIntro } from "@/components/site/page-intro";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { buildCareerApplicationMailto, STOFO_CONTACT_EMAIL } from "@/lib/contact";

const interestAreas = [
  {
    id: "software",
    title: "Software and product development",
    detail: "Web platforms, mobile apps, APIs, and scalable digital experiences.",
    focus: ["Frontend & UI Engineering", "Backend & APIs", "Mobile Experiences"],
    icon: Code2,
  },
  {
    id: "iot",
    title: "IoT and embedded systems",
    detail: "Connected hardware, sensors, firmware, and telemetry workflows.",
    focus: ["Microcontrollers & Sensors", "Device Connectivity", "Smart Monitoring"],
    icon: Cpu,
  },
  {
    id: "design",
    title: "Design and prototyping",
    detail: "UI/UX, hardware concepts, and rapid 3D-printed engineering iterations.",
    focus: ["Product & UI/UX Design", "3D Printing & CAD", "Rapid Prototyping"],
    icon: Layers,
  },
] as const;

const cultureHighlights = [
  {
    title: "Curiosity first",
    detail: "We value builders who ask why, test assumptions early, and enjoy learning new tools.",
    icon: Sparkles,
  },
  {
    title: "Cross-disciplinary work",
    detail:
      "Software, hardware, and design sit together—giving you visibility across the whole product.",
    icon: Users,
  },
  {
    title: "Hands-on problem solving",
    detail: "Move from sketches and prototypes to real-world systems that people actually use.",
    icon: Wrench,
  },
] as const;

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

type SubmittedSummary = {
  fullName: string;
  email: string;
  area: string;
  resumeName: string;
  supportingDocuments: string[];
  mailtoHref: string;
};

export function CareersPage() {
  const [selectedAreaId, setSelectedAreaId] = useState<string>(interestAreas[0].id);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [supportingFiles, setSupportingFiles] = useState<File[]>([]);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedSummary | null>(null);

  const selectedArea =
    interestAreas.find((item) => item.id === selectedAreaId) ?? interestAreas[0];

  function handleResumeChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    setResumeFile(file);
    if (file) setFormError(null);
  }

  function handleSupportingChange(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    if (files.length === 0) return;
    setSupportingFiles((prev) => {
      const existingNames = new Set(prev.map((f) => `${f.name}-${f.size}`));
      const uniqueNew = files.filter((f) => !existingNames.has(`${f.name}-${f.size}`));
      return [...prev, ...uniqueNew];
    });
    event.target.value = "";
  }

  function removeSupportingFile(indexToRemove: number) {
    setSupportingFiles((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    if (!resumeFile) {
      setFormError("Please attach your resume or CV before submitting your application.");
      return;
    }

    setFormError(null);
    const formData = new FormData(form);
    const fullName = String(formData.get("fullName") ?? "");
    const email = String(formData.get("email") ?? "");
    const phone = String(formData.get("phone") ?? "");
    const area = String(formData.get("area") ?? selectedArea.title);
    const portfolioUrl = String(formData.get("portfolioUrl") ?? "");
    const coverNote = String(formData.get("coverNote") ?? "");
    const supportingNames = supportingFiles.map(
      (file) => `${file.name} (${formatFileSize(file.size)})`,
    );

    const mailtoHref = buildCareerApplicationMailto({
      fullName,
      email,
      phone,
      area,
      portfolioUrl,
      resumeName: `${resumeFile.name} (${formatFileSize(resumeFile.size)})`,
      supportingDocuments: supportingNames,
      coverNote,
    });

    window.location.href = mailtoHref;
    setSubmitted({
      fullName,
      email,
      area,
      resumeName: `${resumeFile.name} (${formatFileSize(resumeFile.size)})`,
      supportingDocuments: supportingNames,
      mailtoHref,
    });
  }

  function resetApplication() {
    setSubmitted(null);
    setResumeFile(null);
    setSupportingFiles([]);
    setFormError(null);
  }

  return (
    <>
      <PageIntro
        eyebrow="Career"
        title="Build at the intersection of disciplines."
        description="STOFO works across software, connected systems, automation and product engineering. We value curiosity, collaboration and thoughtful problem solving."
      />

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-7 md:py-20 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div className="relative overflow-hidden rounded-2xl border border-line bg-surface shadow-lg">
            <img
              src="/images/careers-collab.jpg"
              alt="Engineers and product designers collaborating around laptops and IoT prototypes"
              className="aspect-[16/10] w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent"
            />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-paper/40 bg-paper/92 px-4 py-3 backdrop-blur-md">
              <span className="text-xs font-bold text-ink">
                Collaborative R&D & Product Environment
              </span>
              <span className="rounded-full bg-brand-red-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand-red">
                Software · Hardware · Design
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-paper p-7 shadow-xs sm:p-9">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-blue">
              Join the team
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink">
              Bring your perspective.
            </h2>
            <p className="mt-4 leading-7 text-muted-foreground">
              If you are interested in building practical technology and learning across
              disciplines, explore our focus areas below and submit your application with your
              resume and supporting documents.
            </p>
            <div className="mt-6 rounded-xl border border-brand-blue/20 bg-brand-blue-soft/45 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                Selected focus
              </p>
              <p className="mt-1 text-base font-bold text-ink">{selectedArea.title}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {selectedArea.focus.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-line bg-paper px-2.5 py-1 text-xs font-medium text-ink"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Button asChild size="lg" className="gap-2 rounded-xl shadow-sm">
                <a href="#application-form">
                  Apply now <ArrowDown size={16} aria-hidden="true" />
                </a>
              </Button>
              <a
                href={`mailto:${STOFO_CONTACT_EMAIL}?subject=${encodeURIComponent(`Career enquiry - ${selectedArea.title}`)}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue hover:underline"
              >
                <Mail size={15} aria-hidden="true" />
                {STOFO_CONTACT_EMAIL}
              </a>
            </div>
          </div>
        </div>
      </section>

      <Reveal>
        <section className="border-y border-line bg-surface">
          <div className="mx-auto max-w-7xl px-5 py-14 sm:px-7 md:py-20 lg:px-10">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-brand-red">
                  Areas of interest
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink">
                  Where you can contribute
                </h2>
              </div>
              <p className="text-sm text-muted-foreground">
                Select an area to pre-fill your application role below.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {interestAreas.map(({ id, title, detail, focus, icon: Icon }) => {
                const isSelected = id === selectedArea.id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSelectedAreaId(id)}
                    className={`flex cursor-pointer flex-col rounded-2xl border p-6 text-left transition-all ${
                      isSelected
                        ? "border-brand-blue bg-paper shadow-md"
                        : "border-line bg-paper/80 hover:border-brand-blue/35 hover:bg-paper hover:shadow-sm"
                    }`}
                  >
                    <div
                      className={`flex size-11 items-center justify-center rounded-xl transition-colors ${
                        isSelected
                          ? "bg-brand-blue text-paper"
                          : "bg-brand-blue-soft text-brand-blue"
                      }`}
                    >
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-ink">{title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{detail}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-line pt-4">
                      {focus.map((item) => (
                        <span
                          key={item}
                          className="rounded-md bg-surface px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-7 md:py-16 lg:px-10">
          <div className="grid gap-5 md:grid-cols-3">
            {cultureHighlights.map(({ title, detail, icon: Icon }, index) => (
              <div
                key={title}
                className="rounded-2xl border border-line bg-paper p-6 shadow-2xs transition-all hover:border-brand-blue/30 hover:shadow-sm"
              >
                <div
                  className={`inline-flex size-10 items-center justify-center rounded-lg ${
                    index === 1
                      ? "bg-brand-red-soft text-brand-red"
                      : "bg-brand-blue-soft text-brand-blue"
                  }`}
                >
                  <Icon size={18} aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{detail}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section
          id="application-form"
          className="scroll-mt-24 border-t border-line bg-surface py-16 md:py-22"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-10">
            <div className="mb-10 max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-blue-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-blue">
                Application submission
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Submit your application
              </h2>
              <p className="mt-3 text-base leading-7 text-muted-foreground">
                Complete your candidate profile and attach your resume along with any supporting
                documents such as portfolios, transcripts, or project samples.
              </p>
            </div>

            <div className="grid items-start gap-8 lg:grid-cols-[0.78fr_1.22fr]">
              <aside className="space-y-5">
                <div className="rounded-2xl border border-line bg-paper p-6 shadow-xs">
                  <h3 className="text-lg font-bold text-ink">Required & helpful documents</h3>
                  <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-brand-blue"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="text-ink">Resume / CV (Required):</strong> PDF or Word
                        document summarizing your education, skills, and experience.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-brand-blue"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="text-ink">Supporting documents (Optional):</strong>{" "}
                        Cover letter, project portfolio, academic transcripts, or certificates.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-brand-blue"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="text-ink">Links:</strong> GitHub, portfolio website, or
                        LinkedIn profile if applicable.
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-brand-blue/20 bg-brand-blue-soft/55 p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                    How submission works
                  </p>
                  <p className="mt-2 text-sm leading-6 text-foreground">
                    Submitting prepares a structured application email to{" "}
                    <span className="font-semibold">{STOFO_CONTACT_EMAIL}</span> with your
                    details and attached document checklist. Remember to verify your selected files
                    are attached in your email client before sending.
                  </p>
                </div>
              </aside>

              {submitted ? (
                <div
                  role="status"
                  className="rounded-2xl border border-brand-blue/30 bg-paper p-7 shadow-sm sm:p-9"
                >
                  <div className="inline-flex size-12 items-center justify-center rounded-xl bg-brand-blue-soft text-brand-blue">
                    <CheckCircle2 size={24} aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-2xl font-bold text-ink">
                    Application prepared for {submitted.fullName}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Your email client is opening with your application summary addressed to{" "}
                    <span className="font-semibold text-ink">{STOFO_CONTACT_EMAIL}</span>. Please
                    ensure your resume and selected documents are attached before sending.
                  </p>

                  <dl className="mt-6 grid gap-4 rounded-xl border border-line bg-surface p-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-bold uppercase text-muted-foreground">Email</dt>
                      <dd className="mt-1 font-medium text-ink">{submitted.email}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-bold uppercase text-muted-foreground">
                        Area of interest
                      </dt>
                      <dd className="mt-1 font-medium text-ink">{submitted.area}</dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-bold uppercase text-muted-foreground">
                        Resume / CV
                      </dt>
                      <dd className="mt-1 flex items-center gap-2 font-medium text-ink">
                        <FileText size={15} className="text-brand-blue" aria-hidden="true" />
                        {submitted.resumeName}
                      </dd>
                    </div>
                    {submitted.supportingDocuments.length > 0 && (
                      <div className="sm:col-span-2">
                        <dt className="text-xs font-bold uppercase text-muted-foreground">
                          Supporting documents
                        </dt>
                        <dd className="mt-1.5 flex flex-wrap gap-2">
                          {submitted.supportingDocuments.map((doc) => (
                            <span
                              key={doc}
                              className="inline-flex items-center gap-1.5 rounded-md border border-line bg-paper px-2.5 py-1 text-xs font-medium text-ink"
                            >
                              <Paperclip size={12} className="text-brand-red" aria-hidden="true" />
                              {doc}
                            </span>
                          ))}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button asChild className="gap-2 rounded-xl">
                      <a href={submitted.mailtoHref}>
                        Re-open email draft <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={resetApplication}
                      className="rounded-xl"
                    >
                      Submit another application
                    </Button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  aria-label="Career application form"
                  className="grid gap-5 rounded-2xl border border-line bg-paper p-6 shadow-xs sm:p-8"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="grid gap-2 text-sm font-semibold text-ink">
                      Full name
                      <input
                        required
                        name="fullName"
                        autoComplete="name"
                        placeholder="Your full name"
                        className="h-11 rounded-xl border border-input bg-background px-3.5 font-normal outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                      />
                    </label>
                    <label className="grid gap-2 text-sm font-semibold text-ink">
                      Email address
                      <input
                        required
                        type="email"
                        name="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        className="h-11 rounded-xl border border-input bg-background px-3.5 font-normal outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                      />
                    </label>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="grid gap-2 text-sm font-semibold text-ink">
                      Phone number{" "}
                      <span className="font-normal text-muted-foreground">Optional</span>
                      <input
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        placeholder="+91 ..."
                        className="h-11 rounded-xl border border-input bg-background px-3.5 font-normal outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                      />
                    </label>
                    <label className="grid gap-2 text-sm font-semibold text-ink">
                      Area of interest
                      <select
                        name="area"
                        value={selectedArea.title}
                        onChange={(e) => {
                          const matched = interestAreas.find((a) => a.title === e.target.value);
                          if (matched) setSelectedAreaId(matched.id);
                        }}
                        className="h-11 rounded-xl border border-input bg-background px-3.5 font-normal outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {interestAreas.map((area) => (
                          <option key={area.id} value={area.title}>
                            {area.title}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <label className="grid gap-2 text-sm font-semibold text-ink">
                    Portfolio, GitHub, or LinkedIn URL{" "}
                    <span className="font-normal text-muted-foreground">Optional</span>
                    <input
                      type="url"
                      name="portfolioUrl"
                      placeholder="https://..."
                      className="h-11 rounded-xl border border-input bg-background px-3.5 font-normal outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                    />
                  </label>

                  <div className="grid gap-2">
                    <span className="text-sm font-semibold text-ink">
                      Resume / CV <span className="text-brand-red">*</span>
                    </span>
                    <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-brand-blue/40 bg-brand-blue-soft/30 px-4 py-6 text-center transition-colors hover:border-brand-blue hover:bg-brand-blue-soft/55">
                      <Upload size={20} className="text-brand-blue" aria-hidden="true" />
                      <span className="mt-2 text-sm font-semibold text-ink">
                        {resumeFile
                          ? "Replace selected resume"
                          : "Click to upload your resume or CV"}
                      </span>
                      <span className="mt-1 text-xs text-muted-foreground">
                        PDF, DOC, or DOCX
                      </span>
                      <input
                        type="file"
                        name="resume"
                        accept=".pdf,.doc,.docx"
                        onChange={handleResumeChange}
                        className="sr-only"
                      />
                    </label>
                    {resumeFile && (
                      <div className="flex items-center justify-between gap-3 rounded-xl border border-line bg-surface px-3.5 py-2.5 text-sm">
                        <span className="flex min-w-0 items-center gap-2 font-medium text-ink">
                          <FileText size={16} className="shrink-0 text-brand-blue" aria-hidden="true" />
                          <span className="truncate">{resumeFile.name}</span>
                          <span className="shrink-0 text-xs text-muted-foreground">
                            ({formatFileSize(resumeFile.size)})
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() => setResumeFile(null)}
                          aria-label="Remove resume"
                          className="cursor-pointer rounded-md p-1 text-muted-foreground transition-colors hover:bg-paper hover:text-brand-red"
                        >
                          <Trash2 size={15} aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="grid gap-2">
                    <span className="text-sm font-semibold text-ink">
                      Additional / required documents{" "}
                      <span className="font-normal text-muted-foreground">
                        Optional (cover letter, portfolio, transcripts, certificates)
                      </span>
                    </span>
                    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-dashed border-line bg-surface/60 px-4 py-4 transition-colors hover:border-brand-blue/40 hover:bg-surface">
                      <span className="flex items-center gap-3 text-sm text-muted-foreground">
                        <Paperclip size={18} className="shrink-0 text-brand-red" aria-hidden="true" />
                        <span>Attach one or more supporting documents (PDF, DOC, PNG, JPG)</span>
                      </span>
                      <span className="shrink-0 rounded-lg border border-line bg-paper px-3 py-1.5 text-xs font-semibold text-ink shadow-2xs">
                        Add files
                      </span>
                      <input
                        type="file"
                        multiple
                        accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                        onChange={handleSupportingChange}
                        className="sr-only"
                      />
                    </label>
                    {supportingFiles.length > 0 && (
                      <ul className="space-y-2">
                        {supportingFiles.map((file, idx) => (
                          <li
                            key={`${file.name}-${file.size}`}
                            className="flex items-center justify-between gap-3 rounded-xl border border-line bg-surface px-3.5 py-2 text-sm"
                          >
                            <span className="flex min-w-0 items-center gap-2 text-ink">
                              <Paperclip
                                size={14}
                                className="shrink-0 text-brand-red"
                                aria-hidden="true"
                              />
                              <span className="truncate">{file.name}</span>
                              <span className="shrink-0 text-xs text-muted-foreground">
                                ({formatFileSize(file.size)})
                              </span>
                            </span>
                            <button
                              type="button"
                              onClick={() => removeSupportingFile(idx)}
                              aria-label={`Remove ${file.name}`}
                              className="cursor-pointer rounded-md p-1 text-muted-foreground transition-colors hover:bg-paper hover:text-brand-red"
                            >
                              <Trash2 size={14} aria-hidden="true" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <label className="grid gap-2 text-sm font-semibold text-ink">
                    Cover note / tell us about your work
                    <textarea
                      required
                      name="coverNote"
                      rows={4}
                      placeholder="Share your background, projects you've built, or what excites you about STOFO..."
                      className="resize-y rounded-xl border border-input bg-background px-3.5 py-2.5 font-normal outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                    />
                  </label>

                  {formError && (
                    <p
                      role="alert"
                      className="rounded-xl border border-brand-red/30 bg-brand-red-soft px-4 py-2.5 text-sm font-medium text-brand-red"
                    >
                      {formError}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <Button type="submit" size="lg" className="gap-2 rounded-xl px-7 shadow-sm">
                      Submit application <ArrowUpRight size={16} aria-hidden="true" />
                    </Button>
                    <p className="text-xs text-muted-foreground">
                      Sent directly to <span className="font-medium text-ink">{STOFO_CONTACT_EMAIL}</span>
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </Reveal>
    </>
  );
}

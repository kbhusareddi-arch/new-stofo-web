export const STOFO_CONTACT_EMAIL = "hello@stofotechnologies.com";

export type ContactMessage = {
  name: string;
  email: string;
  organization?: string;
  service?: string;
  message: string;
};

export type CareerApplication = {
  fullName: string;
  email: string;
  phone?: string;
  area: string;
  portfolioUrl?: string;
  resumeName: string;
  supportingDocuments: string[];
  coverNote: string;
};

export function buildContactMailto(values: ContactMessage): string {
  const subject = `Project enquiry from ${values.name.trim()}`;
  const body = [
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Organization: ${values.organization?.trim() || "Not provided"}`,
    `Area of interest: ${values.service?.trim() || "Not specified"}`,
    "",
    values.message.trim(),
  ].join("\n");
  const query = new URLSearchParams({ subject, body });

  return `mailto:${STOFO_CONTACT_EMAIL}?${query.toString()}`;
}

export function buildCareerApplicationMailto(values: CareerApplication): string {
  const subject = `Career application: ${values.fullName.trim()} (${values.area.trim()})`;
  const docsList =
    values.supportingDocuments.length > 0
      ? values.supportingDocuments.join(", ")
      : "None";

  const body = [
    `Full Name: ${values.fullName.trim()}`,
    `Email: ${values.email.trim()}`,
    `Phone: ${values.phone?.trim() || "Not provided"}`,
    `Area of interest: ${values.area.trim()}`,
    `Portfolio / LinkedIn / GitHub: ${values.portfolioUrl?.trim() || "Not provided"}`,
    `Resume attached: ${values.resumeName}`,
    `Supporting documents: ${docsList}`,
    "",
    "Candidate note:",
    values.coverNote.trim(),
  ].join("\n");
  const query = new URLSearchParams({ subject, body });

  return `mailto:${STOFO_CONTACT_EMAIL}?${query.toString()}`;
}

export type ProjectIdea = {
  name: string;
  email: string;
  title: string;
  domain: string;
  description: string;
};

export function buildProjectIdeaMailto(values: ProjectIdea): string {
  const subject = `Project idea submission: ${values.title.trim()}`;
  const body = [
    `Submitted by: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Project Title: ${values.title.trim()}`,
    `Domain / Category: ${values.domain.trim()}`,
    "",
    "Project Idea:",
    values.description.trim(),
  ].join("\n");
  const query = new URLSearchParams({ subject, body });

  return `mailto:${STOFO_CONTACT_EMAIL}?${query.toString()}`;
}

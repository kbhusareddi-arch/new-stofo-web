import { describe, expect, it } from "vitest";

import { buildCareerApplicationMailto, buildContactMailto } from "@/lib/contact";

describe("STOFO contact email", () => {
  it("prepares an enquiry for the supplied STOFO address with the form details", () => {
    const mailto = new URL(
      buildContactMailto({
        name: "Krishna Bhusareddi",
        email: "krishna@example.com",
        organization: "STOFO",
        service: "Product engineering",
        message: "I would like to discuss a project.",
      }),
    );

    expect(mailto.protocol).toBe("mailto:");
    expect(mailto.pathname).toBe("hello@stofotechnologies.com");
    expect(mailto.searchParams.get("subject")).toBe("Project enquiry from Krishna Bhusareddi");
    expect(mailto.searchParams.get("body")).toContain("Email: krishna@example.com");
    expect(mailto.searchParams.get("body")).toContain("Area of interest: Product engineering");
    expect(mailto.searchParams.get("body")).toContain("I would like to discuss a project.");
  });

  it("prepares a career application mailto with candidate details and document names", () => {
    const mailto = new URL(
      buildCareerApplicationMailto({
        fullName: "Aarav Sharma",
        email: "aarav@example.com",
        phone: "+91 98765 43210",
        area: "IoT and embedded systems",
        portfolioUrl: "https://github.com/aarav",
        resumeName: "aarav-resume.pdf",
        supportingDocuments: ["portfolio.pdf", "transcript.pdf"],
        coverNote: "Interested in embedded firmware and connected hardware.",
      }),
    );

    expect(mailto.protocol).toBe("mailto:");
    expect(mailto.pathname).toBe("hello@stofotechnologies.com");
    expect(mailto.searchParams.get("subject")).toBe(
      "Career application: Aarav Sharma (IoT and embedded systems)",
    );
    expect(mailto.searchParams.get("body")).toContain("Resume attached: aarav-resume.pdf");
    expect(mailto.searchParams.get("body")).toContain(
      "Supporting documents: portfolio.pdf, transcript.pdf",
    );
    expect(mailto.searchParams.get("body")).toContain(
      "Interested in embedded firmware and connected hardware.",
    );
  });
});

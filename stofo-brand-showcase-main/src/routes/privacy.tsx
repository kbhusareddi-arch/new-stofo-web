import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/pages/standard-pages";
import { pageMeta } from "@/lib/site-data";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: pageMeta("Privacy policy", "A draft privacy notice for the STOFO Technologies website.") }),
  component: () => <LegalPage kind="privacy" />,
});
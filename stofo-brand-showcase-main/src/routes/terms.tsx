import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/pages/standard-pages";
import { pageMeta } from "@/lib/site-data";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: pageMeta("Terms & conditions", "A draft terms page for the STOFO Technologies website.") }),
  component: () => <LegalPage kind="terms" />,
});
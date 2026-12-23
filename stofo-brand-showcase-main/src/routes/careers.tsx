import { createFileRoute } from "@tanstack/react-router";
import { CareersPage } from "@/components/site/pages/careers-page";
import { pageMeta } from "@/lib/site-data";

export const Route = createFileRoute("/careers")({
  head: () => ({ meta: pageMeta("Careers", "Explore opportunities to build across software, connected systems, automation, and product engineering with STOFO Technologies.") }),
  component: CareersPage,
});
import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/site/pages/about-page";
import { pageMeta } from "@/lib/site-data";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: pageMeta("About", "Meet STOFO Technologies, an engineering team working across software, connected systems, automation, and product innovation.") }),
  component: AboutPage,
});
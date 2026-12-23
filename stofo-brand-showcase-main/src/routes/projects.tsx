import { createFileRoute } from "@tanstack/react-router";
import { ProjectsPage } from "@/components/site/pages/projects-page";
import { pageMeta } from "@/lib/site-data";

export const Route = createFileRoute("/projects")({
  head: () => ({ meta: pageMeta("Projects", "Explore STOFO product initiatives across mobility technology, connected monitoring, automation, prototyping, and campus services.") }),
  component: ProjectsPage,
});
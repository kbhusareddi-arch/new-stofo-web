import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/site/pages/standard-pages";
import { pageMeta } from "@/lib/site-data";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: pageMeta("Contact", "Start a conversation with STOFO Technologies about software, IoT, automation, hardware, and product engineering.") }),
  component: ContactPage,
});
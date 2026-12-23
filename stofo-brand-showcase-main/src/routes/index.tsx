import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/site/pages/home-page";
import { pageMeta } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({ meta: pageMeta("Home", "Building technology and creating impact through software, IoT, automation, and product engineering.") }),
  component: Index,
});

function Index() {
  return <HomePage />;
}

import { createFileRoute } from "@tanstack/react-router";
import { ProductDetailPage } from "@/components/site/pages/standard-pages";
import { pageMeta } from "@/lib/site-data";

export const Route = createFileRoute("/products/campulse")({
  head: () => ({ meta: pageMeta("Campulse", "A campus technology platform connecting campus experiences, information, and digital services.") }),
  component: () => <ProductDetailPage slug="campulse" />,
});
import { createFileRoute } from "@tanstack/react-router";
import { ProductDetailPage } from "@/components/site/pages/standard-pages";
import { pageMeta } from "@/lib/site-data";

export const Route = createFileRoute("/products/smart-vending")({
  head: () => ({ meta: pageMeta("Smart Vending Machine", "An intelligent automated vending solution combining smart hardware, digital interfaces, and technology-driven management.") }),
  component: () => <ProductDetailPage slug="smart-vending" />,
});
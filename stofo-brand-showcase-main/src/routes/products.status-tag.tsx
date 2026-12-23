import { createFileRoute } from "@tanstack/react-router";
import { ProductDetailPage } from "@/components/site/pages/standard-pages";
import { pageMeta } from "@/lib/site-data";

export const Route = createFileRoute("/products/status-tag")({
  head: () => ({ meta: pageMeta("Status Tag", "A smart tag-based technology product for status visibility and connected monitoring through hardware and software.") }),
  component: () => <ProductDetailPage slug="status-tag" />,
});
import { createFileRoute } from "@tanstack/react-router";
import { ProductsPage } from "@/components/site/pages/standard-pages";
import { pageMeta } from "@/lib/site-data";

export const Route = createFileRoute("/products/")({
  head: () => ({ meta: pageMeta("Products", "Explore STOFO products across mobility technology, IoT, smart automation, product prototyping, and campus technology.") }),
  component: ProductsPage,
});
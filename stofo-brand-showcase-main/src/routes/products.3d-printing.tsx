import { createFileRoute } from "@tanstack/react-router";
import { ProductDetailPage } from "@/components/site/pages/standard-pages";
import { pageMeta } from "@/lib/site-data";

export const Route = createFileRoute("/products/3d-printing")({
  head: () => ({ meta: pageMeta("3D Printing", "Turn digital designs into physical products through 3D printing, rapid prototyping, and customized product development.") }),
  component: () => <ProductDetailPage slug="3d-printing" />,
});
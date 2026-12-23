import { createFileRoute } from "@tanstack/react-router";
import { ProductDetailPage } from "@/components/site/pages/standard-pages";
import { pageMeta } from "@/lib/site-data";

export const Route = createFileRoute("/products/driveme")({
  head: () => ({ meta: pageMeta("DriveMe", "A digital platform designed to simplify driving education by connecting learners and trainers through technology.") }),
  component: () => <ProductDetailPage slug="driveme" />,
});
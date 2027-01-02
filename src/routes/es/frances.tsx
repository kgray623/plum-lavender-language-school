import { createFileRoute } from "@tanstack/react-router";

import { FrenchPage } from "@/components/site/FrenchPage";
import { pageHead, pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/es/frances")({
  staticData: { sitemap: true },
  head: () => pageHead(pageSeo.frances),
  component: () => <FrenchPage lang="es" />,
});
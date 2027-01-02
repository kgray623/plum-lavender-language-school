import { createFileRoute } from "@tanstack/react-router";

import { FrenchPage } from "@/components/site/FrenchPage";
import { pageHead, pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/french")({
  staticData: { sitemap: true },
  head: () => pageHead(pageSeo.french),
  component: () => <FrenchPage lang="en" />,
});
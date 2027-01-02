import { createFileRoute } from "@tanstack/react-router";
import { BusinessEnglishPage } from "@/components/site/BusinessEnglishPage";
import { pageHead, pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/es/ingles-de-negocios")({
  staticData: { sitemap: true },
  head: () => pageHead(pageSeo.inglesNegocios),
  component: () => <BusinessEnglishPage lang="es" />,
});
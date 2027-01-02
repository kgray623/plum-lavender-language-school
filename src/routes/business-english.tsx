import { createFileRoute } from "@tanstack/react-router";
import { BusinessEnglishPage } from "@/components/site/BusinessEnglishPage";
import { pageHead, pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/business-english")({
  staticData: { sitemap: true },
  head: () => pageHead(pageSeo.businessEnglish),
  component: () => <BusinessEnglishPage lang="en" />,
});
import { createFileRoute } from "@tanstack/react-router";

import { EnrollPage } from "@/components/site/EnrollPage";
import { pageHead, pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/enroll")({
  staticData: { sitemap: true },
  head: () => pageHead({ ...pageSeo.enroll }),
  component: () => <EnrollPage lang="en" />,
});

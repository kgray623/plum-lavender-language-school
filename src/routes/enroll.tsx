import { createFileRoute } from "@tanstack/react-router";

import { EnrollPage } from "@/components/site/EnrollPage";
import { enrollmentSearch } from "@/lib/enrollment";
import { pageHead, pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/enroll")({
  validateSearch: enrollmentSearch,
  staticData: { sitemap: true },
  head: () => pageHead({ ...pageSeo.enroll }),
  component: Page,
});

function Page() {
  const { plan } = Route.useSearch();
  return <EnrollPage lang="en" plan={plan} />;
}

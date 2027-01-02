import { createFileRoute } from "@tanstack/react-router";

import { EnrollPage } from "@/components/site/EnrollPage";
import { enrollmentSearch } from "@/lib/enrollment";
import { pageHead, pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/es/inscribirse")({
  validateSearch: enrollmentSearch,
  staticData: { sitemap: true },
  head: () => pageHead({ ...pageSeo.inscribirse }),
  component: Page,
});

function Page() {
  const { plan } = Route.useSearch();
  return <EnrollPage lang="es" plan={plan} />;
}

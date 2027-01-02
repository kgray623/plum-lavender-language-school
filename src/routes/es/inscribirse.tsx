import { createFileRoute } from "@tanstack/react-router";

import { EnrollPage } from "@/components/site/EnrollPage";
import { pageHead, pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/es/inscribirse")({
  staticData: { sitemap: true },
  head: () => pageHead({ ...pageSeo.inscribirse }),
  component: () => <EnrollPage lang="es" />,
});

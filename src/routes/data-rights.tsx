import { createFileRoute } from "@tanstack/react-router";

import { LegalPage, legalHead } from "@/components/site/LegalPage";
import { dataRightsDoc } from "@/lib/content-legal";

export const Route = createFileRoute("/data-rights")({
  staticData: { sitemap: true },
  head: () => legalHead(dataRightsDoc),
  component: Page,
});

function Page() {
  return <LegalPage doc={dataRightsDoc} />;
}

import { createFileRoute } from "@tanstack/react-router";

import { LegalPage, legalHead } from "@/components/site/LegalPage";
import { accessibilityDoc } from "@/lib/content-legal";

export const Route = createFileRoute("/accessibility")({
  staticData: { sitemap: true },
  head: () => legalHead(accessibilityDoc),
  component: Page,
});

function Page() {
  return <LegalPage doc={accessibilityDoc} />;
}

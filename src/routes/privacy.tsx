import { createFileRoute } from "@tanstack/react-router";

import { LegalPage, legalHead } from "@/components/site/LegalPage";
import { privacyDoc } from "@/lib/content-legal";

export const Route = createFileRoute("/privacy")({
  staticData: { sitemap: true },
  head: () => legalHead(privacyDoc),
  component: Page,
});

function Page() {
  return <LegalPage doc={privacyDoc} />;
}

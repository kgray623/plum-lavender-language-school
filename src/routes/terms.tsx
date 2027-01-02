import { createFileRoute } from "@tanstack/react-router";

import { LegalPage, legalHead } from "@/components/site/LegalPage";
import { termsDoc } from "@/lib/content-legal";

export const Route = createFileRoute("/terms")({
  head: () => legalHead(termsDoc),
  component: Page,
});

function Page() {
  return <LegalPage doc={termsDoc} />;
}

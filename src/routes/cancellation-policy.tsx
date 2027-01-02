import { createFileRoute } from "@tanstack/react-router";

import { LegalPage, legalHead } from "@/components/site/LegalPage";
import { cancellationDoc } from "@/lib/content-legal";

export const Route = createFileRoute("/cancellation-policy")({
  head: () => legalHead(cancellationDoc),
  component: Page,
});

function Page() {
  return <LegalPage doc={cancellationDoc} />;
}

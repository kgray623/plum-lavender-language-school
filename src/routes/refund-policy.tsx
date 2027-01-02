import { createFileRoute } from "@tanstack/react-router";

import { LegalPage, legalHead } from "@/components/site/LegalPage";
import { refundDoc } from "@/lib/content-legal";

export const Route = createFileRoute("/refund-policy")({
  head: () => legalHead(refundDoc),
  component: Page,
});

function Page() {
  return <LegalPage doc={refundDoc} />;
}

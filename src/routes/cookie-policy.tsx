import { createFileRoute } from "@tanstack/react-router";

import { LegalPage, legalHead } from "@/components/site/LegalPage";
import { cookieDoc } from "@/lib/content-legal";

export const Route = createFileRoute("/cookie-policy")({
  head: () => legalHead(cookieDoc),
  component: Page,
});

function Page() {
  return <LegalPage doc={cookieDoc} />;
}

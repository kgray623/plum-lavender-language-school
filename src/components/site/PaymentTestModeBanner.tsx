import { getPaddleEnvironment } from "@/lib/paddle";
import { paymentCopy } from "@/lib/content";
export function PaymentTestModeBanner() {
  if (getPaddleEnvironment() !== "sandbox") return null;
  return <div className="border-b border-border bg-sunshine px-4 py-2 text-center text-xs text-foreground">{paymentCopy.testBanner} <a href="https://docs.lovable.dev/features/payments#test-and-live-environments" target="_blank" rel="noreferrer" className="underline">{paymentCopy.readMore}</a></div>;
}
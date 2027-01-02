import { createFileRoute } from "@tanstack/react-router";
import { createElement, useEffect, useRef } from "react";

import { CheckList, Em, Heading, Section } from "@/components/site/parts";
import { SiteLayout } from "@/components/site/SiteLayout";
import { adultsCopy, packageIncludes } from "@/lib/content";

const STRIPE_PUBLISHABLE_KEY =
  "pk_live_51KPtKrKyhh1EIDAJ40XGhK9ms8MnaHITu4hRose3TxN06IMh7JVHxWrdFk5KzTjiHjYLXE2vq4AipgWyPhg7eJuc004DSuVKKt";

const STRIPE_PRICING_TABLES = [
  {
    id: "regular-english",
    eyebrow: "Regular English",
    title: "Regular English Classes",
    subtitle: "Private 1-on-1 online English lessons for children and adults.",
    pricingTableId: "prctbl_1SMzgpKyhh1EIDAJ5uAeE8nQ",
  },
  {
    id: "business-english",
    eyebrow: "Business English",
    title: "Business English Classes",
    subtitle: "Private 1-on-1 English coaching tailored for workplace communication.",
    pricingTableId: "prctbl_1UqeS3Kyhh1EIDAJyk8u7R2A",
  },
  {
    id: "french",
    eyebrow: "French",
    title: "French Classes",
    subtitle: "Private 1-on-1 online French lessons with experienced teachers.",
    pricingTableId: "prctbl_1UqeTdKyhh1EIDAJGlNE26iC",
  },
] as const;

function StripePricingTable({ pricingTableId, title }: { pricingTableId: string; title: string }) {
  const ref = useRef<HTMLElement>(null);
  // Stripe's embedded frame has no name of its own; give it one so screen readers can announce it.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let observer: MutationObserver | undefined;
    let cancelled = false;
    void customElements.whenDefined("stripe-pricing-table").then(() => {
      if (cancelled) return;
      const root = el.shadowRoot ?? el;
      const label = () => root.querySelectorAll("iframe").forEach((frame) => { if (!frame.title) frame.title = title; });
      label();
      observer = new MutationObserver(label);
      observer.observe(root, { childList: true, subtree: true });
    });
    return () => { cancelled = true; observer?.disconnect(); };
  }, [title]);
  useEffect(() => {
    const src = "https://js.stripe.com/v3/pricing-table.js";
    if (!document.querySelector(`script[src="${src}"]`)) {
      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      document.head.appendChild(script);
    }
  }, []);

  return createElement("stripe-pricing-table", {
    ref,
    "pricing-table-id": pricingTableId,
    "publishable-key": STRIPE_PUBLISHABLE_KEY,
  });
}

export const Route = createFileRoute("/enroll")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Enroll — US English Teachers" },
      { name: "description", content: "Plan details and live Stripe checkout for private online English and French classes." },
      { property: "og:title", content: "Enroll — US English Teachers" },
      { property: "og:description", content: "Plan details and live Stripe checkout for private online English and French classes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <SiteLayout>
      <section className="bg-wash px-5 py-16 sm:px-8 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
          <Heading as="h1" eyebrow="Enroll" sub="All prices are in USD. Payments are processed securely by Stripe.">
            Plan <Em>Details</Em>
          </Heading>
          <div className="rounded-[1.75rem] bg-card p-8 shadow-soft">
            <p className="font-semibold">Each package includes:</p>
            <CheckList items={packageIncludes} className="mt-4" />
          </div>
        </div>
      </section>

      {STRIPE_PRICING_TABLES.map((table, idx) => (
        <Section key={table.id} id={table.id} tone={idx % 2 === 1 ? "soft" : "plain"}>
          <Heading eyebrow={table.eyebrow} sub={table.subtitle}>
            {table.title}
          </Heading>
          <div className="mt-10 rounded-[1.75rem] border border-border bg-card p-4 shadow-soft sm:p-6">
            <StripePricingTable pricingTableId={table.pricingTableId} title={`${table.title} — plans and secure Stripe checkout`} />
          </div>
        </Section>
      ))}

      <Section tone="soft" id="group-discount">
        <div className="rounded-[1.75rem] bg-card p-8 shadow-soft md:p-10">
          <p className="eyebrow text-primary">Group discount</p>
          {adultsCopy.group.map((g) => (
            <p key={g} className="mt-3 text-lg leading-relaxed">
              {g}
            </p>
          ))}
        </div>
      </Section>
    </SiteLayout>
  );
}

import { createElement, useEffect, useRef } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { selectedPricingTable, stripePricingTables } from "@/lib/enrollment";

import { rich } from "@/components/site/LegalPage";
import { btn, CheckList, Em, Heading, Section } from "@/components/site/parts";
import { SiteLayout } from "@/components/site/SiteLayout";
import { adultsCopy, enrollCopy, packageIncludes } from "@/lib/content";
import { adultas, inscribirseCopy } from "@/lib/content-es";
import { cancellationWording, cancellationWordingEs } from "@/lib/content-legal";

const STRIPE_PUBLISHABLE_KEY =
  "pk_live_51KPtKrKyhh1EIDAJ40XGhK9ms8MnaHITu4hRose3TxN06IMh7JVHxWrdFk5KzTjiHjYLXE2vq4AipgWyPhg7eJuc004DSuVKKt";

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

/** The enrollment page, shared by /enroll (English) and /es/inscribirse (Spanish). */
export function EnrollPage({ lang, plan }: { lang: "en" | "es"; plan?: string | undefined }) {
  const hash = useLocation({ select: (location) => location.hash });
  const selected = selectedPricingTable(plan ?? hash);
  const es = lang === "es";
  const copy = es ? inscribirseCopy : enrollCopy;
  const includes = es ? inscribirseCopy.includes : packageIncludes;
  const policy = es ? cancellationWordingEs : cancellationWording;
  const group = es ? adultas.grupo : adultsCopy.group;

  return (
    <SiteLayout lang={lang} {...(selected?.id === "french" || selected?.id === "regular-english" ? { enrollmentPlan: selected.id } : {})}>
      <section className="bg-wash px-5 py-16 sm:px-8 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
          <Heading as="h1" eyebrow={copy.eyebrow} sub={copy.sub}>
            {copy.title} <Em>{copy.titleEm}</Em>
          </Heading>
          <div className="rounded-[1.75rem] bg-card p-8 shadow-soft">
            <p className="font-semibold">{copy.includesTitle}</p>
            <CheckList items={includes} className="mt-4" />
          </div>
        </div>
      </section>

      <Section id="policy" tone="soft" className="md:py-16">
        <div className="rounded-[1.75rem] border-2 border-primary/40 bg-card p-8 md:p-10">
          <p className="eyebrow text-primary">{copy.policyEyebrow}</p>
          <h2 className="mt-3 text-2xl sm:text-3xl">{copy.policyTitle}</h2>
          <p className="mt-4 text-lg leading-relaxed">{rich(policy)}</p>
          <p className="mt-3 leading-relaxed text-muted-foreground">{rich(copy.policyLinks)}</p>
        </div>
      </Section>

      {!selected && <Section id="choose" className="md:py-16">
        <Heading eyebrow={copy.chooseEyebrow}>{copy.chooseTitle}</Heading>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {stripePricingTables.map(({ id }) => (
            <div key={id} className="flex flex-col rounded-[1.75rem] border border-border bg-card p-7 shadow-soft">
              <h3 className="text-2xl">{copy.tables[id].title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{copy.tables[id].subtitle}</p>
              <Link to={es ? "/es/inscribirse" : "/enroll"} search={{ plan: id }} aria-label={`${copy.chooseCta}: ${copy.tables[id].title}`} className={`${btn.sunshine} mt-6 self-start`}>
                {copy.chooseCta}
              </Link>
            </div>
          ))}
        </div>
      </Section>}

      {(selected ? [selected] : []).map((table) => {
        const t = copy.tables[table.id];
        return (
          <Section key={table.id} id={table.id} tone="soft">
            <Heading eyebrow={t.eyebrow} sub={t.subtitle}>
              {t.title}
            </Heading>
            <div className="mt-10 rounded-[1.75rem] border border-border bg-card p-4 shadow-soft sm:p-6">
              <StripePricingTable pricingTableId={table.pricingTableId} title={`${t.title} — ${copy.frameTitle}`} />
            </div>
          </Section>
        );
      })}

      <Section id="group-discount">
        <div className="rounded-[1.75rem] bg-secondary/60 p-8 shadow-soft md:p-10">
          <p className="eyebrow text-primary">{copy.groupEyebrow}</p>
          {group.map((g) => (
            <p key={g} className="mt-3 text-lg leading-relaxed">
              {g}
            </p>
          ))}
        </div>
      </Section>
    </SiteLayout>
  );
}

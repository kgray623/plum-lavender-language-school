import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { legalLinks, legalSummaryHeading, legalUpdated, type LegalBlock, type LegalDoc, type LegalPath } from "@/lib/content-legal";
import { Em, Heading, Section } from "./parts";
import { SiteLayout } from "./SiteLayout";

export function legalHead(doc: LegalDoc) {
  return {
    meta: [
      { title: doc.metaTitle },
      { name: "description", content: doc.description },
      { property: "og:title", content: doc.metaTitle },
      { property: "og:description", content: doc.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  };
}

const linkClass = "text-primary underline";

function rich(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i} className="text-foreground">{part.slice(2, -2)}</strong>;
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (!link) return part;
    const label = link[1] ?? "";
    const href = link[2] ?? "";
    if (href.startsWith("/")) return <Link key={i} to={href as LegalPath} className={linkClass}>{label}</Link>;
    const external = href.startsWith("http");
    return <a key={i} href={href} className={`${linkClass} break-words`} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{label}{external && <span className="sr-only"> (opens in a new tab)</span>}</a>;
  });
}

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === "string") return <p className="mt-3">{rich(block)}</p>;
  return <ul className="mt-3 list-disc space-y-2 pl-6">{block.list.map((item) => <li key={item}>{rich(item)}</li>)}</ul>;
}

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <SiteLayout>
      <section className="bg-wash px-5 py-16 sm:px-8 md:py-20">
        <div className="mx-auto max-w-4xl">
          <Heading as="h1" eyebrow="Legal" sub={legalUpdated}>
            {doc.title} <Em>{doc.accent}</Em>
          </Heading>
        </div>
      </section>
      <Section>
        <div className="mx-auto max-w-4xl space-y-10 text-base leading-relaxed text-muted-foreground">
          {doc.sections.map((section) => (
            <div key={section.heading}>
              <h2 className="font-display text-2xl text-foreground">{section.heading}</h2>
              {section.blocks.map((block, i) => <Block key={i} block={block} />)}
            </div>
          ))}
          <div lang="es" className="rounded-[1.75rem] border border-border bg-secondary/60 p-7 text-foreground">
            <h2 className="font-display text-xl">{legalSummaryHeading}</h2>
            {doc.es.map((p) => <p key={p} className="mt-3 text-sm leading-relaxed text-muted-foreground">{rich(p)}</p>)}
          </div>
          <nav aria-label="Other legal pages">
            <h2 className="font-display text-xl text-foreground">Related pages</h2>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {legalLinks.filter((l) => l.to !== doc.path).map((l) => (
                <li key={l.to}><Link to={l.to} className={`${linkClass} inline-block py-1`}>{l.en}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
      </Section>
    </SiteLayout>
  );
}

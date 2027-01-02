import { Link } from "@tanstack/react-router";

import { SiteLayout } from "@/components/site/SiteLayout";
import { btn, Em, Heading, Section } from "@/components/site/parts";
import { contact, frenchPageCopy } from "@/lib/content";
import { frenchPageCopyEs } from "@/lib/content-es";

export function FrenchPage({ lang }: { lang: "en" | "es" }) {
  const es = lang === "es";
  const copy = es ? frenchPageCopyEs : frenchPageCopy;
  return (
    <SiteLayout lang={lang} enrollmentPlan="french">
      <Section className="bg-wash">
        <Heading as="h1" eyebrow={copy.eyebrow} sub={copy.intro}>
          {copy.title} <Em>{copy.titleEm}</Em>
        </Heading>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to={es ? "/es/inscribirse" : "/enroll"} search={{ plan: "french" }} className={btn.primary}>{copy.enroll}</Link>
          <a href={`mailto:${contact.email}`} className={btn.sunshine}>{copy.contact}</a>
        </div>
      </Section>
      <Section tone="soft">
        <p className="max-w-3xl text-lg leading-relaxed">{copy.teachers}</p>
      </Section>
    </SiteLayout>
  );
}
import { Link } from "@tanstack/react-router";
import { rich } from "@/components/site/LegalPage";
import { SiteLayout } from "@/components/site/SiteLayout";
import { btn, Em, Heading, Section } from "@/components/site/parts";
import { businessPageCopy } from "@/lib/content";
import { businessPageCopyEs } from "@/lib/content-es";
import { cancellationWording, cancellationWordingEs } from "@/lib/content-legal";

export function BusinessEnglishPage({ lang }: { lang: "en" | "es" }) {
  const es = lang === "es";
  const copy = es ? businessPageCopyEs : businessPageCopy;
  return (
    <SiteLayout lang={lang} enrollmentPlan="business-english">
      <Section className="bg-wash">
        <Heading as="h1" eyebrow={copy.eyebrow} sub={copy.intro}>
          {copy.title} <Em>{copy.titleEm}</Em>
        </Heading>
      </Section>
      <Section tone="soft">
        <Heading sub={copy.body}>{copy.heading}</Heading>
        <div className="mt-8 max-w-3xl rounded-[1.75rem] border border-border bg-card p-7 shadow-soft">
          <h2 className="text-2xl">{copy.policy}</h2>
          <p className="mt-4 text-lg leading-relaxed">{rich(es ? cancellationWordingEs : cancellationWording)}</p>
        </div>
        <Link to={es ? "/es/inscribirse" : "/enroll"} search={{ plan: "business-english" }} className={`${btn.sunshine} mt-8`}>
          {copy.enroll}
        </Link>
      </Section>
    </SiteLayout>
  );
}
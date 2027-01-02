import { createFileRoute, Link } from "@tanstack/react-router";

import childImg from "@/assets/lesson-child.jpg";
import { Em, Levels, PageHero, Pillars, Section, btn } from "@/components/site/parts";
import { SiteLayout } from "@/components/site/SiteLayout";
import { InquiryForm } from "@/components/site/InquiryForm";
import { childrenPillars, freeTrial, levels } from "@/lib/content";
import { pageHead, pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/free-trial")({
  staticData: { sitemap: true },
  head: () => pageHead({ ...pageSeo.freeTrial }),
  component: Page,
});

function Page() {
  return (
    <SiteLayout>
      <PageHero eyebrow={freeTrial.eyebrow} title={<>1 FREE 10 minute <Em>trial Class</Em> for new students</>} sub={freeTrial.body} image={childImg} alt="A young student waving to his teacher during an online lesson">
        <a href="#inquiry" className={btn.primary}>
          Sign up today!
        </a>
        <Link to="/children" className={btn.outline}>
          Classes for children
        </Link>
      </PageHero>
      <Section><div className="mx-auto max-w-2xl"><InquiryForm source="/free-trial" trial /></div></Section>
      <Section tone="soft">
        <Levels items={levels} ages="Private English classes from ages: 5–18 years old" />
      </Section>
      <Section>
        <Pillars items={childrenPillars} />
      </Section>
    </SiteLayout>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";

import childPhoto from "@/assets/child-reading.jpg.asset.json";
import childLessonPhoto from "@/assets/lesson-child.jpg";
import lessonVideo from "@/assets/children-learning.mp4.asset.json";
import portraitVideo from "@/assets/children-learning-portrait.mp4.asset.json";
import lessonPoster from "@/assets/children-learning-poster.jpg.asset.json";
import { CheckList, Chips, Em, Heading, HeroVideo, Levels, Pillars, PlanGrid, QuoteCard, Section, YouTube, btn } from "@/components/site/parts";
import { SiteLayout } from "@/components/site/SiteLayout";
import { childLessonImageAlt, childrenPage as copy, childrenPillars, childrenPlans, countries, homeTestimonials, levels, videos, whyEnroll } from "@/lib/content";
import { childrenServiceLd, pageHead, pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/children")({
  staticData: { sitemap: true },
  head: () => pageHead({ ...pageSeo.children, jsonLd: [childrenServiceLd] }),
  component: Page,
});

function Page() {
  const featured = homeTestimonials[1];
  return (
    <SiteLayout overlay enrollmentPlan="regular-english">
      <HeroVideo src={lessonVideo.url} mobileSrc={portraitVideo.url} poster={lessonPoster.url} />

      <Section className="text-center">
        <Heading as="h1" center>
          {copy.passion} <Em>{copy.teaching}</Em>
        </Heading>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/enroll" search={{ plan: "regular-english" }} className={btn.primary}>{copy.enroll}</Link>
          <Link to="/free-trial" className={btn.outline}>{copy.trial}</Link>
        </div>
        <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">{copy.offering}</p>
      </Section>

      <Section>
        <div className="grid gap-12 md:grid-cols-2">
          <Heading eyebrow={copy.why}>
            {copy.customized} <Em>{copy.forChild}</Em>
          </Heading>
          <div>
            <CheckList items={whyEnroll} className="text-lg" />
            <img src={childLessonPhoto} alt={childLessonImageAlt} loading="lazy" width={1280} height={720} className="mt-8 aspect-[4/3] w-full rounded-[2rem] object-cover shadow-soft" />
          </div>
        </div>
      </Section>

      <Section tone="soft">
        <Heading center eyebrow={copy.languages}>
          {copy.level} <Em>{copy.everyLearner}</Em>
        </Heading>
        <div className="mt-10">
          <Levels items={levels} ages="For ages: 5–18 years old" />
        </div>
      </Section>

      <Section>
        <Pillars items={childrenPillars} />
      </Section>

      <Section tone="soft">
        <div className="grid items-center gap-14 md:grid-cols-2">
          <img src={childPhoto.url} alt="A child reading with a picture card during an online lesson with her teacher" loading="lazy" width={1280} height={720} className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-soft" />
          <div>
            <Heading eyebrow={copy.nativeTeachers}>
              {copy.fromHome} <Em>{copy.fromHomeEm}</Em>
            </Heading>
            {featured && <QuoteCard q={{ quote: featured.quote }} className="mt-8" />}
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/free-trial" className={btn.primary}>
                {copy.more}
              </Link>
              <Link to="/testimonials" className={btn.outline}>
                {copy.reviews}
              </Link>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <Heading center eyebrow={copy.worldwide}>
          {copy.countries} <Em>{copy.countriesEm}</Em>
        </Heading>
        <div className="mt-8">
          <Chips items={countries} className="justify-center" />
        </div>
      </Section>

      <Section tone="soft" id="plans">
        <Heading center eyebrow={copy.plans} sub={copy.prices}>
          {copy.packages} <Em>{copy.packagesEm}</Em>
        </Heading>
        <div className="mt-12">
          <PlanGrid plans={childrenPlans} cta={copy.signup} />
        </div>
      </Section>

      <Section>
        <div className="grid items-center gap-14 md:grid-cols-2">
          <Heading eyebrow={copy.meet}>
            {copy.teacherIntro} <Em>{copy.school}</Em>
          </Heading>
          <YouTube id={videos.children} title="Meet Teacher Jacquelyn with US English Teachers" />
        </div>
      </Section>
    </SiteLayout>
  );
}

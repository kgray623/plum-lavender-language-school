import { createFileRoute, Link } from "@tanstack/react-router";

import childImg from "@/assets/lesson-child.jpg";
import teenImg from "@/assets/lesson-teen.jpg";
import { CheckList, Chips, Em, Heading, Levels, PageHero, Pillars, PlanGrid, QuoteCard, Section, YouTube, btn } from "@/components/site/parts";
import { SiteLayout } from "@/components/site/SiteLayout";
import { childrenPillars, childrenPlans, countries, homeTestimonials, levels, signup, videos, whyEnroll } from "@/lib/content";

export const Route = createFileRoute("/children")({
  head: () => ({
    meta: [
      { title: "English Classes for Children — US English Teachers" },
      { name: "description", content: "Private online 1 on 1 English classes for ages 5–18 with US teachers who hold a Bachelor Degree." },
      { property: "og:title", content: "English Classes for Children — US English Teachers" },
      { property: "og:description", content: "Private online 1 on 1 English classes for ages 5–18 with US teachers who hold a Bachelor Degree." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const featured = homeTestimonials[1];
  return (
    <SiteLayout>
      <PageHero eyebrow="Private Online 1 on 1 English Classes" title={<>Our passion is <Em>teaching</Em></>} sub="US English Teachers offer private online customized classes for your child!" image={childImg} alt="A young student waving to his teacher during an online lesson">
        <a href={signup.children} target="_blank" rel="noreferrer" className={btn.primary}>
          Enroll Today!
        </a>
        <Link to="/free-trial" className={btn.outline}>
          Free Trial Class!
        </Link>
      </PageHero>

      <Section>
        <div className="grid gap-12 md:grid-cols-2">
          <Heading eyebrow="Why enroll with us?">
            Customized classes, <Em>just for your child</Em>
          </Heading>
          <CheckList items={whyEnroll} className="text-lg" />
        </div>
      </Section>

      <Section tone="soft">
        <Heading center eyebrow="Private English classes">
          A level for <Em>every learner</Em>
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
          <img src={teenImg} alt="A teenage student reading aloud to her teacher during an online lesson" loading="lazy" width={1280} height={720} className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-soft" />
          <div>
            <Heading eyebrow="Private 1 on 1 US based English Teachers">
              Learn English <Em>From Home!</Em>
            </Heading>
            {featured && <QuoteCard q={{ quote: featured.quote }} className="mt-8" />}
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/free-trial" className={btn.primary}>
                Find Out More
              </Link>
              <Link to="/testimonials" className={btn.outline}>
                See Parent Reviews
              </Link>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <Heading eyebrow="A worldwide classroom">
          Students taught are from <Em>these countries</Em>
        </Heading>
        <div className="mt-8">
          <Chips items={countries} />
        </div>
      </Section>

      <Section tone="soft" id="plans">
        <Heading center eyebrow="Plan details" sub="All prices are in USD.">
          Private class <Em>packages</Em>
        </Heading>
        <div className="mt-12">
          <PlanGrid plans={childrenPlans} href={signup.children} cta="Sign Up!" />
        </div>
      </Section>

      <Section>
        <div className="grid items-center gap-14 md:grid-cols-2">
          <Heading eyebrow="Meet a Teacher">
            Meet Teacher Jacquelyn with <Em>US English Teachers!</Em>
          </Heading>
          <YouTube id={videos.children} title="Meet Teacher Jacquelyn with US English Teachers" />
        </div>
      </Section>
    </SiteLayout>
  );
}

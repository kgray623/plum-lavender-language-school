import { createFileRoute, Link } from "@tanstack/react-router";

import lessonVideo from "@/assets/adults-learning.mp4.asset.json";
import portraitVideo from "@/assets/adults-learning-portrait.mp4.asset.json";
import lessonPoster from "@/assets/adults-learning-poster.jpg.asset.json";
import businessImg from "@/assets/lesson-business.jpg";
import { Em, Heading, HeroVideo, PlanGrid, QuoteCard, Section, YouTube, btn } from "@/components/site/parts";
import { SiteLayout } from "@/components/site/SiteLayout";
import { adultPlans, adultTestimonials, adultsCopy, contact, signup, videos } from "@/lib/content";

export const Route = createFileRoute("/adults")({
  head: () => ({
    meta: [
      { title: "English Classes for Adults — US English Teachers" },
      { name: "description", content: "Private 1 on 1 online English classes for adult students from around the world. 5 stars from over 5,000 classes taught." },
      { property: "og:title", content: "English Classes for Adults — US English Teachers" },
      { property: "og:description", content: "Private 1 on 1 online English classes for adult students from around the world. 5 stars from over 5,000 classes taught." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const opening = adultsCopy.opening;
  return (
    <SiteLayout overlay>
      <HeroVideo src={lessonVideo.url} mobileSrc={portraitVideo.url} poster={lessonPoster.url} />

      <Section className="text-center">
        <Heading yellowAccent as="h1" center>
          {opening.passion} <Em>{opening.teaching}</Em>
        </Heading>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={signup.adults} target="_blank" rel="noreferrer" className={btn.primary}>{opening.enroll}</a>
          <a href={`mailto:${contact.email}`} className={btn.sunshine}>{opening.contact}</a>
        </div>
        <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">{opening.offering}</p>
      </Section>

      <Section tone="soft">
        <div className="grid items-center gap-14 md:grid-cols-2">
          <div>
            <Heading yellowAccent eyebrow="Dedicated Staff · Philosophy · Professional Service">
              Classes built around <Em>your goals</Em>
            </Heading>
            <p className="mt-5 text-lg font-medium">{adultsCopy.intro[1]}</p>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{adultsCopy.intro[0]}</p>
            {adultsCopy.pillars.map((p) => (
              <p key={p} className="mt-5 text-lg leading-relaxed text-muted-foreground">
                {p}
              </p>
            ))}
            <a href={signup.adults} target="_blank" rel="noreferrer" className={`${btn.primary} mt-8`}>
              Sign Up Now!
            </a>
            <Link to="/testimonials" className={`${btn.outline} mt-4 sm:ml-3`}>Read Testimonials</Link>
          </div>
          <img src={businessImg} alt="A business professional practicing with his teacher during an online lesson" loading="lazy" width={1280} height={720} className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-soft" />
        </div>
      </Section>

      <Section tone="soft">
        <div className="grid items-center gap-14 md:grid-cols-2">
          <YouTube id={videos.adults} title="Meet Teacher Jacquelyn with US English Teachers" />
          <div>
            <Heading yellowAccent eyebrow="Meet a Teacher">
              Meet Teacher Jacquelyn with <Em>US English Teachers</Em>
            </Heading>
            <a href={`mailto:${contact.email}`} className={`${btn.sunshine} mt-8`}>
              Contact Us Today!
            </a>
          </div>
        </div>
      </Section>

      <Section id="plans">
        <Heading yellowAccent center eyebrow="Pricing plans" sub="5 plans available to help you achieve your English goals!">
          You Can Succeed with <Em>US English Teachers!</Em>
        </Heading>
        <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">We offer private 1 on 1 English classes to adult students from around the world</p>
        <div className="mt-12">
          <PlanGrid yellowAccent plans={adultPlans} href={signup.adults} cta="Enroll Today!" />
        </div>
        <div className="mt-10 rounded-[1.75rem] border-t-4 border-sunshine bg-secondary p-8 shadow-soft md:p-10">
          <p className="eyebrow inline-block rounded-full bg-sunshine px-4 py-2 text-sunshine-foreground">Group discount</p>
          {adultsCopy.group.map((g) => (
            <p key={g} className="mt-3 text-lg leading-relaxed">
              {g}
            </p>
          ))}
        </div>
      </Section>

      <Section tone="soft">
        <Heading yellowAccent center eyebrow="Testimonials">
          What people <Em>say</Em>
        </Heading>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {adultTestimonials.map((q) => (
            <QuoteCard key={q.name} q={q} />
          ))}
        </div>
      </Section>
    </SiteLayout>
  );
}

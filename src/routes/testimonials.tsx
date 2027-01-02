import { createFileRoute } from "@tanstack/react-router";

import { Em, Heading, QuoteCard, Section, YouTube } from "@/components/site/parts";
import { SiteLayout } from "@/components/site/SiteLayout";
import { adultTestimonials, homeTestimonials, videos } from "@/lib/content";

export const Route = createFileRoute("/testimonials")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Testimonials — US English Teachers" },
      { name: "description", content: "5 star reviews from parents and adult students of US English Teachers." },
      { property: "og:title", content: "Testimonials — US English Teachers" },
      { property: "og:description", content: "5 star reviews from parents and adult students of US English Teachers." },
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
        <div className="mx-auto max-w-6xl">
          <Heading as="h1" center eyebrow="Testimonials" sub="With over 3,000 English classes taught online read the 5 star reviews from just 3 of our Parents.">
            Our students <Em>love</Em> our classes!
          </Heading>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {homeTestimonials.slice(0, 3).map((q) => (
              <QuoteCard key={q.name} q={q} />
            ))}
          </div>
        </div>
      </section>

      <Section>
        <Heading eyebrow="Watch">
          Parent reviews, <Em>in their own words</Em>
        </Heading>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {videos.parentReviews.map((id, i) => (
            <YouTube key={id} id={id} title={`Parent review ${i + 1}`} />
          ))}
        </div>
      </Section>

      <Section tone="soft">
        <Heading eyebrow="Adult students">
          What people <Em>say</Em>
        </Heading>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {adultTestimonials.map((q) => (
            <QuoteCard key={q.name} q={q} />
          ))}
        </div>
      </Section>
    </SiteLayout>
  );
}

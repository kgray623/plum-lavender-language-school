import { createFileRoute } from "@tanstack/react-router";

import { CheckList, Em, Heading, PlanGrid, Section } from "@/components/site/parts";
import { ClassCalculator } from "@/components/site/ClassCalculator";
import { SiteLayout } from "@/components/site/SiteLayout";
import { adultPlans, adultsCopy, childrenPlans, packageIncludes, signup } from "@/lib/content";

export const Route = createFileRoute("/enroll")({
  head: () => ({
    meta: [
      { title: "Enroll — US English Teachers" },
      { name: "description", content: "Plan details and prices for private online English classes for children and adults." },
      { property: "og:title", content: "Enroll — US English Teachers" },
      { property: "og:description", content: "Plan details and prices for private online English classes for children and adults." },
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
          <Heading as="h1" eyebrow="Enroll" sub="All prices are in USD.">
            Plan <Em>Details</Em>
          </Heading>
          <div className="rounded-[1.75rem] bg-card p-8 shadow-soft">
            <p className="font-semibold">Each package includes:</p>
            <CheckList items={packageIncludes} className="mt-4" />
          </div>
        </div>
      </section>

      <Section id="custom-classes">
        <ClassCalculator />
      </Section>

      <Section id="children">
        <Heading eyebrow="Ages 5–18">
          Classes for <Em>children</Em>
        </Heading>
        <div className="mt-10">
          <PlanGrid plans={childrenPlans} href={signup.children} cta="Sign Up!" />
        </div>
      </Section>

      <Section tone="soft" id="adults">
        <Heading eyebrow="5 plans available to help you achieve your English goals!">
          Classes for <Em>adults</Em>
        </Heading>
        <div className="mt-10">
          <PlanGrid plans={adultPlans} href={signup.adults} cta="Enroll Today!" />
        </div>
        <div className="mt-10 rounded-[1.75rem] bg-card p-8 md:p-10">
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

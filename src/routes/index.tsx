import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Phone } from "lucide-react";

import childImg from "@/assets/lesson-child.jpg";
import teacherImg from "@/assets/lesson-teacher.jpg";
import { Chips, CheckList, Em, Heading, HeroVideo, Pillars, QuoteCard, Section, YouTube, btn } from "@/components/site/parts";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { classLengths, contact, countries, enrollmentLinks, faqs, focusAreas, homeFeatures, homeTestimonials, packageIncludes, teacher, videos } from "@/lib/content";

const title = "US English Teachers — Private Online 1 to 1 English Classes";
const description = "Private, personalized online 1 to 1 English classes for adults and children.";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const paths = [
  { to: "/children", label: "Classes for children", note: "Ages 5–18" },
  { to: "/adults", label: "Classes for adults", note: "Private 1 on 1" },
  { to: "/es", label: "Clases para adolescentes", note: "En español" },
  { to: "/es/adultas", label: "Clases para adultos", note: "En español" },
] as const;

function Index() {
  return (
    <SiteLayout overlay>
      <HeroVideo>
        <h1 className="media-text max-w-3xl pr-12 text-3xl leading-[1.1] sm:text-4xl lg:text-5xl">
          Welcome to <em>US English Teachers.</em>
        </h1>
        <p className="media-text mt-3 max-w-2xl text-base sm:text-lg">Private 1-on-1 online classes.</p>
      </HeroVideo>

      <Section className="bg-wash pb-6 md:pb-16">
        <div className="grid gap-7 text-center md:grid-cols-2 md:items-end md:gap-12 md:text-left">
          <Heading eyebrow="Private · Personalized · Online" sub="Our classes focus on: reading, listening, pronunciation, grammar and speaking.">
            One teacher. One student. <Em>Every class.</Em>
          </Heading>
          <div>
            <div className="space-y-2.5" data-testid="focus-skills">
              <Chips items={focusAreas.slice(0, 3)} compact className="justify-center md:justify-start" />
              <Chips items={focusAreas.slice(3)} compact className="justify-center md:justify-start" />
            </div>
            <p className="mt-6 text-muted-foreground">
              English is the heart of what we teach — and our teachers also offer <strong className="text-foreground">French</strong> and <strong className="text-foreground">Spanish</strong> lessons.
            </p>
          </div>
        </div>
        <p className="mt-9 text-center text-lg font-medium md:mt-12 md:text-left">Please choose below which classes you are interested in:</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {paths.map((p) => (
            <Link key={p.to} to={p.to} className="group flex flex-col justify-between rounded-[1.75rem] border border-border bg-card p-7 shadow-soft transition-transform hover:-translate-y-1">
              <span className="eyebrow text-muted-foreground">{p.note}</span>
              <span className="mt-5 flex items-end justify-between gap-3 font-display text-2xl leading-tight md:mt-10">
                {p.label}
                <ArrowRight className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-7 flex flex-col items-center justify-center gap-3 text-center text-lg sm:flex-row md:mt-10">
          Contact us today at
          <a href={contact.phoneHref} className={btn.sunshine}>
            <Phone className="h-4 w-4" /> {contact.phone}
          </a>
        </p>
      </Section>

      <Section className="pt-6 md:pt-16">
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
          <img src={childImg} alt="A young student waving to his teacher during an online lesson" loading="lazy" width={1280} height={720} className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-soft" />
          <div className="text-center md:text-left">
            <Heading eyebrow="Class lengths" sub="Learn English from the comfort of your home with a Teacher interested in helping you or your child learn English quickly!">
              Choose the class that <Em>fits you</Em>
            </Heading>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {classLengths.map((c) => (
                <div key={c.minutes} className="rounded-3xl bg-secondary px-3 py-5 text-center shadow-soft sm:px-5" title={c.label}>
                  <p className="font-display text-4xl text-primary sm:text-5xl">{c.minutes}</p>
                  <p className="mt-1 text-xs leading-snug text-muted-foreground">minute private English class</p>
                </div>
              ))}
            </div>
            <p className="mt-8 font-semibold">Each package includes:</p>
            <CheckList items={packageIncludes} className="mt-4 text-left" />
            <Link to="/enroll" className={`${btn.primary} mt-8`}>
              Get started <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Section>

      <Section tone="soft">
        <Pillars items={homeFeatures} />
      </Section>

      <Section>
        <div className="grid items-center gap-14 md:grid-cols-2">
          <div>
            <Heading eyebrow="Meet a Teacher">
              Teacher <Em>{teacher.name}</Em>
            </Heading>
            {teacher.paragraphs.map((p) => (
              <p key={p} className="mt-5 text-lg leading-relaxed text-muted-foreground">
                {p}
              </p>
            ))}
            <Link to="/enroll" className={`${btn.primary} mt-8`}>
              Book your class
            </Link>
          </div>
          <YouTube id={videos.home} title="Meet Teacher Jacquelyn" />
        </div>
      </Section>

      <Section tone="soft">
        <Heading center eyebrow="Testimonials" sub="Don't just believe us...see what they are saying about US English Teachers">
          Our students <Em>love</Em> our classes!
        </Heading>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {homeTestimonials.map((q) => (
            <QuoteCard key={q.name} q={q} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/testimonials" className={btn.outline}>
            Read more testimonials
          </Link>
        </div>
      </Section>

      <Section>
        <div className="grid items-center gap-14 md:grid-cols-2">
          <div className="text-center">
            <Heading center eyebrow="A worldwide classroom" sub="5 stars from over 5,000 classes taught to students worldwide.">
              Students taught are from <Em>these countries</Em>
            </Heading>
            <div className="mt-8">
              <Chips items={countries} className="justify-center" />
            </div>
          </div>
          <img src={teacherImg} alt="Teacher Jacquelyn smiling in her online classroom" loading="lazy" width={1280} height={720} className="aspect-[4/3] w-full rounded-[2rem] object-cover object-[center_20%] shadow-soft" />
        </div>
      </Section>

      <Section tone="soft">
        <div className="grid gap-12 md:grid-cols-[1fr_1.4fr]">
          <Heading eyebrow="FAQ">
            Frequently asked <Em>questions...</Em>
          </Heading>
          <Accordion type="single" collapsible className="rounded-[1.75rem] bg-card px-7 py-2 shadow-soft">
            {faqs.map((f) => (
              <AccordionItem key={f.q} value={f.q} className="last:border-b-0">
                <AccordionTrigger className="py-5 font-display text-lg">{f.q}</AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                  {f.a}
                  {f.enrollment && (
                    <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                      <Link to="/enroll" className={btn.primary}>Click here</Link>
                      <Link to="/children" className={btn.outline}>{enrollmentLinks.children}</Link>
                      <Link to="/adults" className={btn.outline}>{enrollmentLinks.adults}</Link>
                    </div>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>

      <Section tone="deep" className="text-center">
        <h2 className="mx-auto max-w-3xl text-4xl leading-tight md:text-5xl">
          Open Enrollment — <em className="text-lilac">Accepting New Students Now!</em>
        </h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/enroll" className={btn.light}>
            Get started
          </Link>
          <a href={contact.phoneHref} className={btn.sunshine}>
            <Phone className="h-4 w-4" /> {contact.phone}
          </a>
        </div>
      </Section>
    </SiteLayout>
  );
}

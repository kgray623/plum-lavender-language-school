import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, Phone } from "lucide-react";

import { Em, Heading, YouTube, btn } from "@/components/site/parts";
import { SiteLayout } from "@/components/site/SiteLayout";
import { InquiryForm } from "@/components/site/InquiryForm";
import { contact, videos } from "@/lib/content";

export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Contact Us — US English Teachers" },
      { name: "description", content: `Email or call US English Teachers. Monday to Friday, ${contact.hours[0]?.time}.` },
      { property: "og:title", content: "Contact Us — US English Teachers" },
      { property: "og:description", content: `Email or call US English Teachers. Monday to Friday, ${contact.hours[0]?.time}.` },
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
        <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-2 md:items-center">
          <div>
            <Heading as="h1" eyebrow="Contact Us" sub="Please email us here and we will be in contact with you shortly. Thank you!">
              We'd love to <Em>hear from you</Em>
            </Heading>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${contact.email}`} className={btn.primary}>
                <Mail className="h-4 w-4" /> Send Us An Email
              </a>
              <a href={contact.phoneHref} className={btn.outline}>
                <Phone className="h-4 w-4" /> {contact.phone}
              </a>
            </div>
            <div className="mt-10 rounded-[1.75rem] bg-card p-7 shadow-soft">
              <p className="eyebrow flex items-center gap-2 text-primary">
                <Clock className="h-4 w-4" /> Hours
              </p>
              <dl className="mt-4 space-y-3">
                {contact.hours.map((h) => (
                  <div key={h.days} className="flex flex-col justify-between gap-1 border-b border-border pb-3 last:border-0 last:pb-0 sm:flex-row sm:gap-6">
                    <dt className="font-medium">{h.days}</dt>
                    <dd className="text-muted-foreground">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div>
            <InquiryForm source="/contact" />
            <div className="mt-10">
            <YouTube id={videos.children} title="Meet Teacher Jacquelyn with US English Teachers" />
            <p className="mt-4 text-center font-display text-xl italic text-primary">Meet Teacher Jacquelyn with US English Teachers!</p>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

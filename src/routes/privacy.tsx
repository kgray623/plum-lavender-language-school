import { createFileRoute, Link } from "@tanstack/react-router";

import { Em, Heading, Section } from "@/components/site/parts";
import { SiteLayout } from "@/components/site/SiteLayout";
import { contact } from "@/lib/content";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — US English Teachers" },
      { name: "description", content: "Privacy Policy, GDPR rights, Stripe payment processing, and minor protection standards for US English Teachers." },
      { property: "og:title", content: "Privacy Policy — US English Teachers" },
      { property: "og:description", content: "Privacy Policy, GDPR rights, Stripe payment processing, and minor protection standards for US English Teachers." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <SiteLayout>
      <section className="bg-wash px-5 py-16 sm:px-8 md:py-20">
        <div className="mx-auto max-w-4xl">
          <Heading as="h1" eyebrow="Legal" sub="Last updated: January 2027 · Draft policy summary for review">
            Privacy <Em>Policy</Em>
          </Heading>
        </div>
      </section>

      <Section>
        <div className="mx-auto max-w-4xl space-y-10 text-base leading-relaxed text-muted-foreground">
          <div>
            <h2 className="font-display text-2xl text-foreground">1. Information We Collect</h2>
            <p className="mt-3">
              US English Teachers collects only the information needed to schedule and deliver private 1-on-1 online
              language lessons—such as parent or student names, email addresses, phone numbers, lesson preferences,
              and scheduling requests.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-foreground">2. Payment Processing (Stripe, Inc.)</h2>
            <p className="mt-3">
              Online payments are processed securely by <strong className="text-foreground">Stripe, Inc.</strong> US
              English Teachers does not store full credit card numbers or CVV codes on its servers. Please refer to
              Stripe&apos;s privacy documentation for details on how Stripe handles billing data.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-foreground">3. Children&apos;s Privacy (COPPA) &amp; Consent</h2>
            <p className="mt-3">
              For students under 18, account registration, enrollment, scheduling, and testimonial consent must be
              completed by a parent or legal guardian. We never publish a minor&apos;s personal contact information or
              unapproved reviews.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-foreground">4. Unlisted Student Videos &amp; Fictitious Certificate Examples</h2>
            <p className="mt-3">
              Any student showcase videos hosted externally are shared only as <strong className="text-foreground">unlisted videos</strong> with
              parental/student permission. Sample certificates displayed on the website use{" "}
              <strong className="text-foreground">fictitious example names</strong> solely to illustrate the format of
              completion certificates awarded to students.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-foreground">5. Your GDPR &amp; Privacy Rights</h2>
            <p className="mt-3">
              Where applicable under the GDPR and similar privacy laws, you have the right to request access to,
              correction of, deletion of, or restriction of processing for your personal data, as well as data
              portability and withdrawal of consent. To submit a privacy request, contact us using the details below.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-foreground">6. Contact Us</h2>
            <p className="mt-3">
              Email:{" "}
              <a href={`mailto:${contact.email}`} className="text-primary underline">
                {contact.email}
              </a>
              <br />
              Phone:{" "}
              <a href={contact.phoneHref} className="text-primary underline">
                {contact.phone}
              </a>
              <br />
              Office Hours: Monday – Friday, 9:00 a.m. – 9:00 p.m. CST (Saturday – Sunday Closed)
            </p>
          </div>

          <div className="rounded-[1.75rem] border border-border bg-secondary/60 p-7 text-foreground">
            <h2 className="font-display text-xl">Resumen en Español</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              En US English Teachers solo recopilamos la información necesaria para programar y brindar clases privadas
              1 a 1 en línea. Los pagos se procesan de forma segura a través de <strong className="text-foreground">Stripe, Inc.</strong>{" "}
              Para menores de 18 años se requiere el consentimiento del padre, madre o tutor legal. Puede solicitar
              acceso, corrección o eliminación de sus datos personales escribiendo a{" "}
              <a href={`mailto:${contact.email}`} className="text-primary underline">
                {contact.email}
              </a>
              .
            </p>
          </div>

          <p className="text-sm">
            Also view our{" "}
            <Link to="/terms" className="text-primary underline">
              Terms of Service
            </Link>{" "}
            or{" "}
            <Link to="/review" className="text-primary underline">
              Leave a Review
            </Link>
            .
          </p>
        </div>
      </Section>
    </SiteLayout>
  );
}

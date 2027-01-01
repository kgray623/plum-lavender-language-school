import { createFileRoute, Link } from "@tanstack/react-router";

import { Em, Heading, Section } from "@/components/site/parts";
import { SiteLayout } from "@/components/site/SiteLayout";
import { contact } from "@/lib/content";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — US English Teachers" },
      { name: "description", content: "Terms of Service, cancellation policy, Stripe payment terms, and operating hours for US English Teachers." },
      { property: "og:title", content: "Terms of Service — US English Teachers" },
      { property: "og:description", content: "Terms of Service, cancellation policy, Stripe payment terms, and operating hours for US English Teachers." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <SiteLayout>
      <section className="bg-wash px-5 py-16 sm:px-8 md:py-20">
        <div className="mx-auto max-w-4xl">
          <Heading as="h1" eyebrow="Legal" sub="Last updated: January 2027 · Draft terms summary for review">
            Terms of <Em>Service</Em>
          </Heading>
        </div>
      </section>

      <Section>
        <div className="mx-auto max-w-4xl space-y-10 text-base leading-relaxed text-muted-foreground">
          <div>
            <h2 className="font-display text-2xl text-foreground">1. Classes &amp; Free Trial</h2>
            <p className="mt-3">
              US English Teachers provides private 1-on-1 online language classes held via Zoom. Prospective students
              may request a <strong className="text-foreground">10-minute free trial</strong> class to meet a teacher
              before enrolling in a paid package.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-foreground">2. Payments &amp; Billing (Stripe, Inc.)</h2>
            <p className="mt-3">
              All prices are listed in USD. Checkout and recurring or one-time package payments are processed securely
              by <strong className="text-foreground">Stripe, Inc.</strong> Once payment is confirmed, our team emails
              you to schedule your first class and share setup instructions.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-foreground">3. Refund Policy</h2>
            <p className="mt-3">
              <strong className="text-foreground">All sales are final.</strong> Please review your selected package
              length and schedule carefully before completing payment, or take advantage of the 10-minute free trial
              first.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-foreground">4. 24-Hour Cancellation &amp; Reschedule Policy</h2>
            <p className="mt-3">
              Students or parents must provide at least <strong className="text-foreground">24 hours&apos; notice</strong>{" "}
              to cancel or reschedule a scheduled class. Cancellations made with less than 24 hours&apos; notice or
              no-shows may be counted as a completed lesson.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-foreground">5. Operating Hours</h2>
            <p className="mt-3">
              Standard class and support hours are <strong className="text-foreground">Monday – Friday, 9:00 a.m. – 9:00 p.m. CST</strong>.
              Saturday – Sunday: Closed.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-foreground">6. Contact</h2>
            <p className="mt-3">
              Questions about these terms? Email{" "}
              <a href={`mailto:${contact.email}`} className="text-primary underline">
                {contact.email}
              </a>{" "}
              or call{" "}
              <a href={contact.phoneHref} className="text-primary underline">
                {contact.phone}
              </a>
              .
            </p>
          </div>

          <div className="rounded-[1.75rem] border border-border bg-secondary/60 p-7 text-foreground">
            <h2 className="font-display text-xl">Resumen en Español</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              <strong className="text-foreground">Todas las ventas son finales.</strong> Los pagos se procesan en USD a
              través de <strong className="text-foreground">Stripe, Inc.</strong> Se requiere un aviso mínimo de{" "}
              <strong className="text-foreground">24 horas</strong> para cancelar o reprogramar una clase. Horario de
              atención: lunes a viernes de 9:00 a.m. a 9:00 p.m. CST (sábado y domingo cerrado).
            </p>
          </div>

          <p className="text-sm">
            Also view our{" "}
            <Link to="/privacy" className="text-primary underline">
              Privacy Policy
            </Link>{" "}
            or{" "}
            <Link to="/enroll" className="text-primary underline">
              Enrollment Plans
            </Link>
            .
          </p>
        </div>
      </Section>
    </SiteLayout>
  );
}

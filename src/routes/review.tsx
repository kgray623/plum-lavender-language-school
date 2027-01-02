import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, ExternalLink, ShieldCheck, Star } from "lucide-react";
import { useState, type FormEvent } from "react";

import { btn, Em, Heading, Section } from "@/components/site/parts";
import { SiteLayout } from "@/components/site/SiteLayout";

const TRUSTPILOT_URL = "https://www.trustpilot.com/evaluate/usenglishteachers.com";
const PENDING_KEY = "uset_pending_reviews_v1";

interface PendingReview {
  id: string;
  name: string;
  role: string;
  rating: number;
  comment: string;
  consentGranted: boolean;
  submittedAt: string;
  status: "pending";
}

export const Route = createFileRoute("/review")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Leave a Review — US English Teachers" },
      { name: "description", content: "Share your experience with US English Teachers on Trustpilot or submit a moderated review." },
      { property: "og:title", content: "Leave a Review — US English Teachers" },
      { property: "og:description", content: "Share your experience with US English Teachers on Trustpilot or submit a moderated review." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: ReviewPage,
});

function ReviewPage() {
  const [name, setName] = useState("");
  const [role, setRole] = useState("Parent / Guardian");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) {
      setError("Please enter your name and review message.");
      return;
    }
    if (!consent) {
      setError("Please confirm the COPPA/GDPR consent checkbox before submitting.");
      return;
    }
    setError("");

    const entry: PendingReview = {
      id: `rev_${Date.now()}`,
      name: name.trim(),
      role,
      rating,
      comment: comment.trim(),
      consentGranted: consent,
      submittedAt: new Date().toISOString(),
      status: "pending",
    };

    try {
      const raw = localStorage.getItem(PENDING_KEY);
      const list: PendingReview[] = raw ? (JSON.parse(raw) as PendingReview[]) : [];
      list.unshift(entry);
      localStorage.setItem(PENDING_KEY, JSON.stringify(list));
    } catch {
      // ignore storage errors in restricted browsing contexts
    }

    setSubmitted(true);
    setName("");
    setComment("");
    setConsent(false);
  }

  return (
    <SiteLayout>
      <section className="bg-wash px-5 py-16 sm:px-8 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <Heading
            as="h1"
            center
            eyebrow="Student & Parent Feedback"
            sub="Your feedback helps families and adult learners around the world choose the right teacher."
          >
            Share your <Em>experience</Em>
          </Heading>
          <div className="mt-10 rounded-[1.75rem] border border-border bg-card p-8 shadow-soft md:p-10">
            <div className="flex justify-center gap-1 text-[#FACC15]" role="img" aria-label="5 stars">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-6 w-6 fill-current" />
              ))}
            </div>
            <h2 className="mt-4 font-display text-2xl sm:text-3xl">Recommended: Review us on Trustpilot</h2>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
              Public reviews on Trustpilot help future students find verified feedback about our 1-on-1 classes.
            </p>
            <a
              href={TRUSTPILOT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btn.primary} mt-6`}
            >
              Review on Trustpilot <ExternalLink aria-hidden="true" className="h-4 w-4" /><span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </section>

      <Section>
        <div className="mx-auto max-w-3xl">
          <Heading eyebrow="Moderated On-Site Review" sub="All on-site submissions stay pending until reviewed and approved by our team.">
            Submit a review <Em>directly</Em>
          </Heading>

          {submitted ? (
            <div className="mt-8 rounded-[1.75rem] border border-border bg-card p-8 text-center shadow-soft">
              <CheckCircle2 className="mx-auto h-10 w-10 text-primary" />
              <h3 className="mt-4 font-display text-2xl">Thank you for your review!</h3>
              <p className="mt-2 text-muted-foreground">
                Your submission is saved as pending approval and will only be displayed publicly after moderation.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button type="button" onClick={() => setSubmitted(false)} className={btn.outline}>
                  Submit another review
                </button>
                <Link to="/testimonials" className={btn.primary}>
                  View testimonials
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-6 rounded-[1.75rem] border border-border bg-card p-8 shadow-soft">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="review-name" className="block text-sm font-medium">
                    Your name (first name or initials welcome)
                  </label>
                  <input
                    id="review-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Maria S."
                    className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="review-role" className="block text-sm font-medium">
                    I am a
                  </label>
                  <select
                    id="review-role"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option>Parent / Guardian</option>
                    <option>Adult Student</option>
                    <option>Business English Student</option>
                  </select>
                </div>
              </div>

              <div>
                <span className="block text-sm font-medium">Rating</span>
                <div className="mt-2 flex items-center gap-1.5" role="group" aria-label="Star rating">
                  {[1, 2, 3, 4, 5].map((value) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setRating(value)}
                      aria-label={`${value} star${value > 1 ? "s" : ""}`}
                      aria-pressed={value === rating}
                      className="rounded-lg p-2 transition-transform hover:scale-110"
                    >
                      <Star
                        className={
                          value <= rating
                            ? "h-7 w-7 fill-[#FACC15] text-[#FACC15]"
                            : "h-7 w-7 text-muted-foreground/40"
                        }
                      />
                    </button>
                  ))}
                  <span className="ml-2 text-sm text-muted-foreground">{rating} / 5</span>
                </div>
              </div>

              <div>
                <label htmlFor="review-comment" className="block text-sm font-medium">
                  Your review
                </label>
                <textarea
                  id="review-comment"
                  rows={5}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Tell other families or learners what you liked most about classes with US English Teachers."
                  className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div className="rounded-2xl bg-secondary/70 p-4">
                <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 rounded border-border accent-primary"
                    required
                  />
                  <span>
                    <strong className="inline-flex items-center gap-1.5 text-foreground">
                      <ShieldCheck className="h-4 w-4 text-primary" /> COPPA &amp; GDPR Consent:
                    </strong>{" "}
                    I am 18+ (or a parent/legal guardian consenting on behalf of a minor student). I grant US English
                    Teachers permission to moderate and display this review on its website. Please do not include
                    personal contact details or a child&apos;s full name.
                  </span>
                </label>
              </div>

              {error && <p role="alert" className="text-sm font-medium text-destructive">{error}</p>}

              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-muted-foreground">
                  See our{" "}
                  <Link to="/privacy" className="underline hover:text-primary">
                    Privacy Policy
                  </Link>{" "}
                  and{" "}
                  <Link to="/terms" className="underline hover:text-primary">
                    Terms of Service
                  </Link>
                  .
                </p>
                <button type="submit" className={btn.primary}>
                  Submit for approval
                </button>
              </div>
            </form>
          )}
        </div>
      </Section>
    </SiteLayout>
  );
}

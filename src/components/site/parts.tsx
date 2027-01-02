import { Link } from "@tanstack/react-router";
import { Check, Pause, Play, Quote as QuoteIcon, Star } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import type { Plan, Quote } from "@/lib/content";
import { cn } from "@/lib/utils";

export const btn = {
  primary:
    "inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5",
  outline:
    "inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary",
  light:
    "inline-flex items-center justify-center gap-2 rounded-full bg-on-media px-6 py-3 text-sm font-semibold text-primary transition-transform hover:-translate-y-0.5",
  ghostLight:
    "inline-flex items-center justify-center gap-2 rounded-full border border-on-media/60 px-6 py-3 text-sm font-semibold text-on-media backdrop-blur-sm transition-colors hover:bg-on-media/15",
  sunshine:
    "inline-flex items-center justify-center gap-2 rounded-full bg-sunshine px-6 py-3 text-sm font-bold text-sunshine-foreground shadow-soft transition-transform hover:-translate-y-0.5",
};

export function Section({ children, className, id, tone = "plain" }: { children: ReactNode; className?: string; id?: string; tone?: "plain" | "soft" | "deep" }) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-20 px-5 py-12 sm:px-8 md:py-24",
        tone === "soft" && "bg-secondary/60",
        tone === "deep" && "bg-plum-deep text-on-media",
        className,
      )}
    >
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

export function Heading({ eyebrow, children, sub, center = false, as: Tag = "h2" }: { eyebrow?: string; children: ReactNode; sub?: ReactNode; center?: boolean; as?: "h1" | "h2" }) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
      {eyebrow && <p className="eyebrow mb-4 text-primary">{eyebrow}</p>}
      <Tag className={cn("leading-[1.08]", Tag === "h1" ? "text-4xl sm:text-5xl md:text-6xl" : "text-3xl sm:text-4xl md:text-5xl")}>{children}</Tag>
      {sub && <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{sub}</p>}
    </div>
  );
}

export function Em({ children }: { children: ReactNode }) {
  return <em className="text-primary">{children}</em>;
}

export function PageHero({ eyebrow, title, sub, image, alt, children }: { eyebrow: string; title: ReactNode; sub?: ReactNode; image: string; alt: string; children?: ReactNode }) {
  return (
    <section className="bg-wash px-5 pb-16 pt-12 sm:px-8 md:pb-24 md:pt-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div>
          <Heading as="h1" eyebrow={eyebrow} sub={sub}>
            {title}
          </Heading>
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        <img src={image} alt={alt} width={1280} height={720} className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-soft" />
      </div>
    </section>
  );
}

export function HeroVideo({ children, src = "/media/hero-lessons.mp4", mobileSrc = "/media/hero-lessons-mobile.mp4", poster = "/media/hero-lessons-poster.jpg" }: { children?: ReactNode; src?: string; mobileSrc?: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      setPlaying(false);
    }
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <section className="relative isolate flex h-[100svh] min-h-[620px] flex-col justify-end overflow-hidden bg-plum-deep text-on-media">
      <video
        ref={ref}
        data-testid="hero-video"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-top"
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      >
        <source src={mobileSrc} type="video/mp4" media="(max-width: 700px) and (orientation: portrait)" />
        <source src={src} type="video/mp4" />
      </video>
      <div className="mx-auto w-full max-w-6xl px-5 pb-6 sm:px-8 md:pb-10">{children}</div>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause background video" : "Play background video"}
        className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-on-media/50 bg-plum-deep/40 backdrop-blur-sm transition-colors hover:bg-plum-deep/70"
      >
        {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
      </button>
    </section>
  );
}

export function YouTube({ id, title }: { id: string; title: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[2rem] bg-plum-deep shadow-soft">
      {on ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setOn(true)} aria-label={`Play video: ${title}`} className="group absolute inset-0 h-full w-full">
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover opacity-90" />
          <span className="absolute inset-0 bg-primary/25 mix-blend-multiply" />
          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-on-media text-primary shadow-soft transition-transform group-hover:scale-110">
            <Play className="ml-1 h-6 w-6 fill-current" />
          </span>
        </button>
      )}
    </div>
  );
}

export function QuoteCard({ q, className }: { q: Quote; className?: string }) {
  return (
    <figure className={cn("flex h-full flex-col rounded-[1.75rem] border border-border bg-card p-7 shadow-soft", className)}>
      <div className="flex items-center justify-between text-primary">
        <QuoteIcon className="h-7 w-7 fill-accent text-accent" />
        <span className="flex gap-0.5 text-[#FACC15]" role="img" aria-label="5 stars">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} className="h-4 w-4 fill-current" />
          ))}
        </span>
      </div>
      <blockquote className="mt-5 flex-1 font-display text-lg leading-relaxed">“{q.quote}”</blockquote>
      {q.name && <figcaption className="eyebrow mt-6 text-muted-foreground">{q.name}</figcaption>}
    </figure>
  );
}

export function PlanGrid({ plans, cta, to = "/enroll", adult = false }: { plans: Plan[]; cta: string; to?: "/enroll" | "/es/inscribirse"; /** Adult plans open their assigned Stripe table; children open only children’s enrollment. */ adult?: boolean }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {plans.map((p) => (
        <div key={p.tier + p.detail} className="flex flex-col rounded-[1.75rem] border border-border bg-card p-7 shadow-soft">
          <p className="eyebrow text-primary">{p.tier}</p>
          <p className="mt-4 font-display text-5xl">
            {p.price} <span className="font-sans text-sm text-muted-foreground">USD</span>
          </p>
          <p className="mt-3 flex-1 text-muted-foreground">{p.detail}</p>
          <Link to={to} search={{ plan: adult ? (/business|negocios/i.test(p.tier + p.detail) ? "business-english" : "regular-english") : "regular-english" }} aria-label={`${cta} ${p.tier}, ${p.detail}`} className={`${btn.sunshine} mt-6 w-full`}>{cta}</Link>
        </div>
      ))}
    </div>
  );
}

export function CheckList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("space-y-4", className)}>
      {items.map((i) => (
        <li key={i} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
          <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-accent text-primary">
            <Check className="h-3.5 w-3.5" />
          </span>
          <span className="leading-relaxed">{i}</span>
        </li>
      ))}
    </ul>
  );
}

export function Pillars({ items }: { items: { title: string; body: string }[] }) {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {items.map((f, i) => (
        <div key={f.title} className="rounded-[1.75rem] border border-border bg-card p-8 shadow-soft">
          <span aria-hidden="true" className="font-display text-4xl italic text-primary/70">0{i + 1}</span>
          <h3 className="mt-4 text-2xl">{f.title}</h3>
          <p className="mt-3 leading-relaxed text-muted-foreground">{f.body}</p>
        </div>
      ))}
    </div>
  );
}

export function Levels({ items, ages }: { items: { name: string; note: string }[]; ages: string }) {
  return (
    <div>
      <p className="mx-auto mb-8 w-fit rounded-full bg-accent px-5 py-2 text-sm font-semibold text-accent-foreground">{ages}</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((l, i) => (
          <div key={l.name} className="rounded-[1.75rem] bg-card p-7 text-center shadow-soft">
            <span className="eyebrow text-muted-foreground">Level {i + 1}</span>
            <h3 className="mt-2 text-3xl italic text-primary">{l.name}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{l.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Chips({ items, className, compact = false }: { items: string[]; className?: string; compact?: boolean }) {
  return (
    <div className={cn("flex flex-wrap gap-2.5", className)}>
      {items.map((c) => (
        <span key={c} className={cn("rounded-full border border-border bg-card py-2 font-medium", compact ? "px-3 text-[13px] sm:px-4 sm:text-sm" : "px-4 text-sm")}>
          {c}
        </span>
      ))}
    </div>
  );
}

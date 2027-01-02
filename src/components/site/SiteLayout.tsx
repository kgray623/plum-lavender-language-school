import { Link } from "@tanstack/react-router";
import { ArrowUp, ChevronDown, Mail, Menu, Phone } from "lucide-react";
import type { ReactNode } from "react";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { contact, footerAbout } from "@/lib/content";
import { footerAboutEs, horario } from "@/lib/content-es";
import { legalLinks, skipLink } from "@/lib/content-legal";
import { cn } from "@/lib/utils";

type Lang = "en" | "es";

const navEn = [
  { to: "/french", label: "French" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
] as const;

const navEs = [{ to: "/es/frances", label: "Francés" }, { to: "/blog", label: "Blog" }] as const;

type ClassMenuItem = {
  to: "/children" | "/adults" | "/es" | "/es/adultas";
  label: string;
  pageLabel: string;
  trialLabel: string;
  business?: { to: "/business-english" | "/es/ingles-de-negocios"; label: string };
};

const classMenus: Record<Lang, ClassMenuItem[]> = {
  en: [
    { to: "/adults", label: "Adults", pageLabel: "Adult classes", trialLabel: "Free trial class", business: { to: "/business-english", label: "Business English" } },
    { to: "/children", label: "Children", pageLabel: "Children’s classes", trialLabel: "Free trial class" },
  ],
  es: [
    { to: "/es/adultas", label: "Adultas", pageLabel: "Clases para adultas", trialLabel: "Clase de prueba gratuita", business: { to: "/es/ingles-de-negocios", label: "Inglés de negocios" } },
    { to: "/es", label: "Niños y adolescentes", pageLabel: "Clases para niños y adolescentes", trialLabel: "Clase de prueba gratuita" },
  ],
};

const legalPages = legalLinks.filter((l) => l.to !== "/review");

function ClassDropdown({ item }: { item: ClassMenuItem }) {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger className="inline-flex items-center gap-1 opacity-85 transition-opacity hover:opacity-100 data-[state=open]:opacity-100">
        {item.label} <ChevronDown aria-hidden="true" className="h-3.5 w-3.5" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64">
        <DropdownMenuItem asChild className="cursor-pointer py-2.5">
          <Link to={item.to}>{item.pageLabel}</Link>
        </DropdownMenuItem>
        {item.business && <DropdownMenuItem asChild className="cursor-pointer py-2.5">
          <Link to={item.business.to}>{item.business.label}</Link>
        </DropdownMenuItem>}
        <DropdownMenuItem asChild className="cursor-pointer py-2.5">
          <Link to="/free-trial">{item.trialLabel}</Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function MobileClassDropdown({ item }: { item: ClassMenuItem }) {
  return (
    <Collapsible>
      <CollapsibleTrigger className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-left hover:bg-secondary">
        <span>{item.label}</span>
        <ChevronDown aria-hidden="true" className="h-4 w-4 transition-transform data-[state=open]:rotate-180" />
      </CollapsibleTrigger>
      <CollapsibleContent className="ml-3 flex flex-col gap-1 border-l border-border pl-3">
        <Link to={item.to} className="rounded-xl px-3 py-3 text-base hover:bg-secondary">
          {item.pageLabel}
        </Link>
        {item.business && <Link to={item.business.to} className="rounded-xl px-3 py-3 text-base hover:bg-secondary">
          {item.business.label}
        </Link>}
        <Link to="/free-trial" className="rounded-xl px-3 py-3 text-base hover:bg-secondary">
          {item.trialLabel}
        </Link>
      </CollapsibleContent>
    </Collapsible>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <span aria-hidden="true" className="flex h-10 w-10 shrink-0 flex-col items-center justify-center bg-lilac font-sans text-[14px] font-bold leading-[1.05] tracking-wider text-foreground">
        <span>US</span><span>ET</span>
      </span>
      <span className="font-display text-lg leading-none">
        US English <span className="italic opacity-80">Teachers</span>
      </span>
    </span>
  );
}

export function SiteLayout({ children, lang = "en", overlay = false, enrollmentPlan }: { children: ReactNode; lang?: Lang; overlay?: boolean; enrollmentPlan?: "regular-english" | "business-english" | "french" }) {
  const nav = lang === "es" ? navEs : navEn;
  const enroll = lang === "es" ? { to: "/es/inscribirse" as const, label: "Registrarse" } : { to: "/enroll" as const, label: "Enroll" };
  const other = lang === "es" ? { to: "/" as const, label: "English" } : { to: "/es" as const, label: "Español" };
  const reviewLabel = lang === "es" ? "Reseñas" : "Leave a Review";
  const backToTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("main")?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <div lang={lang} className="flex min-h-screen flex-col bg-background">
      <a href="#main" className="sr-only rounded-full bg-sunshine px-5 py-3 font-bold text-sunshine-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50">
        {skipLink[lang]}
      </a>
      <header
        className={cn(
          "inset-x-0 top-0 z-40",
          overlay ? "media-text absolute text-on-media" : "sticky border-b border-border bg-background/85 text-foreground backdrop-blur-md",
        )}
      >
        <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8 md:flex-wrap lg:h-16 lg:flex-nowrap lg:py-0">
          <Link to={lang === "es" ? "/es" : "/"} aria-label="US English Teachers">
            <Wordmark />
          </Link>
          <nav aria-label={lang === "es" ? "Principal" : "Main"} className="hidden items-center gap-4 text-sm font-medium md:order-3 md:flex md:w-full md:flex-wrap md:justify-center md:gap-y-2 lg:order-none lg:w-auto lg:flex-nowrap lg:justify-start lg:gap-y-0 xl:gap-6">
            {classMenus[lang].map((item) => <ClassDropdown key={item.to} item={item} />)}
            {nav.map((n) => (
              <Link key={n.to} to={n.to} className="opacity-85 transition-opacity hover:opacity-100" activeProps={{ className: "opacity-100 underline underline-offset-8" }} activeOptions={{ exact: true }}>
                {n.label}
              </Link>
            ))}
            <Link to="/review" className="opacity-85 transition-opacity hover:opacity-100" activeProps={{ className: "opacity-100 underline underline-offset-8" }}>
              {reviewLabel}
            </Link>
            <DropdownMenu modal={false}>
              <DropdownMenuTrigger className="inline-flex items-center gap-1 opacity-85 transition-opacity hover:opacity-100 data-[state=open]:opacity-100">
                Legal <ChevronDown aria-hidden="true" className="h-3.5 w-3.5" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-72">
                {legalPages.map((l) => (
                  <DropdownMenuItem key={l.to} asChild className="cursor-pointer py-2.5">
                    <Link to={l.to}>{l[lang]}</Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <Link to={other.to} className="opacity-85 hover:opacity-100">
              {other.label}
            </Link>
            <Link
              to={enroll.to}
              {...(enrollmentPlan ? { search: { plan: enrollmentPlan } } : {})}
              className={cn(
                "rounded-full px-5 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5",
                overlay ? "bg-on-media text-primary" : "bg-primary text-primary-foreground",
              )}
            >
              {enroll.label}
            </Link>
          </nav>
          <Sheet>
            <SheetTrigger aria-label={lang === "es" ? "Menú" : "Menu"} className="flex h-11 items-center gap-2 rounded-full px-3 md:hidden">
              <Menu aria-hidden="true" className="h-6 w-6" />
              <span className="text-sm font-semibold">{lang === "es" ? "Menú" : "Menu"}</span>
            </SheetTrigger>
            <SheetContent side="right" aria-describedby={undefined} className="overflow-y-auto bg-background text-foreground">
              <SheetTitle className="font-display text-xl">US English Teachers</SheetTitle>
              <nav aria-label={lang === "es" ? "Principal" : "Main"} className="mt-6 flex flex-col gap-1 px-4 text-lg">
                {classMenus[lang].map((item) => <MobileClassDropdown key={item.to} item={item} />)}
                {nav.map((n) => (
                  <Link key={n.to} to={n.to} className="rounded-xl px-3 py-3 hover:bg-secondary">
                    {n.label}
                  </Link>
                ))}
                <Link to="/review" className="rounded-xl px-3 py-3 hover:bg-secondary">
                  {reviewLabel}
                </Link>
                <Collapsible>
                  <CollapsibleTrigger className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-left hover:bg-secondary">
                    <span>Legal</span>
                    <ChevronDown aria-hidden="true" className="h-4 w-4" />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="ml-3 flex flex-col gap-1 border-l border-border pl-3">
                    {legalPages.map((l) => (
                      <Link key={l.to} to={l.to} className="rounded-xl px-3 py-3 text-base hover:bg-secondary">
                        {l[lang]}
                      </Link>
                    ))}
                  </CollapsibleContent>
                </Collapsible>
                <Link to={other.to} className="rounded-xl px-3 py-3 hover:bg-secondary">
                  {other.label}
                </Link>
                <Link to={enroll.to} {...(enrollmentPlan ? { search: { plan: enrollmentPlan } } : {})} className="mt-4 rounded-full bg-primary px-5 py-3 text-center font-semibold text-primary-foreground">
                  {enroll.label}
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="flex-1 outline-hidden">{children}</main>

      <footer className="bg-plum-deep text-on-media">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-3">
          <div>
            <Wordmark />
            <p className="mt-5 max-w-xs text-sm leading-relaxed opacity-75">
              {lang === "es" ? footerAboutEs : footerAbout}
            </p>
            <Link to="/blog" className="mt-3 inline-block py-2 text-sm font-semibold underline underline-offset-4">Blog</Link>
          </div>
          <div>
            <h2 className="eyebrow font-sans opacity-70">{lang === "es" ? "Horario" : "Hours"}</h2>
            <dl className="mt-4 space-y-2 text-sm">
              {(lang === "es" ? horario : contact.hours).map((h) => (
                <div key={h.days} className="flex justify-between gap-3 border-b border-on-media/15 pb-2">
                  <dt>{h.days}</dt>
                  <dd className="opacity-80">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="eyebrow font-sans opacity-70">{lang === "es" ? "Contáctenos" : "Contact us today"}</h2>
            <div className="mt-4 space-y-3 text-sm">
              <a href={contact.phoneHref} className="inline-flex items-center justify-center gap-3 rounded-full bg-sunshine px-5 py-3 font-bold text-sunshine-foreground shadow-soft">
                <Phone className="h-4 w-4 shrink-0" /> {contact.phone}
              </a>
              <a href={`mailto:${contact.email}`} className="flex items-center gap-3 break-all hover:underline">
                <Mail className="h-4 w-4 shrink-0" /> {contact.email}
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-on-media/15 px-5 py-6 text-center text-xs">
          <nav aria-label="Legal">
            <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
              {legalLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="inline-block py-2 hover:underline">
                    {l[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="mt-3 opacity-80">© {new Date().getFullYear()} US English Teachers</p>
          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={backToTop}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-on-media/60 px-5 py-3 text-sm font-semibold text-on-media transition-colors hover:bg-on-media/15"
            >
              <ArrowUp aria-hidden="true" className="h-4 w-4" />
              {lang === "es" ? "Volver arriba" : "Back to top"}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

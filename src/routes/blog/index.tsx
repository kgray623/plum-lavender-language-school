import { createFileRoute, Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import { Em, Heading, Section, btn } from "@/components/site/parts";
import { SiteLayout } from "@/components/site/SiteLayout";
import { blogCopy, blogIndexCopy as copy, type BlogSummary } from "@/lib/blog";
import { listBlogPosts } from "@/lib/blog.functions";
import { pageHead, pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/blog/")({
  staticData: { sitemap: true },
  loader: () => listBlogPosts(),
  head: () => pageHead({ ...pageSeo.blog }),
  component: Page,
  errorComponent: LoadError,
  notFoundComponent: () => <Message text={copy.empty} />,
});

function Message({ text, children }: { text: string; children?: ReactNode }) {
  return (
    <SiteLayout>
      <Section className="text-center">
        <p role="status" className="text-lg">{text}</p>
        <div className="mt-6 flex justify-center">{children}</div>
      </Section>
    </SiteLayout>
  );
}

function LoadError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <Message text={copy.error}>
      <button type="button" className={btn.primary} onClick={() => { void router.invalidate(); reset(); }}>{copy.retry}</button>
    </Message>
  );
}

function ArticleList({ posts, lang }: { posts: BlogSummary[]; lang: "en" | "es" }) {
  return (
    <ul className="mt-8 grid gap-5 md:grid-cols-2">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link to="/blog/$slug" params={{ slug: post.slug }} className="group flex h-full flex-col rounded-[1.75rem] border border-border bg-card p-7 shadow-soft transition-transform hover:-translate-y-1">
            <span className="eyebrow text-primary">{post.category}</span>
            <span className="mt-4 font-display text-2xl leading-snug">{post.title}</span>
            <span className="mt-3 flex-1 leading-relaxed text-muted-foreground">{post.description}</span>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
              {blogCopy[lang].read} <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Page() {
  const posts = Route.useLoaderData();
  const english = posts.filter((p) => p.lang !== "es");
  const spanish = posts.filter((p) => p.lang === "es");
  return (
    <SiteLayout>
      <section className="bg-wash px-5 py-16 sm:px-8 md:py-20">
        <div className="mx-auto max-w-6xl">
          <Heading as="h1" eyebrow={blogCopy.en.eyebrow} sub={copy.intro}>
            {copy.title} <Em>{copy.accent}</Em>
          </Heading>
          {spanish.length > 0 && (
            <a href="#espanol" lang="es" className={`${btn.outline} mt-8`}>{copy.spanish}</a>
          )}
        </div>
      </section>
      <Section>
        <h2 className="text-3xl sm:text-4xl">{copy.english}</h2>
        {english.length > 0 ? <ArticleList posts={english} lang="en" /> : <p className="mt-6 text-muted-foreground">{copy.empty}</p>}
      </Section>
      {spanish.length > 0 && (
        <Section tone="soft" id="espanol">
          <div lang="es">
            <h2 className="text-3xl sm:text-4xl">{copy.spanish}</h2>
            <ArticleList posts={spanish} lang="es" />
          </div>
        </Section>
      )}
    </SiteLayout>
  );
}

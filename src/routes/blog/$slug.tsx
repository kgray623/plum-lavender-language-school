import { createFileRoute, Link, notFound, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import { rich } from "@/components/site/LegalPage";
import { Section, btn } from "@/components/site/parts";
import { SiteLayout } from "@/components/site/SiteLayout";
import { blogCopy, blogCtaPath, blogIndexCopy, parseArticle } from "@/lib/blog";
import { getBlogPost } from "@/lib/blog.functions";
import { articleHead, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/blog/$slug")({
  staticData: { sitemap: true },
  loader: async ({ params }) => {
    const post = await getBlogPost({ data: { slug: params.slug } });
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData, params }) =>
    loaderData
      ? articleHead(loaderData)
      : pageHead({ path: `/blog/${params.slug}`, title: "Blog | US English Teachers", description: blogIndexCopy.missing, extraMeta: [{ name: "robots", content: "noindex" }] }),
  component: Page,
  errorComponent: LoadError,
  notFoundComponent: () => <Message text={blogIndexCopy.missing} />,
});

function Message({ text, children }: { text: string; children?: ReactNode }) {
  return (
    <SiteLayout>
      <Section className="text-center">
        <h1 className="text-3xl">{text}</h1>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {children}
          <Link to="/blog" className={btn.outline}>{blogCopy.en.back}</Link>
        </div>
      </Section>
    </SiteLayout>
  );
}

function LoadError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <Message text={blogIndexCopy.error}>
      <button type="button" className={btn.primary} onClick={() => { void router.invalidate(); reset(); }}>{blogIndexCopy.retry}</button>
    </Message>
  );
}

function Page() {
  const post = Route.useLoaderData();
  const lang = post.lang === "es" ? "es" : "en";
  const copy = blogCopy[lang];
  const date = new Date(post.published_at);
  return (
    <SiteLayout lang={lang}>
      <article>
        <header className="bg-wash px-5 py-14 sm:px-8 md:py-20">
          <div className="mx-auto max-w-3xl">
            <Link to="/blog" {...(lang === "es" ? { hash: "espanol" } : {})} className="inline-flex items-center gap-2 py-2 text-sm font-semibold text-primary hover:underline">
              <ArrowLeft aria-hidden="true" className="h-4 w-4" /> {copy.back}
            </Link>
            <p className="eyebrow mt-6 text-primary">{post.category}</p>
            <h1 className="mt-4 text-3xl leading-[1.12] sm:text-4xl md:text-5xl">{post.title}</h1>
            <p className="mt-5 text-sm text-muted-foreground">
              {copy.published}{" "}
              <time dateTime={post.published_at}>{date.toLocaleDateString(lang === "es" ? "es-US" : "en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}</time>
              {" · US English Teachers"}
            </p>
          </div>
        </header>
        <Section>
          <div className="mx-auto max-w-3xl">
            <div className="rounded-[1.75rem] bg-secondary p-7 shadow-soft md:p-9">
              <h2 className="eyebrow font-sans text-primary">{copy.short}</h2>
              <p className="mt-3 text-lg leading-relaxed">{post.answer}</p>
            </div>
            <div className="mt-10 text-lg leading-relaxed text-muted-foreground">
              {parseArticle(post.body).map((block, i) =>
                block.type === "heading" ? (
                  <h2 key={i} className="mt-10 font-display text-2xl text-foreground sm:text-3xl">{block.text}</h2>
                ) : block.type === "list" ? (
                  <ul key={i} className="mt-4 list-disc space-y-2 pl-6">
                    {block.items.map((item) => <li key={item}>{rich(item)}</li>)}
                  </ul>
                ) : (
                  <p key={i} className="mt-4">{rich(block.text)}</p>
                ),
              )}
            </div>
            <div className="mt-12 rounded-[1.75rem] border border-border bg-card p-7 text-center shadow-soft md:p-9">
              <p className="font-display text-2xl">{copy.next}</p>
              <Link to={blogCtaPath(post.cta_path)} {...(post.cta_path === "/enroll" && post.category === "French" ? { search: { plan: "french" } } : {})} className={`${btn.sunshine} mt-5`}>
                {post.cta_label} <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Section>
      </article>
    </SiteLayout>
  );
}

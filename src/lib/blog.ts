// Blog articles live in the blog_posts table; add a row there to publish a new article.
// Article text format: "## Heading" lines, "- " list items, blank lines between paragraphs, **bold**.
export type BlogSummary = { slug: string; lang: string; category: string; title: string; description: string; published_at: string };
export type BlogPost = BlogSummary & { meta_title: string; answer: string; body: string; cta_label: string; cta_path: string; updated_at: string };
export type BlogBlock = { type: "heading" | "paragraph"; text: string } | { type: "list"; items: string[] };

export function parseArticle(body: string): BlogBlock[] {
  const blocks: BlogBlock[] = [];
  for (const chunk of body.replace(/\r/g, "").split(/\n{2,}/)) {
    let paragraph: string[] = [];
    let list: string[] = [];
    const flush = () => {
      if (paragraph.length) blocks.push({ type: "paragraph", text: paragraph.join(" ") });
      if (list.length) blocks.push({ type: "list", items: list });
      paragraph = [];
      list = [];
    };
    for (const raw of chunk.split("\n")) {
      const line = raw.trim();
      if (!line) continue;
      if (line.startsWith("## ")) {
        flush();
        blocks.push({ type: "heading", text: line.slice(3).trim() });
      } else if (line.startsWith("- ")) {
        if (paragraph.length) flush();
        list.push(line.slice(2).trim());
      } else {
        if (list.length) flush();
        paragraph.push(line);
      }
    }
    flush();
  }
  return blocks;
}

// Pages an article's closing button may link to.
export const blogCtaPaths = ["/children", "/adults", "/free-trial", "/enroll", "/contact", "/es", "/es/adultas"] as const;
export type BlogCtaPath = (typeof blogCtaPaths)[number];
export const blogCtaPath = (path: string): BlogCtaPath => blogCtaPaths.find((p) => p === path) ?? "/enroll";

export const blogCopy = {
  en: { eyebrow: "Blog", category: "Topic", back: "All articles", short: "Short answer", next: "Ready to start?", read: "Read article", published: "Published" },
  es: { eyebrow: "Blog", category: "Tema", back: "Todos los artículos", short: "Respuesta corta", next: "Empiece hoy", read: "Leer artículo", published: "Publicado" },
};
export const blogIndexCopy = {
  title: "Language learning",
  accent: "questions, answered",
  intro: "Straight answers to the questions people ask most about learning English, Spanish and French online, from US English Teachers, an online language school with private 1-on-1 classes.",
  english: "Articles in English",
  spanish: "Artículos en español",
  empty: "New articles are on the way.",
  error: "The articles could not be loaded. Please try again.",
  retry: "Try again",
  missing: "This article could not be found.",
};

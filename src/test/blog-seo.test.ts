import { describe, expect, it } from "vitest";

import { blogCtaPath, parseArticle } from "@/lib/blog";
import { pageHead, pageSeo, SITE_URL } from "@/lib/seo";

describe("blog article text", () => {
  it("splits headings, paragraphs and lists", () => {
    expect(parseArticle("## Title\n\nFirst line\nsecond line\n\n- one\n- two\n\nLast")).toEqual([
      { type: "heading", text: "Title" },
      { type: "paragraph", text: "First line second line" },
      { type: "list", items: ["one", "two"] },
      { type: "paragraph", text: "Last" },
    ]);
  });

  it("sends an unknown closing link to Enroll", () => {
    expect(blogCtaPath("/children")).toBe("/children");
    expect(blogCtaPath("https://example.com")).toBe("/enroll");
  });
});

describe("search metadata", () => {
  it("uses the public site address for canonical links and pairs English with Spanish", () => {
    const head = pageHead({ ...pageSeo.children });
    expect(head.links).toEqual([
      { rel: "canonical", href: `${SITE_URL}/children` },
      { rel: "alternate", hrefLang: "en", href: `${SITE_URL}/children` },
      { rel: "alternate", hrefLang: "es", href: `${SITE_URL}/es` },
      { rel: "alternate", hrefLang: "x-default", href: `${SITE_URL}/children` },
    ]);
  });

  it("keeps every title within 60 characters and every description within 155", () => {
    for (const page of Object.values(pageSeo)) {
      expect(page.title.length, page.path).toBeLessThanOrEqual(60);
      expect(page.description.length, page.path).toBeLessThanOrEqual(155);
    }
  });
});

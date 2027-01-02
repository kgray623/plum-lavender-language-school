import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import type { BlogPost, BlogSummary } from "./blog";

export const listBlogPosts = createServerFn({ method: "GET" }).handler(async (): Promise<BlogSummary[]> => {
  const { supabasePublic } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabasePublic
    .from("blog_posts")
    .select("slug, lang, category, title, description, published_at")
    .eq("published", true)
    .order("published_at", { ascending: true })
    .order("id")
    .limit(200);
  if (error) throw new Error("Blog articles could not be loaded");
  return data;
});

export const getBlogPost = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ slug: z.string() }).parse(d))
  .handler(async ({ data }): Promise<BlogPost | null> => {
    if (!/^[a-z0-9-]{1,120}$/.test(data.slug)) return null;
    const { supabasePublic } = await import("@/integrations/supabase/client.server");
    const { data: post, error } = await supabasePublic
      .from("blog_posts")
      .select("slug, lang, category, title, meta_title, description, answer, body, cta_label, cta_path, published_at, updated_at")
      .eq("published", true)
      .eq("slug", data.slug)
      .limit(1)
      .maybeSingle();
    if (error) throw new Error("The article could not be loaded");
    return post;
  });

<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Site structure
- All page copy lives in `src/lib/content.ts` (English) and `src/lib/content-es.ts` (Spanish); routes only arrange it. Why: the owner's wording must stay intact and easy to edit in one place.
- Shared page chrome and section pieces live in `src/components/site/`; every route wraps its content in `<SiteLayout>`. Why: English and Spanish pages share one look.

## Lesson inquiries
- Public inquiry forms submit through validated server functions; inquiry records are private in Lovable Cloud and notifications use notifyOwner after saving. Why: inquiries must survive email failures without exposing personal details.

## Payments
- Class purchases go through the owner's own Stripe account via the Stripe pricing tables in `EnrollPage` (`/enroll`, `/es/inscribirse`); every enroll button links there, never to another site, and nothing uses a Stripe secret key. No other payment provider code. Why: the school already sells through Stripe.

## Search metadata
- Every public route builds its head with `pageHead()` from `src/lib/seo.ts` (title, description, canonical, og:url, share image, JSON-LD); titles and descriptions live in `pageSeo` there. Why: canonical links and structured data must use the fixed site address and stay consistent.

## Blog
- Articles are rows in the `blog_posts` table, read one at a time through `src/lib/blog.functions.ts`; never put article text in code files. Why: the collection grows, and new articles must not need a code change.

import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { SiteLayout } from "@/components/site/SiteLayout";
import { btn } from "@/components/site/parts";
import { paymentCopy as copy } from "@/lib/content";
export const Route = createFileRoute("/reset-password")({
  staticData: { sitemap: false }, head: () => ({ meta: [{ title: "Reset password — US English Teachers" }, { name: "description", content: copy.resetTitle }, { property: "og:title", content: copy.resetTitle }, { property: "og:description", content: copy.resetTitle }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" }] }), component: Page });
function Page() {
  const [notice, setNotice] = useState(""); const [busy, setBusy] = useState(false);
  return <SiteLayout><section className="mx-auto w-full max-w-lg px-5 py-12"><h1 className="text-4xl">{copy.resetTitle}</h1><form className="mt-6 space-y-5" onSubmit={async (e) => { e.preventDefault(); setBusy(true); const values = new FormData(e.currentTarget); const { error } = await supabase.auth.updateUser({ password: String(values.get("password")) }); setNotice(error ? copy.authFailure : copy.resetDone); setBusy(false); }}><label className="block">{copy.newPassword}<input name="password" type="password" autoComplete="new-password" required minLength={8} className="mt-2 w-full rounded-xl border border-border px-4 py-3"/></label><button type="submit" disabled={busy} className={btn.primary}>{copy.resetAction}</button></form>{notice && <p role="status" className="mt-4">{notice}</p>}<Link to="/auth" className="mt-6 block underline">{copy.signInAction}</Link></section></SiteLayout>;
}
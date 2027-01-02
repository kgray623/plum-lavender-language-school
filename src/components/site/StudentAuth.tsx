import { useState } from "react";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { paymentCopy as copy } from "@/lib/content";
import { btn } from "./parts";

export function StudentAuth({ onSuccess }: { onSuccess?: () => void }) {
  const [creating, setCreating] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [email, setEmail] = useState("");
  async function social(provider: "google" | "lovable") {
    setBusy(true); setNotice("");
    try {
      const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: `${window.location.origin}/auth` });
      if (result.error) setNotice(copy.authFailure);
      else if (!result.redirected) onSuccess?.();
    } catch { setNotice(copy.authFailure); }
    finally { setBusy(false); }
  }
  return <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
    <h1 className="text-2xl">{copy.authTitle}</h1><p className="mt-3 text-sm text-muted-foreground">{copy.authIntro}</p>
    <div className="mt-5 grid gap-3">
      <Button type="button" disabled={busy} onClick={() => void social("google")} variant="outline" className="h-11 border-[#747775] bg-[#FFFFFF] font-medium text-[#1F1F1F]">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px]"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>Continue with Google
      </Button>
      <Button type="button" disabled={busy} onClick={() => void social("lovable")} variant="outline" className="h-11"><LovableMark className="size-[18px]"/>Continue with Lovable</Button>
    </div>
    <form className="mt-6 space-y-4" onSubmit={async (event) => {
      event.preventDefault(); if (busy) return; setBusy(true); setNotice("");
      const values = new FormData(event.currentTarget); const password = String(values.get("password") ?? "");
      try {
        const result = creating ? await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/auth` } }) : await supabase.auth.signInWithPassword({ email, password });
        if (result.error) setNotice(copy.authFailure);
        else if (result.data.session) onSuccess?.();
        else setNotice(copy.checkEmail);
      } catch { setNotice(copy.authFailure); } finally { setBusy(false); }
    }}>
      <label className="block text-sm font-medium">{copy.email}<input type="email" name="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3"/></label>
      <label className="block text-sm font-medium">{copy.password}<input type="password" name="password" required minLength={8} autoComplete={creating ? "new-password" : "current-password"} className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3"/></label>
      <button type="submit" disabled={busy} className={`${btn.primary} w-full disabled:opacity-50`}>{creating ? copy.signUpAction : copy.signInAction}</button>
    </form>
    <button type="button" onClick={() => setCreating(!creating)} className="mt-4 text-sm text-primary underline">{creating ? copy.signInAction : copy.signUpAction}</button>
    <button type="button" disabled={busy || !email} className="mt-4 block text-sm text-primary underline disabled:opacity-50" onClick={async () => { setBusy(true); const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` }); setNotice(error ? copy.authFailure : copy.resetSent); setBusy(false); }}>{copy.forgot}</button>
    {notice && <p role="status" className="mt-4 text-sm">{notice}</p>}
  </div>;
}
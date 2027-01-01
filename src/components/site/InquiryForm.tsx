import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { inquiryCopy as copy } from "@/lib/content";
import { inquirySchema } from "@/lib/inquiries";
import { saveInquiry } from "@/lib/inquiries.functions";
import { btn } from "./parts";

export function InquiryForm({ source, trial = false }: { source: string; trial?: boolean }) {
  const save = useServerFn(saveInquiry);
  const mutation = useMutation({ mutationFn: save });
  const [invalid, setInvalid] = useState(false);
  const field = "mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 focus-visible:outline-2 focus-visible:outline-primary";
  return (
    <div id="inquiry" className="scroll-mt-24 rounded-[1.75rem] bg-card p-6 shadow-soft sm:p-8">
      <h2 className="text-3xl">{copy.title}</h2>
      <p className="mt-3 text-muted-foreground">{copy.intro}</p>
      {mutation.data?.ok ? <p role="status" className="mt-6 rounded-xl bg-secondary p-5">{copy.success}</p> : (
        <form className="mt-6 space-y-5" onSubmit={(event) => {
          event.preventDefault();
          if (mutation.isPending) return;
          const form = new FormData(event.currentTarget);
          const parsed = inquirySchema.safeParse({ ...Object.fromEntries(form), source });
          setInvalid(!parsed.success);
          if (parsed.success) mutation.mutate({ data: parsed.data });
        }}>
          <label className="block font-medium">{copy.name}<input name="name" autoComplete="name" maxLength={100} required className={field} /></label>
          <label className="block font-medium">{copy.email}<input name="email" type="email" autoComplete="email" maxLength={254} required className={field} /></label>
          <label className="block font-medium">{copy.phone}<input name="phone" type="tel" autoComplete="tel" maxLength={50} className={field} /></label>
          <fieldset><legend className="font-medium">{copy.lesson}</legend><div className="mt-3 flex flex-wrap gap-x-5 gap-y-3">{copy.lessonTypes.map((type) => <label key={type} className="flex items-center gap-2 text-sm"><input type="radio" name="lesson_type" value={type} required defaultChecked={trial && type === "Free trial"} className="accent-primary" />{type}</label>)}</div></fieldset>
          <fieldset><legend className="font-medium">{copy.language}</legend><div className="mt-3 flex flex-wrap gap-5">{copy.languages.map((language) => <label key={language} className="flex items-center gap-2 text-sm"><input type="radio" name="language" value={language} required defaultChecked={language === "English"} className="accent-primary" />{language}</label>)}</div></fieldset>
          <label className="block font-medium">{copy.message}<textarea name="message" rows={4} maxLength={5000} required className={field} /></label>
          <div hidden aria-hidden="true"><input name="trap" tabIndex={-1} autoComplete="off" /></div>
          {(invalid || mutation.isError || mutation.data?.ok === false) && <p role="alert" className="text-destructive">{invalid ? copy.invalid : copy.failure}</p>}
          <p className="text-sm text-muted-foreground">{copy.privacy}</p>
          <button type="submit" disabled={mutation.isPending} className={`${btn.sunshine} w-full disabled:opacity-60 sm:w-auto`}>{mutation.isPending ? copy.sending : copy.submit}</button>
        </form>
      )}
    </div>
  );
}
import { createServerFn } from "@tanstack/react-start";
import { inquirySchema } from "./inquiries";

export const saveInquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => inquirySchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const id = crypto.randomUUID();
    const { error } = await supabaseAdmin.from("lesson_inquiries").insert({ id, ...data });
    if (error) return { ok: false };
    if (!data.trap) {
      const { notifyOwner } = await import("@lovable.dev/email-js");
      await notifyOwner({
        subject: "New lesson inquiry — US English Teachers",
        text: `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || "Not provided"}\nInterest: ${data.lesson_type}\nLanguage: ${data.language}\nPage: ${data.source}\nInquiry reference: ${id}\n\n${data.message}`,
        replyTo: data.email,
      }, { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `lesson-inquiry-${id}` });
    }
    return { ok: true };
  });
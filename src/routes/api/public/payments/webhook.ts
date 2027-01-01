import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { verifyWebhook } from "@/lib/paddle.server";

export const Route = createFileRoute("/api/public/payments/webhook")({
  server: { handlers: { POST: async ({ request }) => {
    const environment = new URL(request.url).searchParams.get("env");
    if (environment !== "sandbox" && environment !== "live") return new Response("Invalid environment", { status: 400 });
    let event;
    try { event = await verifyWebhook(request, environment); }
    catch { return new Response("Invalid signature", { status: 401 }); }
    if (event.eventType !== "transaction.completed") return Response.json({ received: true });
    try {
      const transaction = z.object({ id: z.string(), status: z.string(), customData: z.object({ app: z.string(), orderId: z.string().uuid(), userId: z.string().uuid() }).nullable(), currencyCode: z.string(), details: z.object({ totals: z.object({ total: z.string(), subtotal: z.string() }) }) }).safeParse(event.data);
      if (!transaction.success || transaction.data.status !== "completed" || transaction.data.customData?.app !== "us-english-teachers") return Response.json({ received: true });
      const tx = transaction.data;
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { data: order, error } = await supabaseAdmin.from("class_orders").select("id,user_id,buyer_email,items,expected_cents,paddle_transaction_id,status,owner_notified_at").eq("id", tx.customData!.orderId).eq("user_id", tx.customData!.userId).eq("environment", environment).maybeSingle();
      if (error) throw error;
      if (!order) throw new Error("Order not available yet");
      if (order.paddle_transaction_id && order.paddle_transaction_id !== tx.id) return Response.json({ received: true });
      if (tx.currencyCode !== "USD" || Number(tx.details.totals.subtotal) !== order.expected_cents) throw new Error("Order amount mismatch");
      const { error: paidError } = await supabaseAdmin.from("class_orders").update({ status: "paid", paddle_transaction_id: tx.id, paid_total_cents: Number(tx.details.totals.total), currency_code: tx.currencyCode, paid_at: event.occurredAt }).eq("id", order.id);
      if (paidError) throw paidError;
      if (!order.owner_notified_at) {
        const { notifyOwner } = await import("@lovable.dev/email-js");
        const result = await notifyOwner({ subject: `${environment === "sandbox" ? "TEST — " : ""}Classes purchased — US English Teachers`, text: `Order: ${order.id}\nBuyer: ${order.buyer_email}\nMode: ${environment === "sandbox" ? "test" : "live"}\nClasses: ${JSON.stringify(order.items)}\nPaid: ${(Number(tx.details.totals.total) / 100).toFixed(2)} USD\nPlease arrange the student's classes.`, replyTo: order.buyer_email }, { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `class-order-${tx.id}` });
        if (result) await supabaseAdmin.from("class_orders").update({ owner_notified_at: new Date().toISOString() }).eq("id", order.id);
      }
      return Response.json({ received: true });
    } catch (error) { console.error("Payment processing failed", error); return new Response("Please retry", { status: 500 }); }
  } } },
});
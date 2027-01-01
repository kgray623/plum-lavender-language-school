import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { checkoutInput, validateOrderItems, orderSubtotal } from "./payment-catalog";

export const createClassCheckout = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => checkoutInput.parse(input))
  .handler(async ({ data, context }) => {
    const items = validateOrderItems(data.items);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { gatewayFetch } = await import("./paddle.server");
    const { data: auth, error: authError } = await context.supabase.auth.getUser();
    if (authError || !auth.user?.email) throw new Error("Sign in before purchasing classes");
    const id = crypto.randomUUID();
    const resolved: { price_id: string; quantity: number }[] = [];
    for (const item of items) {
      const response = await gatewayFetch(data.environment, `/prices?external_id=${encodeURIComponent(item.priceId)}`);
      const result = z.object({ data: z.array(z.object({ id: z.string(), unit_price: z.object({ amount: z.string(), currency_code: z.string() }) })) }).parse(await response.json());
      const price = result.data[0];
      if (!response.ok || !price || Number(price.unit_price.amount) !== item.cents || price.unit_price.currency_code !== "USD") throw new Error("A class price is unavailable. Please contact the school.");
      resolved.push({ price_id: price.id, quantity: item.quantity });
    }
    const { error } = await supabaseAdmin.from("class_orders").insert({ id, user_id: context.userId, buyer_email: auth.user.email, items, expected_cents: orderSubtotal(items), environment: data.environment });
    if (error) throw new Error("Your order could not be saved. Please try again.");
    const response = await gatewayFetch(data.environment, "/transactions", { method: "POST", body: JSON.stringify({ items: resolved, currency_code: "USD", collection_mode: "automatic", custom_data: { orderId: id, userId: context.userId, app: "us-english-teachers" } }) });
    const result = z.object({ data: z.object({ id: z.string() }) }).safeParse(await response.json());
    if (!response.ok || !result.success) throw new Error("Checkout is unavailable. Please try again.");
    const { error: updateError } = await supabaseAdmin.from("class_orders").update({ paddle_transaction_id: result.data.data.id }).eq("id", id);
    if (updateError) throw new Error("Checkout could not be linked to your order.");
    return { transactionId: result.data.data.id, orderId: id };
  });

export const getClassOrders = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ environment: z.enum(["sandbox", "live"]), page: z.number().int().min(0).default(0) }).parse(input))
  .handler(async ({ data, context }) => {
    const { data: orders, error } = await context.supabase.from("class_orders")
      .select("id,items,status,expected_cents,paid_total_cents,currency_code,created_at,paid_at")
      .eq("user_id", context.userId).eq("environment", data.environment)
      .order("created_at", { ascending: false }).order("id", { ascending: false }).range(data.page * 20, data.page * 20 + 19);
    if (error) throw new Error("Orders could not be loaded");
    return orders;
  });
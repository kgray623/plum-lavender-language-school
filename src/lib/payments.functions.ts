import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const getClassOrders = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ page: z.number().int().min(0).default(0) }).parse(input))
  .handler(async ({ data, context }) => {
    const { data: orders, error } = await context.supabase.from("class_orders")
      .select("id,items,status,expected_cents,paid_total_cents,currency_code,created_at,paid_at")
      .eq("user_id", context.userId).eq("environment", "live")
      .order("created_at", { ascending: false }).order("id", { ascending: false }).range(data.page * 20, data.page * 20 + 19);
    if (error) throw new Error("Orders could not be loaded");
    return orders;
  });

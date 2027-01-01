import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { z } from "zod";
import { SiteLayout } from "@/components/site/SiteLayout";
import { btn } from "@/components/site/parts";
import { getClassOrders } from "@/lib/payments.functions";
import { getPaddleEnvironment } from "@/lib/paddle";
import { paymentCopy as copy } from "@/lib/content";
import { supabase } from "@/integrations/supabase/client";
import { formatClassMoney } from "@/lib/class-calculator";
const itemSchema = z.array(z.object({ label: z.string(), quantity: z.number(), classes: z.number() }));
export const Route = createFileRoute("/_authenticated/dashboard")({ head: () => ({ meta: [{ title: "Your classes — US English Teachers" }, { name: "description", content: copy.dashboardIntro }, { property: "og:title", content: copy.dashboardTitle }, { property: "og:description", content: copy.dashboardIntro }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" }] }), component: Page });
function Page() {
  const [page, setPage] = useState(0); const getOrders = useServerFn(getClassOrders); const navigate = useNavigate(); const queryClient = useQueryClient();
  const orders = useQuery({ queryKey: ["class-orders", getPaddleEnvironment(), page], queryFn: () => getOrders({ data: { environment: getPaddleEnvironment(), page } }) });
  return <SiteLayout><section className="mx-auto w-full max-w-5xl px-5 py-12"><h1 className="text-4xl sm:text-5xl">{copy.dashboardTitle}</h1><p className="mt-4 max-w-2xl text-muted-foreground">{copy.dashboardIntro}</p><div className="mt-6 flex flex-wrap gap-3"><Link to="/enroll" className={btn.sunshine}>{copy.buyMore}</Link><button type="button" onClick={() => void orders.refetch()} className={btn.outline}>{copy.refresh}</button><button type="button" className={btn.outline} onClick={async () => { await queryClient.cancelQueries(); queryClient.clear(); await supabase.auth.signOut(); await navigate({ to: "/auth", replace: true }); }}>{copy.signOut}</button></div>
    {orders.isPending && <p role="status" className="mt-8">Loading orders…</p>}
    {orders.isError && <p role="alert" className="mt-8">Orders could not load. Please refresh.</p>}
    {orders.data?.length === 0 && <p className="mt-8">{copy.empty}</p>}
    <div className="mt-8 grid gap-5">{orders.data?.map((order) => {
      const parsed = itemSchema.safeParse(order.items); const items = parsed.success ? parsed.data : [];
      return <article key={order.id} className="rounded-3xl border border-border bg-card p-6 shadow-soft"><div className="flex flex-wrap justify-between gap-3"><h2 className="text-xl">{copy.order} {order.id.slice(0, 8)}</h2><span className="rounded-full bg-secondary px-3 py-1 text-sm">{order.status === "paid" ? copy.paid : copy.pending}</span></div><ul className="mt-4 space-y-2">{items.map((item) => <li key={item.label}>{item.quantity} × {item.label}</li>)}</ul><p className="mt-4">{copy.subtotal}: {formatClassMoney(order.expected_cents)}</p>{order.status === "paid" && <><p>{copy.classCount}: {items.reduce((sum, item) => sum + item.classes * item.quantity, 0)}</p><p>{copy.paidTotal}: {formatClassMoney(order.paid_total_cents ?? 0)} {order.currency_code}</p></>}</article>;
    })}</div><div className="mt-6 flex gap-4">{page > 0 && <button className={btn.outline} onClick={() => setPage(page - 1)}>{copy.newer}</button>}{orders.data?.length === 20 && <button className={btn.outline} onClick={() => setPage(page + 1)}>{copy.older}</button>}</div>
  </section></SiteLayout>;
}
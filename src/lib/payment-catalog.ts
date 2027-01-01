import { z } from "zod";
import { customClassOptions } from "./content";

export const packageProducts = [
  { id: "pkg_child_3x25", label: "Children · 3 × 25 minute classes", cents: 6500, classes: 3 },
  { id: "pkg_child_5x25", label: "Children · 5 × 25 minute classes", cents: 10000, classes: 5 },
  { id: "pkg_child_3x40", label: "Children · 3 × 40 minute classes", cents: 9500, classes: 3 },
  { id: "pkg_child_5x40", label: "Children · 5 × 40 minute classes", cents: 15000, classes: 5 },
  { id: "pkg_child_3x55", label: "Children · 3 × 55 minute classes", cents: 12500, classes: 3 },
  { id: "pkg_child_5x55", label: "Children · 5 × 55 minute classes", cents: 20000, classes: 5 },
  { id: "pkg_adult_3x25", label: "Adults · 3 × 25 minute classes", cents: 7500, classes: 3 },
  { id: "pkg_adult_5x25", label: "Adults · 5 × 25 minute classes", cents: 12500, classes: 5 },
  { id: "pkg_adult_3x55", label: "Adults · 3 × 55 minute classes", cents: 13500, classes: 3 },
  { id: "pkg_adult_5x55", label: "Adults · 5 × 55 minute classes", cents: 22500, classes: 5 },
  { id: "pkg_business_5x55", label: "Business English · 5 × 55 minute classes", cents: 31500, classes: 5 },
] as const;

export const paymentProducts = [
  ...customClassOptions.map((p) => ({ ...p, priceId: `class_${p.id}_each`, classes: 1, max: 999 })),
  ...packageProducts.map((p) => ({ ...p, priceId: `${p.id}_once`, max: 1 })),
];
export const checkoutInput = z.object({
  items: z.array(z.object({ id: z.string(), quantity: z.number().int().min(1).max(999) })).min(1).max(17),
  environment: z.enum(["sandbox", "live"]),
});
export type OrderItem = { id: string; label: string; priceId: string; quantity: number; cents: number; classes: number };
export function validateOrderItems(items: { id: string; quantity: number }[]): OrderItem[] {
  const seen = new Set<string>();
  return items.map((item) => {
    const product = paymentProducts.find((p) => p.id === item.id);
    if (!product || seen.has(item.id) || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > product.max) throw new Error("Invalid class selection");
    seen.add(item.id);
    return { id: product.id, label: product.label, priceId: product.priceId, quantity: item.quantity, cents: product.cents, classes: product.classes };
  });
}
export function orderSubtotal(items: OrderItem[]) { return items.reduce((total, item) => total + item.quantity * item.cents, 0); }
export function orderClassCount(items: OrderItem[]) { return items.reduce((total, item) => total + item.quantity * item.classes, 0); }
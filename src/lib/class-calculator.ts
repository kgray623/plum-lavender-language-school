import { customClassOptions } from "./content";

export function calculateClassTotal(quantities: Readonly<Record<string, string>>): number | null {
  let total = 0;
  for (const option of customClassOptions) {
    const raw = quantities[option.id] ?? "";
    if (raw !== "" && !/^\d+$/.test(raw)) return null;
    const quantity = raw === "" ? 0 : Number(raw);
    const subtotal = quantity * option.cents;
    if (!Number.isSafeInteger(quantity) || !Number.isSafeInteger(subtotal)) return null;
    total += subtotal;
    if (!Number.isSafeInteger(total)) return null;
  }
  return total;
}

export function formatClassMoney(cents: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
}

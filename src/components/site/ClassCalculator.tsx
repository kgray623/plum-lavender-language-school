import { useState } from "react";
import { customClassCopy as copy, customClassOptions } from "@/lib/content";
import { calculateClassTotal, formatClassMoney } from "@/lib/class-calculator";
import { btn } from "./parts";
import { CheckoutButton } from "./CheckoutButton";

export function ClassCalculator() {
  const [quantities, setQuantities] = useState<Record<string, string>>({});
  const total = calculateClassTotal(quantities);
  return (
    <div className="rounded-[1.75rem] border border-border bg-card p-6 shadow-soft sm:p-8" data-testid="class-calculator">
      <h2 className="text-3xl sm:text-4xl">{copy.title}</h2>
      <p className="mt-4 max-w-2xl text-muted-foreground">{copy.intro}</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {customClassOptions.map((option) => (
          <div key={option.id} className="grid grid-cols-[minmax(0,1fr)_5rem] items-center gap-4 rounded-2xl bg-secondary/60 p-4">
            <div className="min-w-0">
              <label htmlFor={option.id} className="font-semibold">{option.label}</label>
              <p className="mt-1 text-sm text-muted-foreground">{formatClassMoney(option.cents)} per class</p>
            </div>
            <input id={option.id} type="number" min="0" step="1" inputMode="numeric" value={quantities[option.id] ?? ""} placeholder="0" aria-label={`${option.label} — ${copy.quantity}`} aria-invalid={total === null} onChange={(event) => setQuantities((previous) => ({ ...previous, [option.id]: event.target.value }))} className="w-full rounded-xl border border-border bg-background px-3 py-3 focus-visible:outline-2 focus-visible:outline-primary" />
          </div>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-border pt-6">
        <div role="status" aria-live="polite" aria-atomic="true">
          <p className="text-sm text-muted-foreground">{copy.total}</p>
          <p className="mt-1 font-display text-4xl text-primary" data-testid="class-total">{total === null ? "—" : `${formatClassMoney(total)} USD`}</p>
        </div>
        <button type="button" className={btn.outline} onClick={() => setQuantities({})}>{copy.reset}</button>
      </div>
      {total === null && <p role="alert" className="mt-4 text-destructive">{copy.invalid}</p>}
      <p className="mt-5 text-sm text-muted-foreground">{copy.pending}</p>
      <CheckoutButton className="mt-6" disabled={total === null || total <= 0} items={customClassOptions.filter((option) => Number(quantities[option.id] ?? 0) > 0).map((option) => ({ id: option.id, quantity: Number(quantities[option.id]) }))}/>
    </div>
  );
}

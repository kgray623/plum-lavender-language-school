import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { useStudentSession } from "./StudentSession";
import { StudentAuth } from "./StudentAuth";
import { createClassCheckout } from "@/lib/payments.functions";
import { getPaddleEnvironment, initializePaddle } from "@/lib/paddle";
import { paymentCopy as copy } from "@/lib/content";
import { btn } from "./parts";

export function CheckoutButton({ items, label = copy.checkout, disabled = false, className = "" }: { items: { id: string; quantity: number }[]; label?: string; disabled?: boolean; className?: string }) {
  const { signedIn } = useStudentSession();
  const [showAuth, setShowAuth] = useState(false);
  const create = useServerFn(createClassCheckout);
  const mutation = useMutation({ mutationFn: async () => {
    await initializePaddle();
    const order = await create({ data: { items, environment: getPaddleEnvironment() } });
    window.Paddle?.Checkout.open({ transactionId: order.transactionId, settings: { displayMode: "overlay", successUrl: `${window.location.origin}/dashboard`, allowLogout: false } });
    return order;
  } });
  if (!signedIn) return <div className={className}><button type="button" disabled={disabled} onClick={() => setShowAuth(!showAuth)} className={`${btn.sunshine} w-full disabled:opacity-50`}>{copy.signIn}</button>{showAuth && <div className="mt-4"><StudentAuth onSuccess={() => setShowAuth(false)}/></div>}</div>;
  return <div className={className}>
    <button type="button" disabled={disabled || mutation.isPending} onClick={() => mutation.mutate()} className={`${btn.sunshine} w-full disabled:opacity-50`}>{mutation.isPending ? copy.opening : label}</button>
    {mutation.isError && <p role="alert" className="mt-3 text-sm text-destructive">{copy.error}</p>}
  </div>;
}
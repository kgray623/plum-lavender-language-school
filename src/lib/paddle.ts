const token = import.meta.env["VITE_PAYMENTS_CLIENT_TOKEN"] as string | undefined;
type CheckoutOptions = { transactionId: string; settings: { displayMode: "overlay"; successUrl: string; allowLogout: boolean } };
declare global { interface Window { Paddle?: { Environment: { set: (env: string) => void }; Initialize: (options: { token: string }) => void; Checkout: { open: (options: CheckoutOptions) => void } } } }
export function getPaddleEnvironment(): "sandbox" | "live" { return token?.startsWith("test_") ? "sandbox" : "live"; }
let initialized = false;
export async function initializePaddle() {
  if (initialized) return;
  if (!token) throw new Error("Payments are unavailable");
  if (!window.Paddle) {
    await new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://cdn.paddle.com/paddle/v2/paddle.js";
      script.onload = () => resolve();
      script.onerror = () => { script.remove(); reject(new Error("Checkout could not load")); };
      document.head.appendChild(script);
    });
  }
  if (!window.Paddle) throw new Error("Checkout could not load");
  window.Paddle.Environment.set(getPaddleEnvironment() === "sandbox" ? "sandbox" : "production");
  window.Paddle.Initialize({ token });
  initialized = true;
}
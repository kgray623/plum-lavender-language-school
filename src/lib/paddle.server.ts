import { Environment, Paddle } from "@paddle/paddle-node-sdk";
export type PaddleEnv = "sandbox" | "live";
const gateway = "https://connector-gateway.lovable.dev/paddle";
function envValue(key: string) {
  const value = process.env[key];
  if (!value) throw new Error("Payments are not configured");
  return value;
}
export function getConnectionApiKey(env: PaddleEnv) { return envValue(env === "sandbox" ? "PADDLE_SANDBOX_API_KEY" : "PADDLE_LIVE_API_KEY"); }
export function getPaddleClient(env: PaddleEnv) {
  const key = getConnectionApiKey(env);
  return new Paddle(key, { environment: gateway as unknown as Environment, customHeaders: { "X-Connection-Api-Key": key, "Lovable-API-Key": envValue("LOVABLE_API_KEY") } });
}
export function gatewayFetch(env: PaddleEnv, path: string, init?: RequestInit) {
  return fetch(`${gateway}${path}`, { ...init, headers: { "Content-Type": "application/json", "X-Connection-Api-Key": getConnectionApiKey(env), "Lovable-API-Key": envValue("LOVABLE_API_KEY"), ...init?.headers } });
}
export async function verifyWebhook(req: Request, env: PaddleEnv) {
  const signature = req.headers.get("paddle-signature");
  if (!signature) throw new Error("Missing signature");
  const body = await req.text();
  return await getPaddleClient(env).webhooks.unmarshal(body, envValue(env === "sandbox" ? "PAYMENTS_SANDBOX_WEBHOOK_SECRET" : "PAYMENTS_LIVE_WEBHOOK_SECRET"), signature);
}
import { createHmac, timingSafeEqual } from "node:crypto";
import { Suspense } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import ProviderDashboardPage from "@/site-pages/ProviderDashboardPage";

function validSession(token: string, secret: string) {
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;
  const expected = createHmac("sha256", secret).update(payload).digest("base64url");
  const actualBytes = Buffer.from(signature), expectedBytes = Buffer.from(expected);
  if (actualBytes.length !== expectedBytes.length || !timingSafeEqual(actualBytes, expectedBytes)) return false;
  try { const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { exp?: number; role?: string }; return Boolean(session.exp && session.exp > Date.now() && session.role === "provider"); } catch { return false; }
}
async function AuthenticatedDashboard() {
  const token = (await cookies()).get("doorhelp_session")?.value;
  const secret = process.env.AUTH_SECRET;
  if (!token || !secret || !validSession(token, secret)) redirect("/provider/login");
  return <ProviderDashboardPage />;
}
export default function ProviderDashboardRoute() {
  return <Suspense fallback={<main className="provider-dashboard" />}><AuthenticatedDashboard /></Suspense>;
}


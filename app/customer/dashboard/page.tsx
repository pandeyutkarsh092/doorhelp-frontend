
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import CustomerDashboardPage from "@/site-pages/CustomerDashboardPage";

function validCustomerSession(token: string, secret: string) {
  const [payload, signature] = token.split(".");

  if (!payload || !signature) return false;

  const expected = createHmac("sha256", secret)
    .update(payload)
    .digest("base64url");

  const actualBytes = Buffer.from(signature);
  const expectedBytes = Buffer.from(expected);

  if (
    actualBytes.length !== expectedBytes.length ||
    !timingSafeEqual(actualBytes, expectedBytes)
  ) {
    return false;
  }

  try {
    const session = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    ) as { exp?: number; role?: string; name?: string };

    return Boolean(
      session.exp &&
      session.exp > Date.now() &&
      session.role === "user"
    );
  } catch {
    return false;
  }
}

export default async function CustomerDashboardRoute() {
  const token = (await cookies()).get("doorhelp_session")?.value;
  const secret = process.env.AUTH_SECRET;

  if (!token || !secret || !validCustomerSession(token, secret)) {
    redirect("/login");
  }

  const [payload] = token.split(".");
  const session = JSON.parse(
    Buffer.from(payload, "base64url").toString("utf8")
  ) as { name?: string };

  return <CustomerDashboardPage customerName={session.name || "Customer"} />;
}


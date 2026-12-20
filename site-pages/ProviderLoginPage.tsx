"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BriefcaseBusiness, LockKeyhole, Phone } from "lucide-react";

export default function ProviderLoginPage() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setLoading(true);
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`, { credentials: "include", method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, role: "provider" }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Login failed.");
      window.location.assign("/provider/dashboard");
    } catch (error) { setError(error instanceof Error ? error.message : "Login failed."); }
    finally { setLoading(false); }
  }
  return <main className="provider-register-page"><div className="provider-register-container">
    <Link href="/" className="provider-back-link"><ArrowLeft size={18} /> Back to DoorHelp</Link>
    <div className="provider-register-heading"><span className="provider-register-tag"><BriefcaseBusiness size={15} /> PROVIDER PORTAL</span><h1>Welcome back.</h1><p>Log in to manage your DoorHelp provider account.</p></div>
    <form className="provider-register-card" onSubmit={handleSubmit}>
      <input type="hidden" name="role" value="provider" />
      <h2>Provider login</h2><p className="provider-form-subtitle">Use your registered mobile number and password.</p>
      <label className="provider-form-label">Mobile number<span className="provider-input-wrap"><Phone size={18} /><input type="tel" name="phone" inputMode="numeric" pattern="[0-9]{10}" maxLength={10} autoComplete="tel" placeholder="10-digit mobile number" required /></span></label>
      <label className="provider-form-label">Password<span className="provider-input-wrap"><LockKeyhole size={18} /><input type="password" name="password" autoComplete="current-password" placeholder="Enter your password" required /></span></label>
      {error && <p role="alert">{error}</p>}
      <button type="submit" className="provider-submit-button" disabled={loading}>{loading ? "Logging in..." : "Log in"}<ArrowRight size={18} /></button>
      <p className="provider-form-note">New to DoorHelp? <Link href="/provider/register">Create a provider account</Link></p>
    </form>
  </div></main>;
}




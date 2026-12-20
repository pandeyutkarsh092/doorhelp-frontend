
"use client";

import { useState } from "react";
import Link from "next/link";

export default function CustomerLoginPage() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const data = Object.fromEntries(
      new FormData(e.currentTarget).entries()
    );

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...data,
            role: "user",
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Login failed.");
      }

      window.location.assign("/customer/dashboard");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Login failed."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="provider-register-page">
      <div className="provider-register-container">
        <Link href="/" className="provider-back-link">
          ← Back to DoorHelp
        </Link>

        <div className="provider-register-heading">
          <span className="provider-register-tag">
            CUSTOMER ACCOUNT
          </span>
          <h1>Welcome back.</h1>
          <p>Log in to book and manage your home services.</p>
        </div>

        <form
          className="provider-register-card"
          onSubmit={submit}
        >
          <h2>Customer login</h2>

          <label className="provider-form-label">
            Mobile number
            <input
              className="provider-simple-input"
              name="phone"
              type="tel"
              pattern="[0-9]{10}"
              maxLength={10}
              required
            />
          </label>

          <label className="provider-form-label">
            Password
            <input
              className="provider-simple-input"
              name="password"
              type="password"
              required
            />
          </label>

          {error && <p role="alert">{error}</p>}

          <button
            className="provider-submit-button"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Log in"}
          </button>

          <p className="provider-form-note">
            New customer?{" "}
            <Link href="/register">Create account</Link>
          </p>
        </form>
      </div>
    </main>
  );
}


"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  User,
  Phone,
  MapPin,
  BriefcaseBusiness,
  CheckCircle2,
} from "lucide-react";

const categories = [
  "Electrician",
  "Plumber",
  "Home Cleaning",
  "Maid Services",
  "Driver",
];

export default function ProviderRegister() {
  const [selected, setSelected] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setLoading(true);
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    try { const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/register`, { credentials: "include", method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, role: "provider" }) }); const result = await response.json(); if (!response.ok) throw new Error(result.error || "Registration failed."); setSubmitted(true); }
    catch (error) { setError(error instanceof Error ? error.message : "Registration failed."); } finally { setLoading(false); }
  }

  return (
    <main className="provider-register-page">
      <div className="provider-register-container">

        <Link href="/" className="provider-back-link">
          <ArrowLeft size={18} />
          Back to DoorHelp
        </Link>

        <div className="provider-register-heading">
          <span className="provider-register-tag">
            <BriefcaseBusiness size={15} />
            PARTNER WITH DOORHELP
          </span>

          <h1>Grow your business with DoorHelp.</h1>

          <p>
            Connect with customers, receive service requests
            and build your professional presence.
          </p>
        </div>

        {submitted ? (
          <div className="provider-success">
            <CheckCircle2 size={48} />

            <h2>Application submitted!</h2>

            <p>
              Your provider account has been created. Log in to continue.
            </p>

            <Link href="/provider/login" className="provider-submit-button">
              Log in
              <ArrowRight size={18} />
            </Link>
          </div>
        ) : (
          <form
            className="provider-register-card"
            onSubmit={handleSubmit}
          >
            <input type="hidden" name="role" value="provider" />
            <h2>Provider registration</h2>

            <p className="provider-form-subtitle">
              Enter your details to get started.
            </p>

            {/* Full Name */}
            <label className="provider-form-label">
              Full name

              <span className="provider-input-wrap">
                <User size={18} />

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  required
                />
              </span>
            </label>

            {/* Mobile Number */}
            <label className="provider-form-label">
              Mobile number

              <span className="provider-input-wrap">
                <Phone size={18} />

                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter mobile number"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  required
                />
              </span>
            </label>

            {/* City */}
            <label className="provider-form-label">
              City

              <span className="provider-input-wrap">
                <MapPin size={18} />

                <input
                  type="text"
                  name="city"
                  defaultValue="Lucknow"
                  required
                />
              </span>
            </label>

            {/* Service Area */}
            <label className="provider-form-label">
              Service area

              <input
                className="provider-simple-input"
                type="text"
                name="area"
                placeholder="e.g. Gomti Nagar, Aliganj"
                required
              />
            </label>

            {/* Service Category Dropdown */}
            <label className="provider-form-label">
              Service Category

              <select
                className="provider-simple-input"
                name="category"
                value={selected}
                onChange={(event) =>
                  setSelected(event.target.value)
                }
                required
              >
                <option value="" disabled>
                  Select a service category
                </option>

                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </label>

            {/* Experience */}
            <label className="provider-form-label">
              Years of experience

              <select
                className="provider-simple-input"
                name="experience"
                required
                defaultValue=""
              >
                <option value="" disabled>
                  Select experience
                </option>

                <option value="0-1">
                  Less than 1 year
                </option>

                <option value="1-3">
                  1–3 years
                </option>

                <option value="3-5">
                  3–5 years
                </option>

                <option value="5+">
                  More than 5 years
                </option>
              </select>
            </label>

            {/* About */}
            <label className="provider-form-label">
              About your services

              <textarea
                className="provider-simple-input"
                name="about"
                placeholder="Tell customers about your experience and services..."
                rows={4}
                required
              />
            </label>

            <label className="provider-form-label">Password (at least 8 characters)<input className="provider-simple-input" type="password" name="password" minLength={8} autoComplete="new-password" required /></label>
            {error && <p role="alert">{error}</p>}
            {/* Submit */}
            <button
              type="submit"
              className="provider-submit-button"
            >
              {loading ? "Creating account..." : "Create provider account"}
              <ArrowRight size={18} />
            </button>

            <p className="provider-form-note">
              Already registered? <Link href="/provider/login">Log in</Link>
            </p>
          </form>
        )}
      </div>
    </main>
  );
}




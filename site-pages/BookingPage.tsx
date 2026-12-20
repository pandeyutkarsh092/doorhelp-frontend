
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  MapPin,
  CalendarDays,
  Clock,
  User,
  Phone,
  FileText,
  CheckCircle2,
} from "lucide-react";

export default function BookingPage() {
  const [service, setService] = useState("Electrician");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [today, setToday] = useState("");

  useEffect(() => { setToday(new Date().toISOString().split("T")[0]); }, []);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name || !phone || !address || !date || !time) {
      alert("Please fill in all required fields.");
      return;
    }

    setSubmitted(true);
  }

  if (submitted) {
    return (
      <main className="booking-page">
        <div className="booking-card booking-success">
          <CheckCircle2 size={55} />
          <h1>Booking request ready!</h1>
          <p>
            Your demo booking request for {service} has been prepared.
            Database submission will be added later.
          </p>
          <Link href="/" className="booking-submit">
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="booking-page">
      <div className="booking-container">
        <Link href="/" className="booking-back">
          <ArrowLeft size={18} /> Back to Home
        </Link>

        <div className="booking-heading">
          <span className="booking-tag">DOORHELP BOOKING</span>
          <h1>Book a service</h1>
          <p>Tell us what you need. We'll make it simple.</p>
        </div>

        <form className="booking-card" onSubmit={handleSubmit}>
          <div className="booking-field">
            <label>Choose service *</label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              required
            >
              <option>Electrician</option>
              <option>Plumber</option>
              <option>Home Cleaning</option>
              <option>Maid Services</option>
              <option>Driver</option>
            </select>
          </div>

          <div className="booking-field">
            <label><User size={16} /> Your name *</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="booking-field">
            <label><Phone size={16} /> Phone number *</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter your phone number"
              required
            />
          </div>

          <div className="booking-field">
            <label><MapPin size={16} /> Service address *</label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House number, street, area, Lucknow"
              required
            />
          </div>

          <div className="booking-row">
            <div className="booking-field">
              <label><CalendarDays size={16} /> Preferred date *</label>
              <input
                type="date"
                value={date}
                min={today}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            <div className="booking-field">
              <label><Clock size={16} /> Preferred time *</label>
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
              >
                <option value="">Select time</option>
                <option>9 AM - 12 PM</option>
                <option>12 PM - 3 PM</option>
                <option>3 PM - 6 PM</option>
                <option>6 PM - 9 PM</option>
              </select>
            </div>
          </div>

          <div className="booking-field">
            <label><FileText size={16} /> Additional details (optional)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Describe the work you need..."
            />
          </div>

          <button type="submit" className="booking-submit">
            Submit booking request
          </button>

          <p className="booking-disclaimer">
            Demo only — no real booking or payment will be processed.
          </p>
        </form>
      </div>
    </main>
  );
}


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
  Loader2,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const services = [
  { label: "Electrician", value: "electrician" },
  { label: "Plumber", value: "plumber" },
  { label: "Home Cleaning", value: "home-cleaning" },
  { label: "Maid Services", value: "maid-services" },
  { label: "Driver", value: "driver" },
];

type Booking = {
  id: string;
  service: string;
  date: string;
  time: string;
  address: string;
  status: string;
};

export default function BookingPage() {
  const [service, setService] = useState("electrician");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");

  const [submitted, setSubmitted] = useState(false);
  const [booking, setBooking] = useState<Booking | null>(null);
  const [today, setToday] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setToday(new Date().toLocaleDateString("en-CA"));
  }, []);

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();
    setError("");

    if (!/^\d{10}$/.test(phone)) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }

    if (address.trim().length < 8) {
      setError("Please enter a complete service address.");
      return;
    }

    if (!API_URL) {
      setError("Backend API URL is not configured.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/api/bookings`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            service,
            date,
            time,
            address: address.trim(),
            notes: notes.trim(),
          }),
        }
      );

      const result = await response.json();

      if (response.status === 401) {
        window.location.assign("/login");
        return;
      }

      if (!response.ok) {
        throw new Error(
          result.error || "Unable to create booking."
        );
      }

      setBooking(result.booking);
      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  if (submitted && booking) {
    return (
      <main className="booking-page">
        <div className="booking-card booking-success">
          <CheckCircle2 size={55} />

          <h1>Booking request submitted!</h1>

          <p>
            Your {booking.service.replaceAll("-", " ")}
            {" "}booking has been saved successfully.
          </p>

          <div style={{ margin: "20px 0", lineHeight: 2 }}>
            <p>
              <strong>Booking ID:</strong> {booking.id}
            </p>
            <p>
              <strong>Date:</strong> {booking.date}
            </p>
            <p>
              <strong>Time:</strong> {booking.time}
            </p>
            <p>
              <strong>Status:</strong> Pending
            </p>
          </div>

          <Link
            href="/customer/dashboard"
            className="booking-submit"
          >
            Go to Dashboard
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="booking-page">
      <div className="booking-container">
        <Link href="/" className="booking-back">
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className="booking-heading">
          <span className="booking-tag">
            DOORHELP BOOKING
          </span>

          <h1>Book a service</h1>

          <p>
            Tell us what you need. We'll make it simple.
          </p>
        </div>

        <form
          className="booking-card"
          onSubmit={handleSubmit}
        >
          <div className="booking-field">
            <label>Choose service *</label>

            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              required
            >
              {services.map((item) => (
                <option
                  key={item.value}
                  value={item.value}
                >
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div className="booking-field">
            <label>
              <User size={16} /> Your name *
            </label>

            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="booking-field">
            <label>
              <Phone size={16} /> Phone number *
            </label>

            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter your 10-digit phone number"
              pattern="[0-9]{10}"
              maxLength={10}
              required
            />
          </div>

          <div className="booking-field">
            <label>
              <MapPin size={16} /> Service address *
            </label>

            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House number, street, area, Lucknow"
              required
            />
          </div>

          <div className="booking-row">
            <div className="booking-field">
              <label>
                <CalendarDays size={16} /> Preferred date *
              </label>

              <input
                type="date"
                value={date}
                min={today}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            <div className="booking-field">
              <label>
                <Clock size={16} /> Preferred time *
              </label>

              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
              >
                <option value="">Select time</option>
                <option value="09:00">9 AM - 12 PM</option>
                <option value="12:00">12 PM - 3 PM</option>
                <option value="15:00">3 PM - 6 PM</option>
                <option value="18:00">6 PM - 9 PM</option>
              </select>
            </div>
          </div>

          <div className="booking-field">
            <label>
              <FileText size={16} />
              Additional details (optional)
            </label>

            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Describe the work you need..."
            />
          </div>

          {error && (
            <p
              role="alert"
              style={{
                color: "#dc2626",
                marginBottom: "15px",
              }}
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            className="booking-submit"
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2
                  size={18}
                  className="animate-spin"
                />
                Submitting...
              </>
            ) : (
              "Submit booking request"
            )}
          </button>

          <p className="booking-disclaimer">
            Your booking request will be saved with Pending status.
            No payment is collected at this stage.
          </p>
        </form>
      </div>
    </main>
  );
}

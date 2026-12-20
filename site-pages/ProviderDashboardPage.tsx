
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  CalendarDays,
  BriefcaseBusiness,
  Wallet,
  Star,
  Settings,
  Bell,
  MapPin,
  CheckCircle2,
  XCircle,
  Clock,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";

const initialBookings = [
  {
    id: 1,
    customer: "Rahul Sharma",
    service: "Electrical Repair",
    location: "Gomti Nagar, Lucknow",
    date: "20 Dec 2026",
    time: "10:30 AM",
    price: "₹500",
    status: "Pending",
  },
  {
    id: 2,
    customer: "Priya Verma",
    service: "Fan Installation",
    location: "Aliganj, Lucknow",
    date: "20 Dec 2026",
    time: "12:00 PM",
    price: "₹350",
    status: "Pending",
  },
  {
    id: 3,
    customer: "Amit Singh",
    service: "Switch Repair",
    location: "Indira Nagar, Lucknow",
    date: "19 Dec 2026",
    time: "03:00 PM",
    price: "₹250",
    status: "Accepted",
  },
];

export default function ProviderDashboard() {
  const [bookings, setBookings] = useState(initialBookings);
  const [menuOpen, setMenuOpen] = useState(false);

  function updateBooking(id: number, status: string) {
    setBookings((current) =>
      current.map((booking) =>
        booking.id === id ? { ...booking, status } : booking
      )
    );
  }

  const pending = bookings.filter(
    (booking) => booking.status === "Pending"
  ).length;

  const accepted = bookings.filter(
    (booking) => booking.status === "Accepted"
  ).length;

  return (
    <main className="provider-dashboard">
      <aside className={`provider-sidebar ${menuOpen ? "open" : ""}`}>
        <div className="dashboard-brand">
          <span className="dashboard-brand-icon">D</span>
          <span>DoorHelp</span>
          <button
            className="dashboard-close-menu"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="dashboard-profile">
          <div className="dashboard-avatar">SP</div>
          <div>
            <h3>Service Provider</h3>
            <p>Provider Account</p>
          </div>
        </div>

        <p className="dashboard-nav-title">MENU</p>

        <nav className="dashboard-nav">
          <a href="#overview" className="active">
            <LayoutDashboard size={19} /> Dashboard
          </a>
          <a href="#bookings">
            <CalendarDays size={19} /> Bookings
          </a>
          <a href="#services">
            <BriefcaseBusiness size={19} /> My Services
          </a>
          <a href="#earnings">
            <Wallet size={19} /> Earnings
          </a>
          <a href="#reviews">
            <Star size={19} /> Reviews
          </a>
          <a href="#settings">
            <Settings size={19} /> Settings
          </a>
        </nav>

        <div className="dashboard-sidebar-bottom">
          <Link href="/">← Back to Website</Link>
        </div>
      </aside>

      {menuOpen && (
        <button
          className="dashboard-overlay"
          onClick={() => setMenuOpen(false)}
          aria-label="Close navigation"
        />
      )}

      <section className="provider-dashboard-main">
        <header className="dashboard-topbar">
          <button
            className="dashboard-menu-button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={23} />
          </button>

          <div>
            <h2>Provider Dashboard</h2>
            <p>Manage your services and booking requests.</p>
          </div>

          <button
            className="dashboard-notification"
            aria-label="Notifications"
          >
            <Bell size={20} />
            <span />
          </button>
        </header>

        <div className="dashboard-content" id="overview">
          <div className="dashboard-welcome">
            <div>
              <p className="dashboard-date">SUNDAY, 20 DECEMBER 2026</p>
              <h1>Welcome back, Provider!</h1>
              <p>Here's what's happening with your business today.</p>
            </div>

            <span className="dashboard-demo-badge">
              Demo Dashboard
            </span>
          </div>

          <div className="dashboard-stats">
            <div className="dashboard-stat-card">
              <span className="dashboard-stat-icon blue">
                <CalendarDays size={21} />
              </span>
              <p>Total Bookings</p>
              <h2>{bookings.length}</h2>
              <small>Demo booking records</small>
            </div>

            <div className="dashboard-stat-card">
              <span className="dashboard-stat-icon orange">
                <Clock size={21} />
              </span>
              <p>Pending Requests</p>
              <h2>{pending}</h2>
              <small>Waiting for your response</small>
            </div>

            <div className="dashboard-stat-card">
              <span className="dashboard-stat-icon green">
                <CheckCircle2 size={21} />
              </span>
              <p>Accepted Bookings</p>
              <h2>{accepted}</h2>
              <small>Accepted demo requests</small>
            </div>

            <div className="dashboard-stat-card">
              <span className="dashboard-stat-icon purple">
                <Wallet size={21} />
              </span>
              <p>Demo Earnings</p>
              <h2>₹1,100</h2>
              <small>Sample amount only</small>
            </div>
          </div>

          <section className="dashboard-bookings" id="bookings">
            <div className="dashboard-section-heading">
              <div>
                <h2>Recent Booking Requests</h2>
                <p>Review and respond to customer requests.</p>
              </div>
              <span className="dashboard-count">
                {pending} Pending
              </span>
            </div>

            <div className="dashboard-table-wrap">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Service</th>
                    <th>Location</th>
                    <th>Date & Time</th>
                    <th>Price</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {bookings.map((booking) => (
                    <tr key={booking.id}>
                      <td>
                        <strong>{booking.customer}</strong>
                      </td>
                      <td>{booking.service}</td>
                      <td>
                        <span className="dashboard-location">
                          <MapPin size={14} />
                          {booking.location}
                        </span>
                      </td>
                      <td>
                        {booking.date}
                        <br />
                        <small>{booking.time}</small>
                      </td>
                      <td>
                        <strong>{booking.price}</strong>
                      </td>
                      <td>
                        <span
                          className={`dashboard-status ${booking.status.toLowerCase()}`}
                        >
                          {booking.status}
                        </span>
                      </td>
                      <td>
                        {booking.status === "Pending" ? (
                          <div className="dashboard-actions">
                            <button
                              className="dashboard-accept"
                              onClick={() =>
                                updateBooking(booking.id, "Accepted")
                              }
                            >
                              Accept
                            </button>
                            <button
                              className="dashboard-reject"
                              onClick={() =>
                                updateBooking(booking.id, "Rejected")
                              }
                            >
                              Reject
                            </button>
                          </div>
                        ) : (
                          <span className="dashboard-action-done">
                            {booking.status}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="dashboard-bottom-grid">
            <section className="dashboard-info-card" id="services">
              <div className="dashboard-section-heading">
                <h2>My Service</h2>
                <BriefcaseBusiness size={20} />
              </div>
              <h3>Electrician</h3>
              <p>Primary service category</p>
              <span className="dashboard-status accepted">
                Demo Profile
              </span>
            </section>

            <section className="dashboard-info-card" id="reviews">
              <div className="dashboard-section-heading">
                <h2>Customer Reviews</h2>
                <Star size={20} />
              </div>
              <h3>New provider</h3>
              <p>Customer ratings will appear here after completed bookings.</p>
            </section>
          </div>

          <section className="dashboard-earnings-card" id="earnings">
            <div>
              <h2>Earnings Overview</h2>
              <p>Your earnings summary will appear here.</p>
              <small>Sample dashboard data — no real payments recorded.</small>
            </div>
            <Wallet size={35} />
          </section>

          <footer className="dashboard-footer" id="settings">
            © 2026 DoorHelp. Help at Your Doorstep.
          </footer>
        </div>
      </section>
    </main>
  );
}

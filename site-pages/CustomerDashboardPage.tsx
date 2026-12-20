
"use client";

import Link from "next/link";
import {
  Home,
  CalendarDays,
  MapPin,
  UserRound,
  Headphones,
  Search,
  ArrowRight,
  Zap,
  Droplets,
  Sparkles,
  Users,
  Car,
  Menu,
  X,
  LogOut,
  RefreshCw,
  Ban,
  Clock,
  CheckCircle2,
  Bell,
  CheckCheck,
  BellRing,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const services = [
  {
    name: "Electrician",
    description: "Electrical repairs and installation",
    icon: Zap,
    link: "/services/electrician",
  },
  {
    name: "Plumber",
    description: "Pipes, taps and bathroom repairs",
    icon: Droplets,
    link: "/services/plumber",
  },
  {
    name: "Home Cleaning",
    description: "Professional home cleaning",
    icon: Sparkles,
    link: "/services/home-cleaning",
  },
  {
    name: "Maid Services",
    description: "Daily household assistance",
    icon: Users,
    link: "/services/maid-services",
  },
  {
    name: "Driver",
    description: "Book a driver when you need one",
    icon: Car,
    link: "/services/driver",
  },
];

type Booking = {
  id: string;
  service: string;
  date: string;
  time: string;
  address: string;
  notes?: string;
  status: string;
  createdAt?: string;
};

type Notification = {
  id: string;
  type: string;
  title: string;
  message: string;
  bookingId?: string | null;
  isRead: boolean;
  createdAt: string;
};

function formatDate(date: string) {
  if (!date) return "Date unavailable";

  const parts = date.split("-");

  if (parts.length === 3) {
    const parsed = new Date(
      Number(parts[0]),
      Number(parts[1]) - 1,
      Number(parts[2])
    );

    return parsed.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  return date;
}

function formatService(service: string) {
  const names: Record<string, string> = {
    electrician: "Electrician",
    plumber: "Plumber",
    "home-cleaning": "Home Cleaning",
    "maid-services": "Maid Services",
    driver: "Driver",
  };

  return names[service] || service;
}

function formatStatus(status: string) {
  return status.replaceAll("_", " ");
}

function getStatusColor(status: string) {
  switch (status.toLowerCase()) {
    case "completed":
      return { background: "#dcfce7", color: "#166534" };

    case "accepted":
    case "confirmed":
      return { background: "#dbeafe", color: "#1d4ed8" };

    case "cancelled":
    case "rejected":
      return { background: "#fee2e2", color: "#b91c1c" };

    case "in_progress":
    case "in progress":
      return { background: "#fef3c7", color: "#92400e" };

    default:
      return { background: "#f1f5f9", color: "#475569" };
  }
}

function formatNotificationTime(value: string) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
}

function getNotificationIcon(type: string) {
  switch (type) {
    case "booking_accepted":
      return <CheckCircle2 size={19} />;

    case "booking_completed":
      return <CheckCheck size={19} />;

    case "booking_cancelled":
      return <Ban size={19} />;

    case "booking_rejected":
      return <X size={19} />;

    default:
      return <BellRing size={19} />;
  }
}

export default function CustomerDashboardPage({
  customerName,
}: {
  customerName: string;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loadingBookings, setLoadingBookings] = useState(true);
  const [bookingError, setBookingError] = useState("");

  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [cancelError, setCancelError] = useState("");
  const [cancelSuccess, setCancelSuccess] = useState("");

  // NOTIFICATION STATES

  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [loadingNotifications, setLoadingNotifications] = useState(true);
  const [notificationError, setNotificationError] = useState("");
  const [markingNotificationId, setMarkingNotificationId] =
    useState<string | null>(null);
  const [markingAll, setMarkingAll] = useState(false);

  const notificationRef = useRef<HTMLDivElement>(null);

  // ==========================================
  // FETCH BOOKINGS
  // ==========================================

  const fetchBookings = useCallback(async () => {
    setLoadingBookings(true);
    setBookingError("");

    try {
      if (!API_URL) {
        throw new Error(
          "API URL is missing. Please configure NEXT_PUBLIC_API_URL."
        );
      }

      const response = await fetch(`${API_URL}/api/bookings`, {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      if (response.status === 401) {
        window.location.assign("/login");
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || data.message || "Unable to load bookings."
        );
      }

      const bookingList = Array.isArray(data)
        ? data
        : Array.isArray(data.bookings)
          ? data.bookings
          : [];

      setBookings(bookingList);
    } catch (error) {
      setBookingError(
        error instanceof Error
          ? error.message
          : "Something went wrong while loading bookings."
      );
    } finally {
      setLoadingBookings(false);
    }
  }, []);

  useEffect(() => {
    void fetchBookings();
  }, [fetchBookings]);

  // ==========================================
  // FETCH NOTIFICATIONS
  // ==========================================

  const fetchNotifications = useCallback(async () => {
    if (!API_URL) {
      setNotificationError("API URL is not configured.");
      setLoadingNotifications(false);
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/notifications`, {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      if (response.status === 401) {
        window.location.assign("/login");
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to load notifications."
        );
      }

      setNotifications(
        Array.isArray(data.notifications)
          ? data.notifications
          : []
      );

      setUnreadCount(
        Number.isFinite(data.unreadCount)
          ? data.unreadCount
          : 0
      );

      setNotificationError("");
    } catch (error) {
      setNotificationError(
        error instanceof Error
          ? error.message
          : "Unable to load notifications."
      );
    } finally {
      setLoadingNotifications(false);
    }
  }, []);

  useEffect(() => {
    void fetchNotifications();

    const interval = window.setInterval(() => {
      void fetchNotifications();
    }, 30000);

    return () => window.clearInterval(interval);
  }, [fetchNotifications]);

  // ==========================================
  // CLOSE NOTIFICATION PANEL ON OUTSIDE CLICK
  // ==========================================

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target as Node)
      ) {
        setNotificationsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  // ==========================================
  // MARK ONE NOTIFICATION AS READ
  // ==========================================

  async function markNotificationRead(notification: Notification) {
    if (notification.isRead || markingNotificationId) return;

    if (!API_URL) return;

    setMarkingNotificationId(notification.id);

    try {
      const response = await fetch(
        `${API_URL}/api/notifications/${encodeURIComponent(
          notification.id
        )}/read`,
        {
          method: "PATCH",
          credentials: "include",
        }
      );

      if (response.status === 401) {
        window.location.assign("/login");
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to mark notification as read."
        );
      }

      setNotifications((previous) =>
        previous.map((item) =>
          item.id === notification.id
            ? { ...item, isRead: true }
            : item
        )
      );

      setUnreadCount((previous) => Math.max(0, previous - 1));
    } catch (error) {
      setNotificationError(
        error instanceof Error
          ? error.message
          : "Unable to update notification."
      );
    } finally {
      setMarkingNotificationId(null);
    }
  }

  // ==========================================
  // MARK ALL NOTIFICATIONS AS READ
  // ==========================================

  async function markAllNotificationsRead() {
    if (unreadCount === 0 || markingAll || !API_URL) return;

    setMarkingAll(true);

    try {
      const response = await fetch(
        `${API_URL}/api/notifications/read-all`,
        {
          method: "PATCH",
          credentials: "include",
        }
      );

      if (response.status === 401) {
        window.location.assign("/login");
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to update notifications."
        );
      }

      setNotifications((previous) =>
        previous.map((item) => ({
          ...item,
          isRead: true,
        }))
      );

      setUnreadCount(0);
      setNotificationError("");
    } catch (error) {
      setNotificationError(
        error instanceof Error
          ? error.message
          : "Unable to mark all notifications as read."
      );
    } finally {
      setMarkingAll(false);
    }
  }

  // ==========================================
  // CANCEL BOOKING
  // ==========================================

  async function cancelBooking(booking: Booking) {
    const confirmed = window.confirm(
      `Are you sure you want to cancel your ${formatService(
        booking.service
      )} booking?`
    );

    if (!confirmed) return;

    setCancellingId(booking.id);
    setCancelError("");
    setCancelSuccess("");

    try {
      if (!API_URL) {
        throw new Error("API URL is not configured.");
      }

      const response = await fetch(
        `${API_URL}/api/bookings/${encodeURIComponent(
          booking.id
        )}/cancel`,
        {
          method: "PATCH",
          credentials: "include",
        }
      );

      if (response.status === 401) {
        window.location.assign("/login");
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || data.message || "Unable to cancel booking."
        );
      }

      setCancelSuccess("Your booking has been cancelled successfully.");

      await fetchBookings();
      await fetchNotifications();
    } catch (error) {
      setCancelError(
        error instanceof Error
          ? error.message
          : "Something went wrong while cancelling the booking."
      );
    } finally {
      setCancellingId(null);
    }
  }

  // ==========================================
  // LOGOUT
  // ==========================================

  async function logout() {
    try {
      if (API_URL) {
        await fetch(`${API_URL}/api/auth/logout`, {
          method: "POST",
          credentials: "include",
        });
      }
    } finally {
      window.location.assign("/login");
    }
  }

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
          <div className="dashboard-avatar">
            {customerName.charAt(0).toUpperCase()}
          </div>

          <div>
            <h3>{customerName}</h3>
            <p>Customer Account</p>
          </div>
        </div>

        <p className="dashboard-nav-title">MENU</p>

        <nav className="dashboard-nav">
          <a href="#overview" className="active">
            <Home size={19} /> Dashboard
          </a>

          <a href="#services">
            <Search size={19} /> Find Services
          </a>

          <a href="#bookings">
            <CalendarDays size={19} /> My Bookings
          </a>

          <a href="#addresses">
            <MapPin size={19} /> My Addresses
          </a>

          <a href="#profile">
            <UserRound size={19} /> My Profile
          </a>

          <a href="#support">
            <Headphones size={19} /> Help & Support
          </a>
        </nav>

        <div className="dashboard-sidebar-bottom">
          <button
            onClick={logout}
            style={{
              background: "transparent",
              border: 0,
              color: "white",
              display: "flex",
              gap: 10,
              alignItems: "center",
              cursor: "pointer",
              font: "inherit",
            }}
          >
            <LogOut size={17} /> Log out
          </button>

          <p style={{ marginTop: 18 }}>
            <Link href="/">← Back to Website</Link>
          </p>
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
        <header
          className="dashboard-topbar"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 15,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 13 }}>
            <button
              className="dashboard-menu-button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={23} />
            </button>

            <div>
              <h2>Customer Dashboard</h2>
              <p>Manage your home services in one place.</p>
            </div>
          </div>

          {/* NOTIFICATION BELL */}

          <div
            ref={notificationRef}
            style={{ position: "relative", flexShrink: 0 }}
          >
            <button
              type="button"
              onClick={() => {
                setNotificationsOpen((previous) => !previous);

                if (!notificationsOpen) {
                  void fetchNotifications();
                }
              }}
              aria-label={`Notifications, ${unreadCount} unread`}
              aria-expanded={notificationsOpen}
              style={{
                position: "relative",
                width: 44,
                height: 44,
                borderRadius: 12,
                border: "1px solid #e2e8f0",
                background: notificationsOpen ? "#eff6ff" : "white",
                color: "#14213d",
                display: "grid",
                placeItems: "center",
                cursor: "pointer",
              }}
            >
              <Bell size={21} />

              {unreadCount > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: -6,
                    right: -6,
                    minWidth: 19,
                    height: 19,
                    padding: "0 5px",
                    borderRadius: 20,
                    background: "#dc2626",
                    color: "white",
                    fontSize: 10,
                    fontWeight: 800,
                    display: "grid",
                    placeItems: "center",
                    border: "2px solid white",
                  }}
                >
                  {unreadCount > 99 ? "99+" : unreadCount}
                </span>
              )}
            </button>

            {/* NOTIFICATION DROPDOWN */}

            {notificationsOpen && (
              <div
                style={{
                  position: "absolute",
                  top: 55,
                  right: 0,
                  width: "min(370px, calc(100vw - 35px))",
                  maxHeight: 480,
                  overflowY: "auto",
                  background: "white",
                  border: "1px solid #e2e8f0",
                  borderRadius: 14,
                  boxShadow: "0 15px 45px rgba(15, 23, 42, 0.16)",
                  zIndex: 100,
                }}
              >
                <div
                  style={{
                    padding: "17px 17px 13px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    borderBottom: "1px solid #eef2f7",
                    gap: 10,
                  }}
                >
                  <div>
                    <h3
                      style={{
                        fontSize: 16,
                        color: "#14213d",
                        marginBottom: 3,
                      }}
                    >
                      Notifications
                    </h3>

                    <p style={{ fontSize: 11, color: "#64748b" }}>
                      {unreadCount} unread messages
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    disabled={unreadCount === 0 || markingAll}
                    style={{
                      border: 0,
                      background: "transparent",
                      color: "#2563eb",
                      fontSize: 11,
                      fontWeight: 700,
                      cursor:
                        unreadCount === 0 || markingAll
                          ? "not-allowed"
                          : "pointer",
                      opacity: unreadCount === 0 || markingAll ? 0.5 : 1,
                    }}
                  >
                    {markingAll ? "Updating..." : "Mark all read"}
                  </button>
                </div>

                {notificationError && (
                  <div
                    role="alert"
                    style={{
                      padding: 12,
                      background: "#fef2f2",
                      color: "#b91c1c",
                      fontSize: 12,
                    }}
                  >
                    {notificationError}
                  </div>
                )}

                {loadingNotifications ? (
                  <div
                    style={{
                      padding: 30,
                      textAlign: "center",
                      color: "#64748b",
                      fontSize: 13,
                    }}
                  >
                    <RefreshCw
                      size={22}
                      style={{ margin: "0 auto 9px" }}
                    />
                    Loading notifications...
                  </div>
                ) : notifications.length === 0 ? (
                  <div
                    style={{
                      padding: 32,
                      textAlign: "center",
                      color: "#64748b",
                    }}
                  >
                    <Bell
                      size={30}
                      style={{ margin: "0 auto 12px", color: "#94a3b8" }}
                    />

                    <h4
                      style={{
                        color: "#14213d",
                        fontSize: 14,
                        marginBottom: 6,
                      }}
                    >
                      You're all caught up!
                    </h4>

                    <p style={{ fontSize: 12 }}>
                      New booking updates will appear here.
                    </p>
                  </div>
                ) : (
                  <div>
                    {notifications.map((notification) => (
                      <div
                        key={notification.id}
                        style={{
                          display: "flex",
                          gap: 12,
                          padding: 14,
                          borderBottom: "1px solid #f1f5f9",
                          background: notification.isRead
                            ? "white"
                            : "#eff6ff",
                        }}
                      >
                        <div
                          style={{
                            width: 36,
                            height: 36,
                            flexShrink: 0,
                            borderRadius: 10,
                            background: notification.isRead
                              ? "#f1f5f9"
                              : "#dbeafe",
                            color: "#2563eb",
                            display: "grid",
                            placeItems: "center",
                          }}
                        >
                          {getNotificationIcon(notification.type)}
                        </div>

                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              gap: 8,
                            }}
                          >
                            <h4
                              style={{
                                fontSize: 12,
                                fontWeight: 750,
                                color: "#14213d",
                              }}
                            >
                              {notification.title}
                            </h4>

                            {!notification.isRead && (
                              <span
                                style={{
                                  width: 7,
                                  height: 7,
                                  borderRadius: "50%",
                                  background: "#2563eb",
                                  flexShrink: 0,
                                  marginTop: 4,
                                }}
                              />
                            )}
                          </div>

                          <p
                            style={{
                              color: "#64748b",
                              fontSize: 11,
                              lineHeight: 1.6,
                              marginTop: 5,
                            }}
                          >
                            {notification.message}
                          </p>

                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              gap: 8,
                              marginTop: 9,
                            }}
                          >
                            <span
                              style={{
                                color: "#94a3b8",
                                fontSize: 10,
                              }}
                            >
                              {formatNotificationTime(
                                notification.createdAt
                              )}
                            </span>

                            {!notification.isRead && (
                              <button
                                type="button"
                                disabled={
                                  markingNotificationId === notification.id
                                }
                                onClick={() =>
                                  void markNotificationRead(notification)
                                }
                                style={{
                                  border: 0,
                                  background: "transparent",
                                  color: "#2563eb",
                                  fontSize: 10,
                                  fontWeight: 700,
                                  cursor: "pointer",
                                }}
                              >
                                {markingNotificationId === notification.id
                                  ? "Updating..."
                                  : "Mark read"}
                              </button>
                            )}
                          </div>

                          {notification.bookingId && (
                            <button
                              type="button"
                              onClick={() => {
                                if (!notification.isRead) {
                                  void markNotificationRead(notification);
                                }

                                setNotificationsOpen(false);

                                document
                                  .getElementById("bookings")
                                  ?.scrollIntoView({
                                    behavior: "smooth",
                                  });
                              }}
                              style={{
                                marginTop: 8,
                                border: 0,
                                background: "transparent",
                                color: "#2563eb",
                                fontSize: 11,
                                fontWeight: 700,
                                cursor: "pointer",
                                padding: 0,
                              }}
                            >
                              View bookings →
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div
                  style={{
                    padding: 11,
                    textAlign: "center",
                    borderTop: "1px solid #eef2f7",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => void fetchNotifications()}
                    style={{
                      border: 0,
                      background: "transparent",
                      color: "#64748b",
                      fontSize: 11,
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <RefreshCw size={12} /> Refresh notifications
                  </button>
                </div>
              </div>
            )}
          </div>
        </header>

        <div className="dashboard-content" id="overview">
          <div className="dashboard-welcome">
            <div>
              <p className="dashboard-date">WELCOME TO DOORHELP</p>
              <h1>Hello, {customerName}!</h1>
              <p>What service do you need today?</p>
            </div>
          </div>

          <section
            style={{
              padding: 30,
              borderRadius: 16,
              background: "#14213d",
              color: "white",
              marginBottom: 30,
            }}
          >
            <h2 style={{ fontSize: 25, marginBottom: 10 }}>
              Help at Your Doorstep.
            </h2>

            <p style={{ color: "#cbd5e1", marginBottom: 20 }}>
              Find trusted home services for your everyday needs.
            </p>

            <a
              href="#services"
              className="btn-primary"
              style={{
                background: "#2563eb",
                color: "white",
                border: 0,
              }}
            >
              Explore Services <ArrowRight size={17} />
            </a>
          </section>

          {/* POPULAR SERVICES */}

          <section id="services" style={{ marginBottom: 35 }}>
            <div className="dashboard-section-heading">
              <div>
                <h2>Popular Services</h2>
                <p>Choose the service you need.</p>
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
                gap: 16,
              }}
            >
              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <Link
                    href={service.link}
                    key={service.name}
                    style={{
                      background: "white",
                      border: "1px solid #e5eaf1",
                      borderRadius: 13,
                      padding: 22,
                      display: "block",
                      color: "#172033",
                    }}
                  >
                    <span
                      style={{
                        width: 45,
                        height: 45,
                        display: "grid",
                        placeItems: "center",
                        borderRadius: 11,
                        background: "#eff6ff",
                        color: "#2563eb",
                        marginBottom: 17,
                      }}
                    >
                      <Icon size={23} />
                    </span>

                    <h3 style={{ fontSize: 16, marginBottom: 7 }}>
                      {service.name}
                    </h3>

                    <p
                      style={{
                        color: "#64748b",
                        fontSize: 12,
                        lineHeight: 1.6,
                      }}
                    >
                      {service.description}
                    </p>

                    <span
                      style={{
                        color: "#2563eb",
                        fontSize: 12,
                        fontWeight: 700,
                        display: "inline-flex",
                        gap: 6,
                        marginTop: 17,
                      }}
                    >
                      Explore <ArrowRight size={15} />
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* MY BOOKINGS */}

          <section className="dashboard-bookings" id="bookings">
            <div className="dashboard-section-heading">
              <div>
                <h2>My Bookings</h2>
                <p>View and manage your service bookings.</p>
              </div>

              <button
                onClick={fetchBookings}
                disabled={loadingBookings}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                  border: "1px solid #dbe3ef",
                  background: "white",
                  color: "#2563eb",
                  padding: "9px 13px",
                  borderRadius: 9,
                  cursor: loadingBookings ? "not-allowed" : "pointer",
                  opacity: loadingBookings ? 0.6 : 1,
                }}
              >
                <RefreshCw size={15} />
                Refresh
              </button>
            </div>

            {cancelSuccess && (
              <div
                role="status"
                style={{
                  padding: 14,
                  background: "#dcfce7",
                  color: "#166534",
                  borderRadius: 9,
                  marginTop: 15,
                  marginBottom: 15,
                  display: "flex",
                  alignItems: "center",
                  gap: 9,
                  fontSize: 14,
                }}
              >
                <CheckCircle2 size={19} />
                {cancelSuccess}
              </div>
            )}

            {cancelError && (
              <div
                role="alert"
                style={{
                  padding: 14,
                  background: "#fee2e2",
                  color: "#b91c1c",
                  borderRadius: 9,
                  marginTop: 15,
                  marginBottom: 15,
                  fontSize: 14,
                }}
              >
                {cancelError}
              </div>
            )}

            {loadingBookings ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "40px 15px",
                  color: "#64748b",
                }}
              >
                <RefreshCw
                  size={28}
                  style={{ margin: "0 auto 12px" }}
                />
                <p>Loading your bookings...</p>
              </div>
            ) : bookingError ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "30px 15px",
                  color: "#b91c1c",
                }}
              >
                <p style={{ marginBottom: 15 }}>{bookingError}</p>

                <button
                  onClick={fetchBookings}
                  style={{
                    background: "#2563eb",
                    color: "white",
                    border: 0,
                    padding: "10px 18px",
                    borderRadius: 8,
                    cursor: "pointer",
                  }}
                >
                  Try Again
                </button>
              </div>
            ) : bookings.length === 0 ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "35px 15px",
                  color: "#64748b",
                }}
              >
                <CalendarDays
                  size={35}
                  style={{ margin: "0 auto 15px", color: "#2563eb" }}
                />

                <h3 style={{ color: "#172033", marginBottom: 8 }}>
                  No bookings to show yet
                </h3>

                <p style={{ fontSize: 13, marginBottom: 18 }}>
                  Your bookings will appear here after you book a service.
                </p>

                <Link
                  href="/booking"
                  style={{
                    display: "inline-block",
                    background: "#2563eb",
                    color: "white",
                    padding: "11px 18px",
                    borderRadius: 8,
                  }}
                >
                  Book a Service
                </Link>
              </div>
            ) : (
              <div
                style={{
                  display: "grid",
                  gap: 14,
                  marginTop: 20,
                }}
              >
                {bookings.map((booking) => {
                  const canCancel = ["pending", "accepted"].includes(
                    booking.status.toLowerCase()
                  );

                  const isCancelling = cancellingId === booking.id;

                  return (
                    <article
                      key={booking.id}
                      style={{
                        background: "white",
                        border: "1px solid #e5eaf1",
                        borderRadius: 13,
                        padding: 20,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "flex-start",
                          flexWrap: "wrap",
                          gap: 12,
                          marginBottom: 15,
                        }}
                      >
                        <div>
                          <h3
                            style={{
                              color: "#172033",
                              fontSize: 17,
                              marginBottom: 5,
                            }}
                          >
                            {formatService(booking.service)}
                          </h3>

                          <p style={{ color: "#64748b", fontSize: 12 }}>
                            Booking ID: {booking.id}
                          </p>
                        </div>

                        <span
                          style={{
                            ...getStatusColor(booking.status || "pending"),
                            padding: "6px 11px",
                            borderRadius: 20,
                            fontSize: 12,
                            fontWeight: 700,
                            textTransform: "capitalize",
                          }}
                        >
                          {formatStatus(booking.status || "pending")}
                        </span>
                      </div>

                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns:
                            "repeat(auto-fit, minmax(150px, 1fr))",
                          gap: 14,
                          color: "#475569",
                          fontSize: 13,
                        }}
                      >
                        <div>
                          <CalendarDays
                            size={16}
                            style={{
                              display: "inline",
                              marginRight: 7,
                              color: "#2563eb",
                            }}
                          />
                          {formatDate(booking.date)}
                        </div>

                        <div>
                          <Clock
                            size={16}
                            style={{
                              display: "inline",
                              marginRight: 7,
                              color: "#2563eb",
                            }}
                          />
                          {booking.time || "Time unavailable"}
                        </div>

                        <div>
                          <MapPin
                            size={16}
                            style={{
                              display: "inline",
                              marginRight: 7,
                              color: "#2563eb",
                            }}
                          />
                          {booking.address}
                        </div>
                      </div>

                      {booking.notes && (
                        <p
                          style={{
                            marginTop: 14,
                            color: "#64748b",
                            fontSize: 13,
                          }}
                        >
                          Notes: {booking.notes}
                        </p>
                      )}

                      {canCancel && (
                        <div
                          style={{
                            borderTop: "1px solid #eef2f7",
                            marginTop: 18,
                            paddingTop: 15,
                            display: "flex",
                            justifyContent: "flex-end",
                          }}
                        >
                          <button
                            onClick={() => cancelBooking(booking)}
                            disabled={isCancelling}
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              gap: 8,
                              padding: "10px 15px",
                              borderRadius: 8,
                              border: "1px solid #fecaca",
                              background: isCancelling ? "#f1f5f9" : "#fff1f2",
                              color: "#b91c1c",
                              fontSize: 13,
                              fontWeight: 700,
                              cursor: isCancelling ? "not-allowed" : "pointer",
                              opacity: isCancelling ? 0.7 : 1,
                            }}
                          >
                            {isCancelling ? (
                              <>
                                <RefreshCw size={15} />
                                Cancelling...
                              </>
                            ) : (
                              <>
                                <Ban size={15} />
                                Cancel Booking
                              </>
                            )}
                          </button>
                        </div>
                      )}

                      {booking.status.toLowerCase() === "cancelled" && (
                        <p
                          style={{
                            marginTop: 15,
                            paddingTop: 13,
                            borderTop: "1px solid #fee2e2",
                            color: "#b91c1c",
                            fontSize: 13,
                            display: "flex",
                            alignItems: "center",
                            gap: 7,
                          }}
                        >
                          <Ban size={16} />
                          This booking has been cancelled.
                        </p>
                      )}

                      {booking.status.toLowerCase() === "completed" && (
                        <p
                          style={{
                            marginTop: 15,
                            paddingTop: 13,
                            borderTop: "1px solid #dcfce7",
                            color: "#15803d",
                            fontSize: 13,
                            display: "flex",
                            alignItems: "center",
                            gap: 7,
                          }}
                        >
                          <CheckCircle2 size={16} />
                          Service completed successfully.
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {/* OTHER DASHBOARD SECTIONS */}

          <div className="dashboard-bottom-grid">
            <section className="dashboard-info-card" id="addresses">
              <div className="dashboard-section-heading">
                <h2>My Addresses</h2>
                <MapPin size={20} />
              </div>

              <p>Save your home or other service addresses.</p>
              <small>Address management is coming next.</small>
            </section>

            <section className="dashboard-info-card" id="profile">
              <div className="dashboard-section-heading">
                <h2>My Profile</h2>
                <UserRound size={20} />
              </div>

              <h3>{customerName}</h3>
              <p>Customer account</p>
            </section>
          </div>

          <section className="dashboard-earnings-card" id="support">
            <div>
              <h2>Need Help?</h2>
              <p>DoorHelp support information will appear here.</p>
            </div>

            <Headphones size={35} />
          </section>

          <footer className="dashboard-footer">
            © 2026 DoorHelp. Help at Your Doorstep.
          </footer>
        </div>
      </section>
    </main>
  );
}


"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  Clock,
  CheckCircle2,
  XCircle,
  MapPin,
  CalendarDays,
  User,
  Phone,
  LogOut,
  RefreshCw,
  Play,
  CheckCheck,
  Menu,
  X,
  Ban,
  Bell,
  BellRing,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

type Booking = {
  id: string;
  customerName: string;
  customerPhone?: string;
  service: string;
  date: string;
  time: string;
  address: string;
  notes?: string;
  status:
    | "pending"
    | "accepted"
    | "in_progress"
    | "completed"
    | "cancelled";
  providerId?: string;
  providerName?: string;
  createdAt: string;
  cancelledAt?: string;
};

type ProviderProfile = {
  id: string;
  name: string;
  category: string;
  city: string;
  area: string;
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

export default function ProviderDashboardPage() {
  const [provider, setProvider] = useState<ProviderProfile | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notificationLoading, setNotificationLoading] = useState(false);
  const [notificationError, setNotificationError] = useState("");
  const [markingNotifications, setMarkingNotifications] = useState(false);

  const loadBookings = useCallback(async () => {
    if (!API_URL) {
      setError("NEXT_PUBLIC_API_URL is missing.");
      setLoading(false);
      return;
    }

    try {
      setError("");

      const response = await fetch(`${API_URL}/api/provider/bookings`, {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      const data = await response.json();

      if (response.status === 401) {
        window.location.href = "/provider/login";
        return;
      }

      if (!response.ok) {
        throw new Error(data.error || "Unable to load bookings.");
      }

      setProvider(data.provider || null);
      setBookings(Array.isArray(data.bookings) ? data.bookings : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, []);

  const loadNotifications = useCallback(async () => {
    if (!API_URL) return;

    try {
      setNotificationError("");

      const response = await fetch(`${API_URL}/api/notifications`, {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      if (response.status === 401) {
        window.location.href = "/provider/login";
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to load notifications.");
      }

      const items = Array.isArray(data.notifications)
        ? data.notifications
        : [];

      setNotifications(items);
      setUnreadCount(
        typeof data.unreadCount === "number"
          ? data.unreadCount
          : items.filter((item: Notification) => !item.isRead).length
      );
    } catch (err) {
      setNotificationError(
        err instanceof Error ? err.message : "Unable to load notifications."
      );
    } finally {
      setNotificationLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBookings();
    loadNotifications();

    const interval = window.setInterval(() => {
      loadNotifications();
      loadBookings();
    }, 30000);

    return () => window.clearInterval(interval);
  }, [loadBookings, loadNotifications]);

  const markNotificationRead = async (notificationId: string) => {
    if (!API_URL) return;

    try {
      const response = await fetch(
        `${API_URL}/api/notifications/${encodeURIComponent(notificationId)}/read`,
        {
          method: "PATCH",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to update notification.");
      }

      setNotifications((current) =>
        current.map((item) =>
          item.id === notificationId ? { ...item, isRead: true } : item
        )
      );

      setUnreadCount((count) => Math.max(0, count - 1));
    } catch (err) {
      setNotificationError(
        err instanceof Error ? err.message : "Unable to update notification."
      );
    }
  };

  const markAllNotificationsRead = async () => {
    if (!API_URL || unreadCount === 0) return;

    try {
      setMarkingNotifications(true);
      setNotificationError("");

      const response = await fetch(
        `${API_URL}/api/notifications/read-all`,
        {
          method: "PATCH",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to mark notifications as read.");
      }

      setNotifications((current) =>
        current.map((item) => ({ ...item, isRead: true }))
      );
      setUnreadCount(0);
    } catch (err) {
      setNotificationError(
        err instanceof Error ? err.message : "Unable to update notifications."
      );
    } finally {
      setMarkingNotifications(false);
    }
  };

  const updateBooking = async (
    bookingId: string,
    action: "accept" | "reject" | "start" | "complete"
  ) => {
    if (!API_URL) {
      setError("NEXT_PUBLIC_API_URL is missing.");
      return;
    }

    try {
      setUpdatingId(bookingId);
      setError("");
      setSuccess("");

      const response = await fetch(
        `${API_URL}/api/provider/bookings/${encodeURIComponent(bookingId)}`,
        {
          method: "PATCH",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action }),
        }
      );

      const data = await response.json();

      if (response.status === 401) {
        window.location.href = "/provider/login";
        return;
      }

      if (!response.ok) {
        throw new Error(data.error || "Unable to update booking.");
      }

      setSuccess(data.message || "Booking updated successfully.");

      await Promise.all([loadBookings(), loadNotifications()]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setUpdatingId("");
    }
  };

  const logout = async () => {
    try {
      if (API_URL) {
        await fetch(`${API_URL}/api/auth/logout`, {
          method: "POST",
          credentials: "include",
        });
      }
    } finally {
      window.location.href = "/provider/login";
    }
  };

  const activeBookings = bookings.filter(
    (booking) => booking.status !== "cancelled"
  );

  const pendingCount = bookings.filter(
    (booking) => booking.status === "pending"
  ).length;

  const progressCount = bookings.filter(
    (booking) => booking.status === "in_progress"
  ).length;

  const completedCount = bookings.filter(
    (booking) => booking.status === "completed"
  ).length;

  const cancelledCount = bookings.filter(
    (booking) => booking.status === "cancelled"
  ).length;

  const statusLabel = (status: Booking["status"]) => {
    const labels: Record<Booking["status"], string> = {
      pending: "Pending",
      accepted: "Accepted",
      in_progress: "In Progress",
      completed: "Completed",
      cancelled: "Cancelled",
    };

    return labels[status] || status;
  };

  const formatNotificationDate = (date: string) => {
    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) return "";

    return parsed.toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const handleNotificationClick = async (notification: Notification) => {
    if (!notification.isRead) {
      await markNotificationRead(notification.id);
    }

    setNotificationsOpen(false);

    if (notification.bookingId) {
      document.getElementById("booking-requests")?.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  const closeMobile = () => setMobileOpen(false);

  return (
    <div className="provider-dashboard">
      {mobileOpen && (
        <button
          className="dashboard-mobile-overlay"
          onClick={closeMobile}
          aria-label="Close navigation"
        />
      )}

      <aside
        className={`provider-sidebar ${
          mobileOpen ? "provider-sidebar-open" : ""
        }`}
      >
        <button
          className="dashboard-mobile-close"
          onClick={closeMobile}
          aria-label="Close menu"
        >
          <X size={20} />
        </button>

        <div className="dashboard-brand">
          <div className="dashboard-brand-icon">D</div>
          <span>DoorHelp</span>
        </div>

        <div className="dashboard-profile">
          <div className="dashboard-avatar">
            <User size={22} />
          </div>

          <div className="provider-profile-text">
            <strong>{provider?.name || "Service Provider"}</strong>
            <span>{provider?.category || "Provider"}</span>
          </div>
        </div>

        <p className="dashboard-nav-title">MENU</p>

        <nav className="dashboard-nav">
          <Link
            href="/provider/dashboard"
            className="active"
            onClick={closeMobile}
          >
            <LayoutDashboard size={18} />
            Dashboard
          </Link>

          <a href="#booking-requests" onClick={closeMobile}>
            <BriefcaseBusiness size={18} />
            My Bookings
          </a>

          <a href="#completed-bookings" onClick={closeMobile}>
            <CheckCircle2 size={18} />
            Completed Jobs
          </a>

          <a href="#cancelled-bookings" onClick={closeMobile}>
            <Ban size={18} />
            Cancelled Bookings
          </a>
        </nav>

        <div className="dashboard-sidebar-bottom">
          <button onClick={logout}>
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      <main className="provider-dashboard-main">
        <header className="dashboard-topbar">
          <button
            className="dashboard-mobile-toggle"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>

          <span>Provider Dashboard</span>

          <div className="provider-topbar-actions">
            <div className="provider-notification-wrapper">
              <button
                className="provider-notification-button"
                onClick={() => {
                  setNotificationsOpen((open) => !open);
                  if (!notificationsOpen) {
                    setNotificationLoading(true);
                    loadNotifications();
                  }
                }}
                aria-label="Open notifications"
                aria-expanded={notificationsOpen}
              >
                {unreadCount > 0 ? (
                  <BellRing size={20} />
                ) : (
                  <Bell size={20} />
                )}

                {unreadCount > 0 && (
                  <span className="provider-notification-count">
                    {unreadCount > 99 ? "99+" : unreadCount}
                  </span>
                )}
              </button>

              {notificationsOpen && (
                <div className="provider-notification-panel">
                  <div className="provider-notification-heading">
                    <div>
                      <h3>Notifications</h3>
                      <span>{unreadCount} unread</span>
                    </div>

                    <button
                      onClick={() => setNotificationsOpen(false)}
                      aria-label="Close notifications"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  {unreadCount > 0 && (
                    <button
                      className="provider-mark-all-read"
                      onClick={markAllNotificationsRead}
                      disabled={markingNotifications}
                    >
                      <CheckCheck size={15} />
                      {markingNotifications
                        ? "Updating..."
                        : "Mark all as read"}
                    </button>
                  )}

                  {notificationError && (
                    <p className="provider-notification-error">
                      {notificationError}
                    </p>
                  )}

                  {notificationLoading ? (
                    <div className="provider-notification-empty">
                      Loading notifications...
                    </div>
                  ) : notifications.length === 0 ? (
                    <div className="provider-notification-empty">
                      <Bell size={25} />
                      <p>No notifications yet.</p>
                    </div>
                  ) : (
                    <div className="provider-notification-list">
                      {notifications.map((notification) => (
                        <button
                          key={notification.id}
                          className={`provider-notification-item ${
                            notification.isRead ? "is-read" : "is-unread"
                          }`}
                          onClick={() =>
                            handleNotificationClick(notification)
                          }
                        >
                          <span className="provider-notification-dot" />

                          <span className="provider-notification-text">
                            <strong>{notification.title}</strong>
                            <span>{notification.message}</span>
                            <small>
                              {formatNotificationDate(
                                notification.createdAt
                              )}
                            </small>
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <button
              className="provider-refresh-button"
              onClick={() => {
                loadBookings();
                loadNotifications();
              }}
              disabled={loading}
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>
        </header>

        <div className="dashboard-content">
          <section className="dashboard-welcome">
            <div>
              <h1>Welcome, {provider?.name || "Service Provider"}!</h1>
              <p>Manage your service requests and work status.</p>

              {provider && (
                <p className="provider-location-info">
                  {provider.category} · {provider.area}, {provider.city}
                </p>
              )}
            </div>
          </section>

          {error && (
            <div className="provider-alert provider-alert-error">
              {error}
            </div>
          )}

          {success && (
            <div className="provider-alert provider-alert-success">
              {success}
            </div>
          )}

          <section className="dashboard-stats">
            <div className="dashboard-stat-card">
              <div className="dashboard-stat-icon">
                <BriefcaseBusiness size={21} />
              </div>
              <div>
                <span>Active Bookings</span>
                <strong>{activeBookings.length}</strong>
              </div>
            </div>

            <div className="dashboard-stat-card">
              <div className="dashboard-stat-icon">
                <Clock size={21} />
              </div>
              <div>
                <span>Pending</span>
                <strong>{pendingCount}</strong>
              </div>
            </div>

            <div className="dashboard-stat-card">
              <div className="dashboard-stat-icon">
                <Play size={21} />
              </div>
              <div>
                <span>In Progress</span>
                <strong>{progressCount}</strong>
              </div>
            </div>

            <div className="dashboard-stat-card">
              <div className="dashboard-stat-icon">
                <CheckCircle2 size={21} />
              </div>
              <div>
                <span>Completed</span>
                <strong>{completedCount}</strong>
              </div>
            </div>

            <div className="dashboard-stat-card">
              <div className="dashboard-stat-icon">
                <Ban size={21} />
              </div>
              <div>
                <span>Cancelled</span>
                <strong>{cancelledCount}</strong>
              </div>
            </div>
          </section>

          <section className="dashboard-section" id="booking-requests">
            <div className="dashboard-section-heading">
              <div>
                <h2>Booking Requests</h2>
                <p>Manage your customer bookings here.</p>
              </div>
            </div>

            {loading ? (
              <div className="provider-empty-state">
                Loading bookings...
              </div>
            ) : bookings.length === 0 ? (
              <div className="provider-empty-state">
                <BriefcaseBusiness size={35} />
                <h3>No bookings yet</h3>
                <p>New matching service requests will appear here.</p>
              </div>
            ) : (
              <div className="provider-booking-list">
                {bookings.map((booking) => (
                  <article
                    className={`provider-booking-card ${
                      booking.status === "cancelled"
                        ? "provider-booking-cancelled"
                        : ""
                    }`}
                    key={booking.id}
                  >
                    <div className="provider-booking-header">
                      <div>
                        <span className="provider-booking-label">
                          {booking.service.replaceAll("-", " ")}
                        </span>
                        <h3>{booking.customerName}</h3>
                      </div>

                      <span
                        className={`provider-booking-status status-${booking.status}`}
                      >
                        {statusLabel(booking.status)}
                      </span>
                    </div>

                    <div className="provider-booking-details">
                      <p>
                        <CalendarDays size={16} />
                        {booking.date}
                      </p>

                      <p>
                        <Clock size={16} />
                        {booking.time}
                      </p>

                      <p>
                        <MapPin size={16} />
                        {booking.address}
                      </p>

                      {booking.customerPhone && (
                        <p>
                          <Phone size={16} />
                          {booking.customerPhone}
                        </p>
                      )}

                      {booking.notes && (
                        <p>
                          <BriefcaseBusiness size={16} />
                          {booking.notes}
                        </p>
                      )}

                      {booking.status === "cancelled" &&
                        booking.cancelledAt && (
                          <p className="provider-cancelled-date">
                            <Ban size={16} />
                            Cancelled on:{" "}
                            {new Date(booking.cancelledAt).toLocaleString(
                              "en-IN",
                              {
                                dateStyle: "medium",
                                timeStyle: "short",
                              }
                            )}
                          </p>
                        )}
                    </div>

                    <div className="provider-booking-actions">
                      {booking.status === "pending" && (
                        <>
                          <button
                            className="provider-accept-button"
                            disabled={updatingId === booking.id}
                            onClick={() =>
                              updateBooking(booking.id, "accept")
                            }
                          >
                            <CheckCircle2 size={16} />
                            {updatingId === booking.id
                              ? "Updating..."
                              : "Accept Booking"}
                          </button>

                          <button
                            className="provider-reject-button"
                            disabled={updatingId === booking.id}
                            onClick={() =>
                              updateBooking(booking.id, "reject")
                            }
                          >
                            <XCircle size={16} />
                            Reject
                          </button>
                        </>
                      )}

                      {booking.status === "accepted" && (
                        <button
                          className="provider-accept-button"
                          disabled={updatingId === booking.id}
                          onClick={() =>
                            updateBooking(booking.id, "start")
                          }
                        >
                          <Play size={16} />
                          {updatingId === booking.id
                            ? "Updating..."
                            : "Start Service"}
                        </button>
                      )}

                      {booking.status === "in_progress" && (
                        <button
                          className="provider-accept-button"
                          disabled={updatingId === booking.id}
                          onClick={() =>
                            updateBooking(booking.id, "complete")
                          }
                        >
                          <CheckCheck size={16} />
                          {updatingId === booking.id
                            ? "Updating..."
                            : "Complete Service"}
                        </button>
                      )}

                      {booking.status === "completed" && (
                        <span className="provider-completed-label">
                          <CheckCircle2 size={17} />
                          Work Completed
                        </span>
                      )}

                      {booking.status === "cancelled" && (
                        <span className="provider-cancelled-label">
                          <Ban size={17} />
                          Cancelled by Customer
                        </span>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className="dashboard-section" id="completed-bookings">
            <div className="dashboard-section-heading">
              <div>
                <h2>Completed Jobs</h2>
                <p>{completedCount} jobs completed.</p>
              </div>
            </div>

            {completedCount === 0 ? (
              <div className="provider-empty-state">
                No completed jobs yet.
              </div>
            ) : (
              <div className="provider-booking-list">
                {bookings
                  .filter((booking) => booking.status === "completed")
                  .map((booking) => (
                    <article
                      className="provider-booking-card"
                      key={booking.id}
                    >
                      <h3>{booking.customerName}</h3>
                      <p>{booking.service.replaceAll("-", " ")}</p>
                      <p>
                        {booking.date} · {booking.time}
                      </p>

                      <span className="provider-completed-label">
                        <CheckCircle2 size={17} />
                        Completed
                      </span>
                    </article>
                  ))}
              </div>
            )}
          </section>

          <section className="dashboard-section" id="cancelled-bookings">
            <div className="dashboard-section-heading">
              <div>
                <h2>Cancelled Bookings</h2>
                <p>{cancelledCount} bookings cancelled.</p>
              </div>
            </div>

            {cancelledCount === 0 ? (
              <div className="provider-empty-state">
                No cancelled bookings.
              </div>
            ) : (
              <div className="provider-booking-list">
                {bookings
                  .filter((booking) => booking.status === "cancelled")
                  .map((booking) => (
                    <article
                      className="provider-booking-card provider-booking-cancelled"
                      key={booking.id}
                    >
                      <h3>{booking.customerName}</h3>
                      <p>{booking.service.replaceAll("-", " ")}</p>
                      <p>
                        {booking.date} · {booking.time}
                      </p>
                      <p>
                        <MapPin size={16} />
                        {booking.address}
                      </p>

                      {booking.cancelledAt && (
                        <p className="provider-cancelled-date">
                          Cancelled on:{" "}
                          {new Date(booking.cancelledAt).toLocaleString(
                            "en-IN"
                          )}
                        </p>
                      )}

                      <span className="provider-cancelled-label">
                        <Ban size={17} />
                        Cancelled
                      </span>
                    </article>
                  ))}
              </div>
            )}
          </section>

          <div className="dashboard-footer">
            DoorHelp Provider Dashboard
          </div>
        </div>
      </main>
    </div>
  );
}

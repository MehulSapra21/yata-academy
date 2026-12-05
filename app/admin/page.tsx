"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import {
  Lock,
  LogOut,
  RefreshCw,
  ArrowUpDown,
  Phone,
  MessageCircle,
  Loader2,
  AlertCircle,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";

interface TrialBookingRow {
  id: string;
  created_at: string;
  player_name: string;
  age_group: string;
  experience_level: string;
  preferred_batch: string;
  preferred_slot: string;
  phone: string;
  email: string | null;
  notes: string | null;
  status: "pending" | "contacted" | "confirmed" | "cancelled";
}

function formatDateIST(iso: string) {
  return new Date(iso).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function cleanPhoneForWA(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10 ? `91${digits}` : digits;
}

export default function AdminPage() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  // Login form state
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  // Bookings state
  const [bookings, setBookings] = useState<TrialBookingRow[]>([]);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [loadingData, setLoadingData] = useState(false);
  const [newestFirst, setNewestFirst] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchBookings = useCallback(async () => {
    setLoadingData(true);
    setFetchError(null);
    try {
      const res = await fetch("/api/admin/bookings", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setFetchError(data.error ?? "Failed to load bookings.");
        return;
      }
      setAuthenticated(true);
      setBookings(data.bookings ?? []);
    } catch {
      setFetchError("Network error while loading bookings.");
    } finally {
      setLoadingData(false);
      setCheckingAuth(false);
    }
  }, []);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoggingIn(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error ?? "Invalid credentials.");
        setLoggingIn(false);
        return;
      }

      setUsername("");
      setPassword("");
      setLoggingIn(false);
      await fetchBookings();
    } catch {
      setLoginError("Could not reach login server.");
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setBookings([]);
  };

  const handleStatusChange = async (
    id: string,
    status: TrialBookingRow["status"]
  ) => {
    setUpdatingId(id);
    try {
      const res = await fetch("/api/admin/bookings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      if (res.ok) {
        setBookings((prev) =>
          prev.map((row) => (row.id === id ? { ...row, status } : row))
        );
      }
    } finally {
      setUpdatingId(null);
    }
  };

  // Preserve sequential numbering (#1 = first request ever)
  const sequencedRows = bookings.map((row, index) => ({
    ...row,
    seqNo: index + 1,
  }));

  const displayedRows = newestFirst
    ? [...sequencedRows].reverse()
    : sequencedRows;

  const pendingCount = bookings.filter((b) => b.status === "pending").length;
  const confirmedCount = bookings.filter(
    (b) => b.status === "confirmed"
  ).length;

  if (checkingAuth) {
    return (
      <main className="flex min-h-[75vh] items-center justify-center bg-charcoal px-4">
        <div className="flex items-center gap-3 text-sm text-chalk-muted">
          <Loader2 className="h-5 w-5 animate-spin text-clay-hover" />
          Checking admin session...
        </div>
      </main>
    );
  }

  // LOGIN SCREEN (No Sign Up option)
  if (!authenticated) {
    return (
      <main className="flex min-h-[80vh] items-center justify-center bg-charcoal px-4 py-16">
        <div className="w-full max-w-md rounded-3xl border border-charcoal-border bg-charcoal-light p-8 shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-clay/50 bg-clay-soft text-clay-hover">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-clay-hover">
                YATA Staff Portal
              </p>
              <h1 className="font-display text-3xl font-extrabold uppercase tracking-wide text-chalk">
                Admin Login
              </h1>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-chalk-muted">
            Restricted access for academy administrators to view and manage
            trial evaluation requests.
          </p>

          {loginError && (
            <div className="mt-5 flex items-center gap-2 rounded-2xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-300">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-chalk-muted">
                Username
              </label>
              <input
                type="text"
                required
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter admin username"
                className="mt-2 w-full rounded-2xl border border-charcoal-border bg-charcoal px-4 py-3 text-sm text-chalk placeholder:text-chalk-muted/50 focus:border-clay focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-chalk-muted">
                Password
              </label>
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-2 w-full rounded-2xl border border-charcoal-border bg-charcoal px-4 py-3 text-sm text-chalk placeholder:text-chalk-muted/50 focus:border-clay focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loggingIn}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-clay py-3.5 text-xs font-bold uppercase tracking-widest text-chalk transition hover:bg-clay-hover disabled:opacity-60 cursor-pointer"
            >
              {loggingIn ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Signing In...
                </>
              ) : (
                "Sign In To Admin Panel"
              )}
            </button>
          </form>

          <div className="mt-6 border-t border-charcoal-border pt-4 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-chalk-muted transition hover:text-chalk"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to YATA Website
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // ADMIN DASHBOARD
  return (
    <main className="min-h-[85vh] bg-charcoal py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-charcoal-border pb-6 sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-optic">
              <ShieldCheck className="h-4 w-4" />
              Authenticated Admin
            </div>
            <h1 className="mt-1 font-display text-4xl font-extrabold uppercase tracking-tight text-chalk sm:text-5xl">
              Trial Booking Requests
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setNewestFirst((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-charcoal-border bg-charcoal-light px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-chalk transition hover:border-clay cursor-pointer"
            >
              <ArrowUpDown className="h-3.5 w-3.5 text-clay-hover" />
              {newestFirst ? "Newest First" : "Sequence (1 → N)"}
            </button>

            <button
              onClick={fetchBookings}
              disabled={loadingData}
              className="inline-flex items-center gap-2 rounded-full border border-charcoal-border bg-charcoal-light px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-chalk transition hover:border-clay disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 text-optic ${
                  loadingData ? "animate-spin" : ""
                }`}
              />
              Refresh
            </button>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-full bg-clay-soft px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-clay-hover transition hover:bg-clay hover:text-chalk cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-6 grid grid-cols-3 gap-4">
          <div className="rounded-2xl border border-charcoal-border bg-charcoal-light p-4">
            <p className="text-[11px] font-bold uppercase tracking-widest text-chalk-muted">
              Total Requests
            </p>
            <p className="mt-1 font-display text-3xl font-extrabold text-chalk">
              {bookings.length}
            </p>
          </div>
          <div className="rounded-2xl border border-charcoal-border bg-charcoal-light p-4">
            <p className="text-[11px] font-bold uppercase tracking-widest text-clay-hover">
              Pending
            </p>
            <p className="mt-1 font-display text-3xl font-extrabold text-chalk">
              {pendingCount}
            </p>
          </div>
          <div className="rounded-2xl border border-charcoal-border bg-charcoal-light p-4">
            <p className="text-[11px] font-bold uppercase tracking-widest text-emerald-400">
              Confirmed
            </p>
            <p className="mt-1 font-display text-3xl font-extrabold text-chalk">
              {confirmedCount}
            </p>
          </div>
        </div>

        {/* Fetch Error */}
        {fetchError && (
          <div className="mt-6 flex items-center gap-2.5 rounded-2xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{fetchError}</span>
          </div>
        )}

        {/* Sequential Bookings Table */}
        <div className="mt-6 overflow-hidden rounded-3xl border border-charcoal-border bg-charcoal-light shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-charcoal-border bg-charcoal text-[11px] font-bold uppercase tracking-widest text-chalk-muted">
                <tr>
                  <th className="px-4 py-4">#</th>
                  <th className="px-4 py-4">Submitted</th>
                  <th className="px-4 py-4">Player Details</th>
                  <th className="px-4 py-4">Batch &amp; Slot</th>
                  <th className="px-4 py-4">Contact</th>
                  <th className="px-4 py-4">Notes</th>
                  <th className="px-4 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal-border/70">
                {displayedRows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-4 py-12 text-center text-sm text-chalk-muted"
                    >
                      No trial booking requests yet.
                    </td>
                  </tr>
                ) : (
                  displayedRows.map((row) => (
                    <tr
                      key={row.id}
                      className="transition hover:bg-charcoal/50"
                    >
                      {/* Sequence Number */}
                      <td className="whitespace-nowrap px-4 py-4 font-display text-lg font-bold text-clay-hover">
                        #{row.seqNo}
                      </td>

                      {/* Timestamp */}
                      <td className="whitespace-nowrap px-4 py-4 text-xs text-chalk-muted">
                        {formatDateIST(row.created_at)}
                      </td>

                      {/* Player Info */}
                      <td className="px-4 py-4">
                        <p className="font-semibold text-chalk">
                          {row.player_name}
                        </p>
                        <p className="mt-0.5 text-xs text-chalk-muted">
                          {row.age_group}
                        </p>
                        <p className="text-xs text-chalk-muted/80">
                          {row.experience_level}
                        </p>
                      </td>

                      {/* Batch & Slot */}
                      <td className="px-4 py-4">
                        <span className="inline-block rounded-full bg-clay-soft px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-clay-hover">
                          {row.preferred_batch}
                        </span>
                        <p className="mt-1 text-xs font-medium text-chalk">
                          {row.preferred_slot}
                        </p>
                      </td>

                      {/* Phone & Email */}
                      <td className="whitespace-nowrap px-4 py-4">
                        <p className="text-xs font-semibold text-chalk">
                          {row.phone}
                        </p>
                        {row.email && (
                          <p className="mt-0.5 text-xs text-chalk-muted">
                            {row.email}
                          </p>
                        )}
                        <div className="mt-2 flex items-center gap-2">
                          <a
                            href={`https://wa.me/${cleanPhoneForWA(row.phone)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-600/20 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-400 hover:bg-emerald-600/30"
                          >
                            <MessageCircle className="h-3 w-3" />
                            WA
                          </a>
                          <a
                            href={`tel:${row.phone}`}
                            className="inline-flex items-center gap-1 rounded-lg border border-charcoal-border bg-charcoal px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-chalk-muted hover:text-chalk"
                          >
                            <Phone className="h-3 w-3" />
                            Call
                          </a>
                        </div>
                      </td>

                      {/* Notes */}
                      <td className="max-w-[200px] px-4 py-4 text-xs text-chalk-muted">
                        {row.notes || "—"}
                      </td>

                      {/* Status Selector */}
                      <td className="whitespace-nowrap px-4 py-4">
                        <select
                          value={row.status}
                          disabled={updatingId === row.id}
                          onChange={(e) =>
                            handleStatusChange(
                              row.id,
                              e.target.value as TrialBookingRow["status"]
                            )
                          }
                          className={`rounded-xl border px-3 py-1.5 text-xs font-bold uppercase tracking-wider focus:outline-none cursor-pointer ${
                            row.status === "confirmed"
                              ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                              : row.status === "contacted"
                              ? "border-optic/40 bg-optic/15 text-optic"
                              : row.status === "cancelled"
                              ? "border-red-500/40 bg-red-500/15 text-red-300"
                              : "border-clay/50 bg-clay-soft text-clay-hover"
                          }`}
                        >
                          <option value="pending" className="bg-charcoal text-chalk">
                            Pending
                          </option>
                          <option value="contacted" className="bg-charcoal text-chalk">
                            Contacted
                          </option>
                          <option value="confirmed" className="bg-charcoal text-chalk">
                            Confirmed
                          </option>
                          <option value="cancelled" className="bg-charcoal text-chalk">
                            Cancelled
                          </option>
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
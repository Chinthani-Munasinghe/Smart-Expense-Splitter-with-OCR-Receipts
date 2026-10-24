
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Bell,
  Check,
  CheckCheck,
  CreditCard,
  Receipt,
  Users,
  Wallet,
  Settings,
  Search,
  Clock,
  ArrowRight,
  CircleCheck,
  X,
  Info,
} from "lucide-react";

const initialNotifications = [
  {
    id: 1,
    type: "Payments",
    title: "Payment received",
    message:
      "Chinthani recorded your settlement of LKR 2,500.",
    time: "Just now",
    icon: CreditCard,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    unread: true,
    link: "/balances",
  },
  {
    id: 2,
    type: "Expenses",
    title: "New expense added",
    message:
      "Chinthani added Dinner at Ceylon Bites for the group.",
    time: "15 minutes ago",
    icon: Receipt,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    unread: true,
    link: "/expenses",
  },
  {
    id: 3,
    type: "Payments",
    title: "Payment reminder",
    message:
      "You have an outstanding balance to settle with Chinthani.",
    time: "1 hour ago",
    icon: Wallet,
    color: "text-rose-600",
    bg: "bg-rose-50",
    unread: true,
    link: "/balances",
  },
  {
    id: 4,
    type: "Groups",
    title: "Group activity",
    message:
      'You are a member of the group "Weekend in Ella".',
    time: "Yesterday",
    icon: Users,
    color: "text-violet-600",
    bg: "bg-violet-50",
    unread: false,
    link: "/groups",
  },
  {
    id: 5,
    type: "Expenses",
    title: "Receipt scanned successfully",
    message:
      "Your receipt was scanned and the expense was verified.",
    time: "Yesterday",
    icon: Receipt,
    color: "text-sky-600",
    bg: "bg-sky-50",
    unread: false,
    link: "/history",
  },
  {
    id: 6,
    type: "Groups",
    title: "Welcome to SmartSplit",
    message:
      "Start sharing expenses and tracking balances with your group.",
    time: "17 Oct 2026",
    icon: Info,
    color: "text-amber-600",
    bg: "bg-amber-50",
    unread: false,
    link: "/groups",
  },
];

const filters = ["All", "Unread", "Payments", "Expenses", "Groups"];

export default function NotificationsPage() {
  const navigate = useNavigate();

  const [notifications, setNotifications] =
    useState(initialNotifications);

  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [showSettings, setShowSettings] = useState(false);

  const [preferences, setPreferences] = useState({
    payments: true,
    expenses: true,
    groups: true,
    reminders: true,
  });

  const unreadCount = notifications.filter(
    (item) => item.unread
  ).length;

  const filteredNotifications = notifications.filter((item) => {
    const matchesFilter =
      activeFilter === "All" ||
      (activeFilter === "Unread" && item.unread) ||
      item.type === activeFilter;

    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.message.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  function markAsRead(id) {
    setNotifications((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, unread: false } : item
      )
    );
  }

  function markAllAsRead() {
    setNotifications((previous) =>
      previous.map((item) => ({ ...item, unread: false }))
    );
  }

  function removeNotification(id) {
    setNotifications((previous) =>
      previous.filter((item) => item.id !== id)
    );
  }

  function openNotification(item) {
    markAsRead(item.id);
    navigate(item.link);
  }

  function togglePreference(key) {
    setPreferences((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
  }

  return (
    <div className="space-y-4 sm:space-y-5">
      <div className="mx-auto max-w-7xl space-y-4">

        {/* Page heading */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-1 flex items-center gap-1.5 text-xs text-slate-500">
              <Link to="/dashboard" className="hover:text-indigo-600 transition-colors cursor-pointer">
                Personal workspace
              </Link>
              <span className="text-slate-300">/</span>
              <Link to="/notifications" className="font-semibold text-slate-700 hover:text-indigo-600 transition-colors cursor-pointer">
                Notifications
              </Link>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-100">
                <Bell className="h-4.5 w-4.5 text-indigo-600" />
              </div>

              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Notifications
                </h1>
                <p className="mt-0.5 text-xs text-slate-500">
                  Stay updated on expenses, payments and group activity.
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white shadow-2xs transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50 self-start sm:self-auto cursor-pointer"
          >
            <CheckCheck className="h-3.5 w-3.5" />
            Mark all as read
          </button>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-3.5 sm:p-4 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">
                Total notifications
              </span>
              <Bell className="h-4 w-4 text-indigo-600" />
            </div>
            <p className="mt-1.5 text-xl sm:text-2xl font-bold text-slate-900">
              {notifications.length}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              All your recent activity
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-3.5 sm:p-4 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">
                Unread notifications
              </span>
              <div className="rounded-lg bg-indigo-50 p-1.5">
                <CircleCheck className="h-4 w-4 text-indigo-600" />
              </div>
            </div>
            <p className="mt-1.5 text-xl sm:text-2xl font-bold text-indigo-600">
              {unreadCount}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              Notifications to review
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-3.5 sm:p-4 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">
                Categories
              </span>
              <Users className="h-4 w-4 text-violet-600" />
            </div>
            <p className="mt-1.5 text-xl sm:text-2xl font-bold text-slate-900">
              3
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              Payments, expenses and groups
            </p>
          </div>
        </div>

        {/* Notification list */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">

          <div className="border-b border-slate-100 p-3 sm:p-4">
            <div className="mb-3 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-sm sm:text-base font-bold text-slate-900">
                  Recent activity
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  View and manage your notifications.
                </p>
              </div>

              <div className="relative w-full lg:max-w-xs">
                <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search notifications..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-3 text-xs outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                />
              </div>
            </div>

            {/* Filter tabs */}
            <div className="flex flex-wrap gap-1.5">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    activeFilter === filter
                      ? "bg-indigo-600 text-white shadow-2xs"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {filter}
                  {filter === "Unread" && unreadCount > 0 && (
                    <span className="ml-1.5 rounded-full bg-white/20 px-1.5 py-0.2 text-[10px]">
                      {unreadCount}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Notification items */}
          <div>
            {filteredNotifications.length > 0 ? (
              filteredNotifications.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.id}
                    className={`group flex gap-3 border-b border-slate-100 p-3 transition last:border-b-0 sm:gap-3.5 sm:p-3.5 ${
                      item.unread
                        ? "bg-indigo-50/40"
                        : "bg-white hover:bg-slate-50"
                    }`}
                  >
                    <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${item.bg}`}>
                      <Icon className={`h-4.5 w-4.5 ${item.color}`} />
                    </div>

                    <button
                      onClick={() => openNotification(item)}
                      className="min-w-0 flex-1 text-left"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-bold text-slate-900">
                          {item.title}
                        </h3>
                        {item.unread && (
                          <span className="rounded-full bg-indigo-100
                            px-2 py-0.5 text-xs font-semibold
                            text-indigo-700">
                            New
                          </span>
                        )}
                      </div>

                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        {item.message}
                      </p>

                      <div className="mt-2 flex items-center gap-1.5
                        text-xs text-slate-400">
                        <Clock className="h-3.5 w-3.5" />
                        {item.time}
                        <span className="mx-1">·</span>
                        {item.type}
                      </div>
                    </button>

                    <div className="flex shrink-0 items-start gap-1">
                      {item.unread && (
                        <button
                          title="Mark as read"
                          onClick={() => markAsRead(item.id)}
                          className="rounded-lg p-2 text-indigo-600
                            hover:bg-indigo-100"
                        >
                          <Check className="h-4 w-4" />
                        </button>
                      )}

                      <button
                        title="Remove notification"
                        onClick={() => removeNotification(item.id)}
                        className="rounded-lg p-2 text-slate-400
                          hover:bg-rose-50 hover:text-rose-600"
                      >
                        <X className="h-4 w-4" />
                      </button>

                      <button
                        title="Open related page"
                        onClick={() => openNotification(item)}
                        className="hidden rounded-lg p-2 text-slate-400
                          hover:bg-slate-100 hover:text-indigo-600 sm:block"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="px-6 py-16 text-center">
                <div className="mx-auto flex h-14 w-14 items-center
                  justify-center rounded-2xl bg-slate-100">
                  <Bell className="h-7 w-7 text-slate-400" />
                </div>
                <h3 className="mt-4 font-semibold text-slate-900">
                  No notifications found
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  Try another filter or search term.
                </p>
                <button
                  onClick={() => {
                    setSearch("");
                    setActiveFilter("All");
                  }}
                  className="mt-4 text-sm font-semibold text-indigo-600
                    hover:text-indigo-800"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex flex-col gap-3 border-t border-slate-100
            bg-slate-50 px-5 py-4 sm:flex-row sm:items-center
            sm:justify-between">
            <p className="text-xs text-slate-500">
              Showing {filteredNotifications.length} of{" "}
              {notifications.length} notifications
            </p>

            <button
              onClick={() => setShowSettings(!showSettings)}
              className="inline-flex items-center gap-2 text-sm
                font-semibold text-indigo-600 hover:text-indigo-800"
            >
              <Settings className="h-4 w-4" />
              Notification preferences
            </button>
          </div>
        </div>

        {/* Notification preferences */}
        {showSettings && (
          <div className="mt-6 rounded-2xl border border-slate-200
            bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-bold text-slate-900">
              Notification preferences
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Choose which types of notifications you want to see.
            </p>

            <div className="mt-5 space-y-4">
              {[
                ["payments", "Payments and settlements"],
                ["expenses", "Expense updates"],
                ["groups", "Group activity"],
                ["reminders", "Payment reminders"],
              ].map(([key, label]) => (
                <div key={key} className="flex items-center
                  justify-between gap-4 border-b border-slate-100
                  pb-4 last:border-0 last:pb-0">
                  <span className="text-sm font-medium text-slate-700">
                    {label}
                  </span>

                  <button
                    role="switch"
                    aria-checked={preferences[key]}
                    onClick={() => togglePreference(key)}
                    className={`relative h-6 w-11 shrink-0 rounded-full
                      transition ${
                      preferences[key] ? "bg-indigo-600" : "bg-slate-300"
                    }`}
                  >
                    <span className={`absolute top-1 h-4 w-4
                      rounded-full bg-white transition ${
                      preferences[key] ? "left-6" : "left-1"
                    }`} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

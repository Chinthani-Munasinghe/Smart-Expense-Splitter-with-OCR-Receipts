
import React, { useMemo, useState } from 'react';
import {
  Bell, Receipt, Wallet, Users, Settings, Check, Trash2,
  Search, Sparkles, Clock3, CreditCard, CircleCheck, X,
  ChevronRight, ShieldCheck, SlidersHorizontal, ArrowRight,
  Activity, Mail, Smartphone, PartyPopper
} from 'lucide-react';

const initialNotifications = [
  {
    id: 1,
    title: 'New Expense Added',
    message: 'Ajan added a new expense "Dinner" in Weekend in Ella.',
    time: '5 min ago',
    category: 'Expenses',
    icon: Receipt,
    color: 'emerald',
    unread: true
  },
  {
    id: 2,
    title: 'Payment Received',
    message: 'You received a payment of LKR 2,500 from Nivi.',
    time: '20 min ago',
    category: 'Payments',
    icon: CreditCard,
    color: 'blue',
    unread: true
  },
  {
    id: 3,
    title: 'Group Update',
    message: 'You were added to the "Office Friends" group.',
    time: '1 hour ago',
    category: 'Groups',
    icon: Users,
    color: 'purple',
    unread: true
  },
  {
    id: 4,
    title: 'Settlement Reminder',
    message: 'You have an outstanding balance of LKR 1,200.',
    time: '3 hours ago',
    category: 'Payments',
    icon: Wallet,
    color: 'amber',
    unread: true
  },
  {
    id: 5,
    title: 'Receipt Processed',
    message: 'Your receipt was processed successfully.',
    time: '5 hours ago',
    category: 'Expenses',
    icon: CircleCheck,
    color: 'emerald',
    unread: false
  },
  {
    id: 6,
    title: 'System Update',
    message: 'SmartSplit has been updated to a new version.',
    time: 'Yesterday',
    category: 'System',
    icon: Settings,
    color: 'blue',
    unread: false
  }
];

const categories = [
  { name: 'All', icon: Activity },
  { name: 'Expenses', icon: Receipt },
  { name: 'Payments', icon: Wallet },
  { name: 'Groups', icon: Users },
  { name: 'System', icon: Settings }
];

const iconColors = {
  emerald: 'bg-emerald-100 text-emerald-600 ring-emerald-200',
  blue: 'bg-blue-100 text-blue-600 ring-blue-200',
  purple: 'bg-purple-100 text-purple-600 ring-purple-200',
  amber: 'bg-amber-100 text-amber-600 ring-amber-200'
};

function ToggleRow({ icon: Icon, title, description, checked, onChange }) {
  return (
    <div className="flex items-center gap-3 border-b border-violet-100/80 py-3 last:border-0">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
        <Icon size={19} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold text-slate-800">{title}</p>
        <p className="mt-0.5 text-xs leading-5 text-slate-500">
          {description}
        </p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={title}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
          checked ? 'bg-violet-600' : 'bg-slate-300'
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all ${
            checked ? 'left-6' : 'left-1'
          }`}
        />
      </button>
    </div>
  );
}

function SidePanel({ title, icon: Icon, children }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-violet-200 bg-white shadow-sm transition hover:shadow-md">
      <div className="flex items-center gap-3 bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-500 px-4 py-4 text-white">
        <div className="rounded-xl bg-white/15 p-2">
          <Icon size={20} />
        </div>
        <h2 className="font-bold">{title}</h2>
      </div>
      <div className="p-4">{children}</div>
    </section>
  );
}

export default function NotificationsPage() {
  const [items, setItems] = useState(initialNotifications);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [unreadOnly, setUnreadOnly] = useState(false);

  const [preferences, setPreferences] = useState({
    expenses: true,
    payments: true,
    groups: true,
    system: false
  });

  const unreadCount = items.filter(item => item.unread).length;

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();

    return items.filter(item => {
      const matchesCategory =
        category === 'All' || item.category === category;

      const matchesUnread = !unreadOnly || item.unread;

      const matchesSearch =
        !query ||
        `${item.title} ${item.message} ${item.category}`
          .toLowerCase()
          .includes(query);

      return matchesCategory && matchesUnread && matchesSearch;
    });
  }, [items, category, search, unreadOnly]);

  const markRead = id => {
    setItems(current =>
      current.map(item =>
        item.id === id ? { ...item, unread: false } : item
      )
    );
  };

  const markAllRead = () => {
    setItems(current =>
      current.map(item => ({ ...item, unread: false }))
    );
  };

  const dismissNotification = id => {
    setItems(current => current.filter(item => item.id !== id));
  };

  const clearAll = () => {
    if (items.length && window.confirm('Clear all notifications?')) {
      setItems([]);
    }
  };

  const updatePreference = (key, value) => {
    setPreferences(current => ({ ...current, [key]: value }));
  };

  const summary = [
    {
      title: 'Total notifications',
      value: items.length,
      detail: 'All recent activity',
      icon: Bell,
      iconStyle: 'bg-violet-100 text-violet-600',
      accent: 'from-violet-500 to-purple-600'
    },
    {
      title: 'Unread notifications',
      value: unreadCount,
      detail: 'Needs your attention',
      icon: Sparkles,
      iconStyle: 'bg-fuchsia-100 text-fuchsia-600',
      accent: 'from-fuchsia-500 to-pink-500'
    },
    {
      title: 'Categories',
      value: new Set(items.map(item => item.category)).size,
      detail: 'Activity types',
      icon: SlidersHorizontal,
      iconStyle: 'bg-blue-100 text-blue-600',
      accent: 'from-blue-500 to-indigo-500'
    }
  ];

  return (
    <main className="min-h-screen bg-[#F6F3FF] p-4 sm:p-5 lg:p-7">
      <div className="mx-auto max-w-[1500px] space-y-5">

        {/* Breadcrumb */}
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm text-slate-500">
            Personal workspace
            <span className="mx-2 text-violet-400">/</span>
            <span className="font-semibold text-violet-800">
              Notifications
            </span>
          </p>

          <div className="relative flex h-10 w-10 items-center justify-center rounded-full border border-violet-100 bg-white text-violet-600 shadow-sm">
            <Bell size={19} />
            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white ring-2 ring-[#F6F3FF]">
                {unreadCount}
              </span>
            )}
          </div>
        </div>

        {/* Hero banner */}
        <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-r from-[#38127D] via-[#7028D9] to-[#B044ED] px-5 py-7 text-white shadow-lg shadow-violet-200/70 sm:px-8 sm:py-8">
          <div className="pointer-events-none absolute -right-10 -top-24 h-64 w-64 rounded-full border-[35px] border-white/10" />
          <div className="pointer-events-none absolute -bottom-24 right-1/4 h-48 w-48 rounded-full bg-fuchsia-300/20 blur-3xl" />
          <div className="pointer-events-none absolute right-1/3 top-4 text-3xl text-white/30">✦</div>
          <div className="pointer-events-none absolute right-1/4 top-12 text-xl text-white/40">✧</div>

          <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/25 bg-white/15 shadow-inner backdrop-blur-sm sm:h-20 sm:w-20">
                <Bell size={36} strokeWidth={1.8} />
              </div>

              <div>
                <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-purple-100">
                  <Sparkles size={14} />
                  Stay in the loop
                </div>
                <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Notifications
                </h1>
                <p className="mt-2 max-w-xl text-sm leading-6 text-purple-100">
                  Stay updated with your group activity, expenses and payments.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 self-start rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md sm:self-center">
              <div className="rounded-xl bg-white/15 p-3">
                <Bell size={25} />
              </div>
              <div>
                <p className="text-2xl font-extrabold">{unreadCount}</p>
                <p className="text-xs text-purple-100">Unread updates</p>
              </div>
            </div>
          </div>
        </section>

        {/* Summary */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {summary.map(({ title, value, detail, icon: Icon, iconStyle, accent }) => (
            <article
              key={title}
              className="relative overflow-hidden rounded-2xl border border-violet-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accent}`} />
              <div className="flex items-center gap-4">
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${iconStyle}`}>
                  <Icon size={24} />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">{title}</p>
                  <p className="mt-0.5 text-2xl font-extrabold text-slate-900">
                    {value}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">{detail}</p>
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* Filters and search */}
        <section className="space-y-4 rounded-2xl border border-violet-100 bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                Recent Activity
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                View and manage your latest updates.
              </p>
            </div>

            <label className="flex w-full items-center gap-3 rounded-xl border border-violet-100 bg-[#FAF8FF] px-3 py-3 transition focus-within:border-violet-400 focus-within:ring-2 focus-within:ring-violet-100 lg:max-w-sm">
              <Search size={18} className="shrink-0 text-violet-500" />
              <input
                value={search}
                onChange={event => setSearch(event.target.value)}
                placeholder="Search notifications..."
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
              {search && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearch('')}
                  className="text-slate-400 hover:text-violet-700"
                >
                  <X size={16} />
                </button>
              )}
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {categories.map(({ name, icon: Icon }) => (
              <button
                key={name}
                type="button"
                onClick={() => setCategory(name)}
                className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                  category === name
                    ? 'border-violet-600 bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-md shadow-violet-200'
                    : 'border-violet-100 bg-violet-50/70 text-slate-600 hover:border-violet-300 hover:bg-violet-100'
                }`}
              >
                <Icon size={16} />
                {name}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setUnreadOnly(value => !value)}
              className={`ml-auto flex items-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${
                unreadOnly
                  ? 'border-fuchsia-300 bg-fuchsia-100 text-fuchsia-700'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Sparkles size={15} />
              Unread only
            </button>
          </div>
        </section>

        {/* Main content */}
        <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(300px,0.9fr)]">

          {/* Activity list */}
          <section className="min-w-0 overflow-hidden rounded-2xl border border-violet-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-violet-100 via-purple-50 to-fuchsia-100 px-5 py-4">
              <div>
                <h2 className="font-extrabold text-slate-900">Your Updates</h2>
                <p className="mt-1 text-xs text-slate-500">
                  {filteredItems.length} notification(s) found
                </p>
              </div>

              <button
                type="button"
                disabled={unreadCount === 0}
                onClick={markAllRead}
                className="flex items-center gap-2 rounded-xl bg-violet-600 px-3 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Check size={15} />
                Mark all as read
              </button>
            </div>

            <div className="divide-y divide-violet-100">
              {filteredItems.map(item => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.id}
                    className={`group relative flex gap-3 p-4 transition sm:gap-4 sm:p-5 ${
                      item.unread
                        ? 'bg-gradient-to-r from-violet-50/90 to-white hover:from-violet-100/80'
                        : 'bg-white hover:bg-slate-50'
                    }`}
                  >
                    {item.unread && (
                      <div className="absolute bottom-4 left-0 top-4 w-1 rounded-r-full bg-gradient-to-b from-violet-500 to-fuchsia-500" />
                    )}

                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ring-1 ${iconColors[item.color]}`}>
                      <Icon size={22} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-extrabold text-slate-900">
                          {item.title}
                        </h3>
                        {item.unread && (
                          <span className="rounded-full bg-violet-100 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-violet-700">
                            New
                          </span>
                        )}
                      </div>

                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        {item.message}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                        <Clock3 size={13} />
                        {item.time}
                        <span>•</span>
                        <span className="rounded-full bg-slate-100 px-2 py-1 font-medium text-slate-500">
                          {item.category}
                        </span>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {item.unread && (
                          <button
                            type="button"
                            onClick={() => markRead(item.id)}
                            className="rounded-lg border border-violet-200 bg-white px-3 py-1.5 text-xs font-bold text-violet-700 transition hover:bg-violet-100"
                          >
                            <Check size={13} className="mr-1 inline" />
                            Mark as read
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => dismissNotification(item.id)}
                          className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                        >
                          Dismiss
                        </button>
                      </div>
                    </div>

                    {item.unread && (
                      <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-violet-600 ring-4 ring-violet-100" />
                    )}
                  </article>
                );
              })}

              {filteredItems.length === 0 && (
                <div className="px-5 py-14 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-100 to-fuchsia-100 text-violet-600">
                    <PartyPopper size={28} />
                  </div>
                  <h3 className="mt-4 font-extrabold text-slate-800">
                    You're all caught up!
                  </h3>
                  <p className="mt-2 text-sm text-slate-500">
                    No notifications match your current filters.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearch('');
                      setCategory('All');
                      setUnreadOnly(false);
                    }}
                    className="mt-4 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-violet-700"
                  >
                    Reset filters
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* Right column */}
          <div className="space-y-5">

            <SidePanel title="Notification Preferences" icon={SlidersHorizontal}>
              <ToggleRow
                icon={Receipt}
                title="Expense Updates"
                description="New and updated expenses"
                checked={preferences.expenses}
                onChange={value => updatePreference('expenses', value)}
              />
              <ToggleRow
                icon={Wallet}
                title="Payment Reminders"
                description="Settlements and payments"
                checked={preferences.payments}
                onChange={value => updatePreference('payments', value)}
              />
              <ToggleRow
                icon={Users}
                title="Group Activity"
                description="Members and group updates"
                checked={preferences.groups}
                onChange={value => updatePreference('groups', value)}
              />
              <ToggleRow
                icon={Settings}
                title="System Updates"
                description="Application announcements"
                checked={preferences.system}
                onChange={value => updatePreference('system', value)}
              />

              <p className="mt-3 rounded-xl bg-violet-50 p-3 text-xs leading-5 text-violet-700">
                Preferences are demo controls and are not saved to a server.
              </p>
            </SidePanel>

            <SidePanel title="Quick Actions" icon={Sparkles}>
              <button
                type="button"
                onClick={markAllRead}
                disabled={unreadCount === 0}
                className="flex w-full items-center gap-3 rounded-xl border border-violet-200 bg-gradient-to-r from-violet-50 to-purple-100 p-3 text-left transition hover:border-violet-300 hover:shadow-sm disabled:opacity-50"
              >
                <div className="rounded-xl bg-white p-2.5 text-violet-600 shadow-sm">
                  <Check size={19} />
                </div>
                <span className="flex-1">
                  <span className="block text-sm font-extrabold text-violet-900">
                    Mark All as Read
                  </span>
                  <span className="mt-1 block text-xs text-slate-500">
                    Clear your unread count
                  </span>
                </span>
                <ChevronRight size={17} className="text-violet-500" />
              </button>

              <button
                type="button"
                onClick={clearAll}
                disabled={items.length === 0}
                className="mt-3 flex w-full items-center gap-3 rounded-xl border border-rose-100 bg-gradient-to-r from-rose-50 to-pink-50 p-3 text-left transition hover:border-rose-200 hover:shadow-sm disabled:opacity-50"
              >
                <div className="rounded-xl bg-white p-2.5 text-rose-600 shadow-sm">
                  <Trash2 size={19} />
                </div>
                <span className="flex-1">
                  <span className="block text-sm font-extrabold text-rose-700">
                    Clear All Notifications
                  </span>
                  <span className="mt-1 block text-xs text-slate-500">
                    Remove sample activity from this view
                  </span>
                </span>
                <ChevronRight size={17} className="text-rose-400" />
              </button>
            </SidePanel>

            {/* Decorative promo card */}
            <section className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-[#351078] via-violet-700 to-fuchsia-600 p-5 text-white shadow-lg shadow-violet-200">
              <div className="pointer-events-none absolute -right-7 -top-8 h-32 w-32 rounded-full border-[18px] border-white/10" />
              <div className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/15">
                  <ShieldCheck size={25} />
                </div>
                <h3 className="mt-4 text-lg font-extrabold">
                  Stay organised
                </h3>
                <p className="mt-2 text-sm leading-6 text-purple-100">
                  Keep track of shared expenses, group updates and payments in one place.
                </p>
                <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-white/90">
                  SmartSplit Workspace
                  <ArrowRight size={15} />
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Footer */}
        <footer className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-violet-100 bg-white px-4 py-4 text-xs text-slate-500 shadow-sm">
          <span className="flex items-center gap-2">
            <ShieldCheck size={17} className="text-violet-600" />
            SmartSplit · Your activity at a glance
          </span>
          <span className="flex items-center gap-2">
            <Mail size={15} />
            Stay connected
            <Smartphone size={15} className="ml-2" />
          </span>
        </footer>
      </div>
    </main>
  );
}

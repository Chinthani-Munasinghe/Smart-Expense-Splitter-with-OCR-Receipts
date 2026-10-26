
import React, { useState } from 'react';
import {
  Settings,
  UserRound,
  Bell,
  ShieldCheck,
  SlidersHorizontal,
  Camera,
  Mail,
  Phone,
  Moon,
  Globe,
  Wallet,
  Users,
  KeyRound,
  Trash2,
  ChevronDown,
  Check,
  Sparkles,
  Palette,
  Save,
  Smartphone,
  CircleHelp
} from 'lucide-react';

const initialProfile = {
  name: 'Chinthani',
  email: 'chinthani@email.com',
  phone: '+94 77 123 4567'
};

function SectionCard({ title, icon: Icon, children, color = 'violet' }) {
  const colors = {
    violet: 'from-violet-100 to-purple-50 border-violet-200',
    blue: 'from-blue-100 to-indigo-50 border-blue-200',
    pink: 'from-pink-100 to-rose-50 border-pink-200'
  };

  return (
    <section className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:shadow-md ${colors[color] || colors.violet}`}>
      <div className={`flex items-center gap-3 border-b bg-gradient-to-r p-4 ${colors[color] || colors.violet}`}>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-violet-600 shadow-sm">
          <Icon size={21} />
        </div>
        <h2 className="font-bold text-slate-900">{title}</h2>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </section>
  );
}

function Toggle({ label, description, checked, onChange, icon: Icon }) {
  return (
    <div className="flex items-center gap-3 border-b border-violet-100 py-3 last:border-0">
      {Icon && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
          <Icon size={18} />
        </div>
      )}

      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-slate-800">{label}</p>
        {description && (
          <p className="mt-1 text-xs text-slate-500">{description}</p>
        )}
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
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

function SelectField({ label, value, onChange, options }) {
  return (
    <label className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <span className="relative sm:w-44">
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="w-full appearance-none rounded-xl border border-violet-200 bg-white px-3 py-2.5 pr-9 text-sm text-slate-800 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={16}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
        />
      </span>
    </label>
  );
}

export default function SettingsPage() {
  const [profile, setProfile] = useState(initialProfile);
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState('Account');

  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    expense: true,
    settlement: true,
    receipt: true
  });

  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState('English');
  const [currency, setCurrency] = useState('LKR');
  const [splitType, setSplitType] = useState('Equal Split');
  const [theme, setTheme] = useState('Violet');

  const updateProfile = (field, value) => {
    setProfile((current) => ({ ...current, [field]: value }));
    setSaved(false);
  };

  const tabs = [
    { label: 'Account', icon: UserRound },
    { label: 'Preferences', icon: SlidersHorizontal },
    { label: 'Notifications', icon: Bell },
    { label: 'Security & Privacy', icon: ShieldCheck }
  ];

  const themes = [
    { name: 'Violet', color: 'bg-violet-600' },
    { name: 'Blue', color: 'bg-sky-500' },
    { name: 'Pink', color: 'bg-pink-500' },
    { name: 'Green', color: 'bg-emerald-500' }
  ];

  return (
    <div className={`min-h-screen p-4 sm:p-6 lg:p-7 ${
      darkMode ? 'bg-slate-900' : 'bg-[#F7F5FF]'
    }`}>
      <div className="mx-auto max-w-[1500px] space-y-5">

        {/* Breadcrumb */}
        <div className="flex items-center justify-between gap-3">
          <p className={`text-sm ${darkMode ? 'text-slate-300' : 'text-slate-500'}`}>
            Personal workspace <span className="mx-2">/</span>
            <span className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              Settings
            </span>
          </p>
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-100 font-bold text-violet-700">
            {profile.name.charAt(0).toUpperCase() || 'U'}
          </div>
        </div>

        {/* Colourful hero banner */}
        <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-r from-violet-800 via-purple-600 to-fuchsia-500 px-5 py-7 text-white shadow-lg sm:px-8 sm:py-8">
          <div className="pointer-events-none absolute -right-8 -top-20 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute bottom-[-80px] right-1/4 h-44 w-44 rounded-full bg-pink-300/20 blur-2xl" />

          <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/30 bg-white/15 shadow-inner backdrop-blur">
                <Settings size={34} />
              </div>
              <div>
                <p className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-purple-100">
                  <Sparkles size={14} /> Personalise your space
                </p>
                <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Settings
                </h1>
                <p className="mt-2 max-w-xl text-sm leading-6 text-purple-100">
                  Manage your profile, preferences and SmartSplit experience.
                </p>
              </div>
            </div>

            <div className="hidden items-center gap-3 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur sm:flex">
              <div className="rounded-xl bg-white/15 p-3">
                <SlidersHorizontal size={27} />
              </div>
              <div>
                <p className="font-semibold">Your workspace</p>
                <p className="text-xs text-purple-100">Make it yours</p>
              </div>
            </div>
          </div>
        </section>

        {/* Tabs */}
        <nav className="flex gap-2 overflow-x-auto pb-1" aria-label="Settings sections">
          {tabs.map(({ label, icon: Icon }) => (
            <button
              type="button"
              key={label}
              onClick={() => {
                setActiveTab(label);
                document.getElementById(
                  label === 'Account' ? 'profile-settings' :
                  label === 'Preferences' ? 'preference-settings' :
                  label === 'Notifications' ? 'notification-settings' :
                  'security-settings'
                )?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                activeTab === label
                  ? 'bg-violet-600 text-white shadow-md shadow-violet-200'
                  : 'border border-violet-100 bg-white text-slate-600 hover:border-violet-300 hover:bg-violet-50'
              }`}
            >
              <Icon size={17} />
              {label}
            </button>
          ))}
        </nav>

        {/* Main settings grid */}
        <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-2">

          {/* Profile */}
          <div id="profile-settings" className="scroll-mt-5">
            <SectionCard title="Profile Information" icon={UserRound}>
              <div className="mb-5 flex flex-wrap items-center gap-4">
                <div className="relative flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-200 to-fuchsia-200 text-2xl font-extrabold text-violet-800 ring-4 ring-violet-50">
                  {profile.name.charAt(0).toUpperCase() || 'U'}
                  <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-violet-600 text-white">
                    <Camera size={13} />
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-bold text-slate-900">
                    {profile.name || 'Your name'}
                  </h3>
                  <p className="break-all text-sm text-slate-500">
                    {profile.email || 'Add your email'}
                  </p>
                </div>

                <span className="rounded-xl bg-violet-50 px-3 py-2 text-xs font-semibold text-violet-700">
                  Personal account
                </span>
              </div>

              <div className="space-y-3">
                <label className="grid gap-2 sm:grid-cols-[100px_1fr] sm:items-center">
                  <span className="text-sm font-medium text-slate-700">Full name</span>
                  <input
                    value={profile.name}
                    onChange={(e) => updateProfile('name', e.target.value)}
                    placeholder="Enter your name"
                    className="min-w-0 rounded-xl border border-violet-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                  />
                </label>

                <label className="grid gap-2 sm:grid-cols-[100px_1fr] sm:items-center">
                  <span className="flex items-center gap-2 text-sm font-medium text-slate-700">
                    <Mail size={15} /> Email
                  </span>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => updateProfile('email', e.target.value)}
                    placeholder="you@example.com"
                    className="min-w-0 rounded-xl border border-violet-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                  />
                </label>

                <label className="grid gap-2 sm:grid-cols-[100px_1fr] sm:items-center">
                  <span className="flex items-center gap-2 text-sm font-medium text-slate-700">
                    <Phone size={15} /> Phone
                  </span>
                  <input
                    value={profile.phone}
                    onChange={(e) => updateProfile('phone', e.target.value)}
                    placeholder="Enter phone number"
                    className="min-w-0 rounded-xl border border-violet-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                  />
                </label>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <p className={`text-xs ${saved ? 'text-emerald-600' : 'text-slate-400'}`}>
                  {saved ? '✓ Changes saved in this page' : 'Update your details below'}
                </p>
                <button
                  type="button"
                  onClick={() => setSaved(true)}
                  className="flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700"
                >
                  <Save size={16} /> Save Changes
                </button>
              </div>
            </SectionCard>
          </div>

          {/* Quick settings */}
          <div>
            <SectionCard title="Quick Settings" icon={SlidersHorizontal} color="blue">
              <Toggle
                label="Email Notifications"
                description="Receive updates by email"
                icon={Bell}
                checked={notifications.email}
                onChange={(value) => setNotifications((n) => ({ ...n, email: value }))}
              />
              <Toggle
                label="Push Notifications"
                description="Stay updated about activity"
                icon={Smartphone}
                checked={notifications.push}
                onChange={(value) => setNotifications((n) => ({ ...n, push: value }))}
              />
              <Toggle
                label="Dark Mode"
                description="Use a darker page background"
                icon={Moon}
                checked={darkMode}
                onChange={setDarkMode}
              />

              <div className="mt-4 border-t border-blue-100 pt-4">
                <SelectField
                  label="App Language"
                  value={language}
                  onChange={setLanguage}
                  options={[
                    { value: 'English', label: 'English' },
                    { value: 'Tamil', label: 'Tamil' },
                    { value: 'Sinhala', label: 'Sinhala' }
                  ]}
                />
              </div>
            </SectionCard>
          </div>

          {/* Preferences */}
          <div id="preference-settings" className="scroll-mt-5">
            <SectionCard title="App Preferences" icon={Palette}>
              <div className="space-y-4">
                <SelectField
                  label="Default Split Type"
                  value={splitType}
                  onChange={setSplitType}
                  options={[
                    { value: 'Equal Split', label: 'Equal Split' },
                    { value: 'Exact Amount', label: 'Exact Amount' },
                    { value: 'Percentage', label: 'Percentage' },
                    { value: 'Shares', label: 'Shares' },
                    { value: 'Items', label: 'Items' }
                  ]}
                />

                <SelectField
                  label="Default Currency"
                  value={currency}
                  onChange={setCurrency}
                  options={[
                    { value: 'LKR', label: 'LKR - Sri Lankan Rupee' },
                    { value: 'USD', label: 'USD - US Dollar' },
                    { value: 'EUR', label: 'EUR - Euro' },
                    { value: 'INR', label: 'INR - Indian Rupee' }
                  ]}
                />

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-violet-100 pt-4">
                  <span className="text-sm font-medium text-slate-700">
                    <span className="mr-2 inline-flex align-middle text-violet-600">
                      <Palette size={17} />
                    </span>
                    Accent colour
                  </span>
                  <div className="flex items-center gap-3">
                    {themes.map((item) => (
                      <button
                        key={item.name}
                        type="button"
                        title={item.name}
                        aria-label={`${item.name} theme`}
                        onClick={() => setTheme(item.name)}
                        className={`flex h-8 w-8 items-center justify-center rounded-full ${item.color} ${
                          theme === item.name
                            ? 'ring-4 ring-violet-200 ring-offset-2'
                            : 'hover:scale-110'
                        } transition`}
                      >
                        {theme === item.name && <Check size={17} className="text-white" />}
                      </button>
                    ))}
                  </div>
                </div>
                <p className="text-xs text-slate-400">
                  Selected accent: {theme}. This demo selection is not saved across reloads.
                </p>
              </div>
            </SectionCard>
          </div>

          {/* Notifications */}
          <div id="notification-settings" className="scroll-mt-5">
            <SectionCard title="Notification Preferences" icon={Bell} color="blue">
              <p className="mb-3 text-sm text-slate-500">
                Choose which activity updates you want to receive.
              </p>
              <Toggle
                label="Expense updates"
                description="When a group expense is added or changed"
                icon={Wallet}
                checked={notifications.expense}
                onChange={(value) => setNotifications((n) => ({ ...n, expense: value }))}
              />

              <div className="space-y-4">
                {notificationItems.map((item) => (
                  <div key={item.key}
                    className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-bold text-slate-800">
                        {item.title}
                      </p>
                      <p className="text-[10px] text-slate-500 mt-1">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <Toggle
                        label={item.title}
                        checked={notifications[item.key]}
                        onChange={(value) =>
                          toggleNotification(item.key, value)
                        }
                      />
                      <span className="text-[9px] text-slate-400 w-4">
                        {notifications[item.key] ? "On" : "Off"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setMessage("Notification choices updated locally.")}
                className="mt-5 px-4 py-2 rounded-lg
                  border border-slate-200 text-[11px]
                  font-bold text-slate-700 hover:bg-slate-50"
              >
                Save Notifications
              </button>
            </section>
          )}

          {/* PRIVACY tab */}
          {activeTab === "Privacy" && (
            <section className="bg-white border border-slate-200
              rounded-2xl p-5 shadow-sm">
              <SectionTitle
                icon={ShieldCheck}
                title="Privacy"
                subtitle="Control your profile visibility."
              />
              <Toggle
                label="Receipt updates"
                description="When receipt processing is complete"
                icon={Check}
                checked={notifications.receipt}
                onChange={(value) => setNotifications((n) => ({ ...n, receipt: value }))}
              />
            </SectionCard>
          </div>

          {/* Security */}
          <div id="security-settings" className="scroll-mt-5">
            <SectionCard title="Security & Privacy" icon={ShieldCheck} color="pink">
              <div className="flex items-start gap-3 rounded-xl border border-violet-100 bg-violet-50 p-4">
                <div className="rounded-xl bg-white p-2 text-violet-600 shadow-sm">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800">
                    Keep your account secure
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Review your account security options and keep your contact information up to date.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => window.alert('Password change is a frontend demo. Connect your authentication service to enable it.')}
                className="mt-4 flex w-full items-center gap-3 rounded-xl border border-rose-100 bg-rose-50/70 p-4 text-left transition hover:bg-rose-100"
              >
                <KeyRound size={20} className="text-rose-600" />
                <span className="flex-1">
                  <span className="block text-sm font-semibold text-slate-800">Change Password</span>
                  <span className="mt-1 block text-xs text-slate-500">Update your account password</span>
                </span>
                <ChevronDown size={17} className="-rotate-90 text-slate-400" />
              </button>

              <button
                type="button"
                onClick={() => window.alert('Privacy controls are a frontend demo. Connect your backend to enforce account privacy.')}
                className="mt-3 flex w-full items-center gap-3 rounded-xl border border-violet-100 bg-white p-4 text-left transition hover:bg-violet-50"
              >
                <Globe size={20} className="text-violet-600" />
                <span className="flex-1">
                  <span className="block text-sm font-semibold text-slate-800">Privacy Settings</span>
                  <span className="mt-1 block text-xs text-slate-500">Manage your profile visibility</span>
                </span>
                <ChevronDown size={17} className="-rotate-90 text-slate-400" />
              </button>

              <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-4">
                <div className="flex items-start gap-3">
                  <Trash2 size={20} className="mt-0.5 shrink-0 text-rose-600" />
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-rose-700">Delete Account</h3>
                    <p className="mt-1 text-xs leading-5 text-rose-600">
                      Account deletion is permanent. This demo does not delete any real data.
                    </p>
                    <button
                      type="button"
                      onClick={() => window.alert('Account deletion is not connected. No data has been deleted.')}
                      className="mt-3 rounded-lg bg-rose-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-rose-700"
                    >
                      Delete Account
                    </button>
                  </div>
                </div>
              </div>
            </SectionCard>
          </div>
        </div>

        {/* Footer */}
        <footer className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 text-xs ${
          darkMode
            ? 'border-slate-700 bg-slate-800 text-slate-300'
            : 'border-violet-100 bg-white/80 text-slate-500'
        }`}>
          <p className="flex items-center gap-2">
            <CircleHelp size={16} className="text-violet-500" />
            SmartSplit Settings
          </p>
          <p>Manage your workspace your way.</p>
        </footer>
      </div>
    </div>
  );
}

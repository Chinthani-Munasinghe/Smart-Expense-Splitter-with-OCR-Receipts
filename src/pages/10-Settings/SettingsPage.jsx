
import React, { useState } from "react";
import {
  UserRound,
  SlidersHorizontal,
  ShieldCheck,
  Bell,
  Pencil,
  Camera,
  Check,
  ChevronDown,
  Download,
  LockKeyhole,
  Monitor,
  Smartphone,
  Trash2,
  LogOut,
  Globe,
  Mail,
  Moon,
  Sun,
  Laptop,
  AlertTriangle,
} from "lucide-react";

const initialProfile = {
  name: "Chinthani",
  email: "chinthani@gmail.com",
  username: "@chinthani",
};

function SectionTitle({ icon: Icon, title, subtitle }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div className="w-9 h-9 rounded-xl bg-violet-100
        text-indigo-600 flex items-center justify-center shrink-0">
        <Icon size={18} />
      </div>
      <div>
        <h2 className="text-sm font-bold text-slate-900">
          {title}
        </h2>
        {subtitle && (
          <p className="text-[11px] text-slate-500 mt-1">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}

function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative w-9 h-5 rounded-full shrink-0
        transition-colors ${
          checked ? "bg-indigo-600" : "bg-slate-300"
        }`}
    >
      <span
        className={`absolute top-0.5 w-4 h-4 rounded-full
          bg-white shadow-sm transition-transform ${
            checked ? "translate-x-[18px]" : "translate-x-0.5"
          }`}
      />
    </button>
  );
}

function Field({ label, value, onChange, type = "text" }) {
  return (
    <div>
      <label className="block text-[11px] font-semibold
        text-slate-600 mb-1.5">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        className="w-full rounded-lg border border-slate-200
          px-3 py-2 text-xs text-slate-800 bg-white
          outline-none focus:border-indigo-500
          focus:ring-2 focus:ring-indigo-100"
      />
    </div>
  );
}

export default function SettingsPage() {
  const [profile, setProfile] = useState(initialProfile);
  const [savedProfile, setSavedProfile] = useState(initialProfile);

  const [activeTab, setActiveTab] = useState("Account");

  const [currency, setCurrency] = useState("LKR");
  const [splitType, setSplitType] = useState("Equal Split");
  const [language, setLanguage] = useState("English");
  const [theme, setTheme] = useState("Light");

  const [notifications, setNotifications] = useState({
    expense: true,
    settlement: true,
    receipt: true,
    product: false,
  });

  const [privacy, setPrivacy] = useState({
    groupProfile: false,
    accessRequests: true,
  });

  const [passwordOpen, setPasswordOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [message, setMessage] = useState("");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const updateProfile = (key, value) => {
    setProfile((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const toggleNotification = (key, value) => {
    setNotifications((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const togglePrivacy = (key, value) => {
    setPrivacy((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const saveProfile = () => {
    setSavedProfile({ ...profile });
    setMessage("Profile changes saved locally.");
  };

  const exportData = () => {
    const exportObject = {
      profile,
      preferences: { currency, splitType, language, theme },
      notifications,
      privacy,
    };

    const blob = new Blob(
      [JSON.stringify(exportObject, null, 2)],
      { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "smartsplit-settings.json";
    link.click();
    URL.revokeObjectURL(url);
  };

  const tabs = [
    { name: "Account", icon: UserRound },
    { name: "Preferences", icon: SlidersHorizontal },
    { name: "Privacy", icon: ShieldCheck },
    { name: "Security", icon: LockKeyhole },
  ];

  const notificationItems = [
    {
      key: "expense",
      title: "Expense reminders",
      description: "Updates when a new expense is added.",
    },
    {
      key: "settlement",
      title: "Settlement reminders",
      description: "Helpful reminders for pending payments.",
    },
    {
      key: "receipt",
      title: "Receipt scan alerts",
      description: "Updates when a receipt is processed.",
    },
    {
      key: "product",
      title: "Product updates",
      description: "Occasional SmartSplit news and updates.",
    },
  ];

  return (
    <div className="min-h-full space-y-5 pb-8">

      {/* Header */}
      <div>
        <div className="text-[11px] text-slate-500 mb-3">
          Personal workspace /{" "}
          <span className="text-slate-700 font-medium">
            Settings
          </span>
        </div>

        <h1 className="text-2xl font-extrabold tracking-tight
          text-slate-900">
          Profile &amp; Settings
        </h1>

        <p className="text-xs text-slate-500 mt-1">
          Your account, preferences, privacy, and security.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {tabs.map(({ name, icon: Icon }) => (
          <button
            key={name}
            type="button"
            onClick={() => setActiveTab(name)}
            className={`inline-flex items-center gap-1.5
              px-3 py-2 rounded-lg text-[11px] font-bold
              transition-colors ${
                activeTab === name
                  ? "bg-indigo-600 text-white"
                  : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
          >
            <Icon size={13} />
            {name}
          </button>
        ))}
      </div>

      {message && (
        <div
          role="status"
          className="rounded-lg bg-emerald-50 border
            border-emerald-200 px-4 py-3 text-xs
            text-emerald-700 flex items-center gap-2"
        >
          <Check size={15} />
          <span>{message}</span>
          <button
            type="button"
            onClick={() => setMessage("")}
            className="ml-auto font-bold"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Main two-column layout */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 items-start">

        {/* LEFT COLUMN */}
        <div className="space-y-5">

          {/* ACCOUNT */}
          {activeTab === "Account" && (
            <section className="bg-white border border-slate-200
              rounded-2xl p-5 shadow-sm">
              <SectionTitle
                icon={UserRound}
                title="Account"
                subtitle="Manage your personal profile."
              />

              <div className="flex items-center justify-between
                gap-3 mb-5">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-full
                    bg-violet-100 text-indigo-600
                    flex items-center justify-center
                    font-bold text-sm shrink-0">
                    {profile.name.trim().charAt(0).toUpperCase() || "U"}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900">
                      {profile.name || "Your name"}
                    </p>
                    <p className="text-[10px] text-slate-500 truncate">
                      {profile.email}
                    </p>
                  </div>
                </div>

                <label className="cursor-pointer inline-flex
                  items-center gap-1.5 px-3 py-2
                  rounded-lg border border-slate-200
                  text-[10px] font-bold text-slate-700
                  hover:bg-slate-50 shrink-0">
                  <Camera size={13} />
                  Change Picture
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={() =>
                      setMessage(
                        "Picture upload needs image preview and profile storage integration."
                      )
                    }
                  />
                </label>
              </div>

              <div className="space-y-4">
                <Field
                  label="Full name"
                  value={profile.name}
                  onChange={(e) => updateProfile("name", e.target.value)}
                />

                <Field
                  label="Email"
                  value={profile.email}
                  type="email"
                  onChange={(e) => updateProfile("email", e.target.value)}
                />

                <Field
                  label="Username"
                  value={profile.username}
                  onChange={(e) =>
                    updateProfile("username", e.target.value)
                  }
                />
              </div>

              <button
                type="button"
                onClick={saveProfile}
                className="mt-5 inline-flex items-center
                  justify-center gap-2 px-4 py-2.5
                  rounded-lg bg-indigo-600 text-white
                  text-[11px] font-bold hover:bg-indigo-700"
              >
                <Check size={14} />
                Save Changes
              </button>
            </section>
          )}

          {/* PREFERENCES */}
          {activeTab === "Preferences" && (
            <section className="bg-white border border-slate-200
              rounded-2xl p-5 shadow-sm">
              <SectionTitle
                icon={SlidersHorizontal}
                title="Preferences"
                subtitle="Customize your SmartSplit experience."
              />

              <div className="space-y-4">
                <div>
                  <label className="block text-[11px] font-semibold
                    text-slate-600 mb-1.5">
                    Default Split Type
                  </label>
                  <select
                    value={splitType}
                    onChange={(e) => setSplitType(e.target.value)}
                    className="w-full rounded-lg border
                      border-slate-200 px-3 py-2.5
                      text-xs bg-white outline-none"
                  >
                    <option>Equal Split</option>
                    <option>Percentage Split</option>
                    <option>Custom Amount</option>
                    <option>By Items</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold
                    text-slate-600 mb-1.5">
                    Currency
                  </label>
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="w-full rounded-lg border
                      border-slate-200 px-3 py-2.5
                      text-xs bg-white outline-none"
                  >
                    <option value="LKR">Sri Lankan Rupee (LKR)</option>
                    <option value="USD">US Dollar (USD)</option>
                    <option value="INR">Indian Rupee (INR)</option>
                    <option value="EUR">Euro (EUR)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold
                    text-slate-600 mb-1.5">
                    Language
                  </label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full rounded-lg border
                      border-slate-200 px-3 py-2.5
                      text-xs bg-white outline-none"
                  >
                    <option>English</option>
                    <option>Tamil</option>
                    <option>Sinhala</option>
                  </select>
                </div>

                <div>
                  <p className="text-[11px] font-semibold
                    text-slate-600 mb-2">
                    Theme
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { name: "Light", icon: Sun },
                      { name: "Dark", icon: Moon },
                      { name: "System", icon: Laptop },
                    ].map(({ name, icon: Icon }) => (
                      <button
                        key={name}
                        type="button"
                        onClick={() => setTheme(name)}
                        className={`flex items-center justify-center
                          gap-1.5 rounded-lg border p-2.5
                          text-[11px] font-semibold ${
                            theme === name
                              ? "border-indigo-500 bg-violet-50 text-indigo-700"
                              : "border-slate-200 text-slate-600"
                          }`}
                      >
                        <Icon size={13} />
                        {name}
                      </button>
                    ))}
                  </div>
                  <p className="text-[10px] text-slate-400 mt-2">
                    Theme selection is stored in this page's state.
                    Applying a site-wide theme requires extra integration.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setMessage("Preferences updated locally.")}
                className="mt-5 px-4 py-2.5 rounded-lg
                  bg-indigo-600 text-white text-[11px]
                  font-bold hover:bg-indigo-700"
              >
                Save Preferences
              </button>
            </section>
          )}

          {/* NOTIFICATIONS */}
          {(activeTab === "Account" ||
            activeTab === "Preferences") && (
            <section className="bg-white border border-slate-200
              rounded-2xl p-5 shadow-sm">
              <SectionTitle
                icon={Bell}
                title="Notifications"
                subtitle="Choose the alerts you want to receive."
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

          {/* PRIVACY TAB */}
          {activeTab === "Privacy" && (
            <section className="bg-white border border-slate-200
              rounded-2xl p-5 shadow-sm">
              <SectionTitle
                icon={ShieldCheck}
                title="Privacy"
                subtitle="Control your profile visibility."
              />

              <div className="space-y-5">
                <div className="flex justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-slate-800">
                      Show profile to group members
                    </p>
                    <p className="text-[10px] text-slate-500 mt-1">
                      Allow group members to see your profile.
                    </p>
                  </div>
                  <Toggle
                    label="Show profile to group members"
                    checked={privacy.groupProfile}
                    onChange={(value) =>
                      togglePrivacy("groupProfile", value)
                    }
                  />
                </div>

                <div className="flex justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-slate-800">
                      Access requests
                    </p>
                    <p className="text-[10px] text-slate-500 mt-1">
                      Allow requests to access shared information.
                    </p>
                  </div>
                  <Toggle
                    label="Access requests"
                    checked={privacy.accessRequests}
                    onChange={(value) =>
                      togglePrivacy("accessRequests", value)
                    }
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => setMessage("Privacy choices updated locally.")}
                className="mt-5 px-4 py-2 rounded-lg
                  bg-indigo-600 text-white text-[11px] font-bold"
              >
                Save Privacy
              </button>
            </section>
          )}

        </div>

        {/* RIGHT COLUMN */}
        <div className="space-y-5">

          {/* PRIVACY CARD */}
          {(activeTab === "Account" ||
            activeTab === "Privacy") && (
            <section className="bg-white border border-slate-200
              rounded-2xl p-5 shadow-sm">
              <SectionTitle
                icon={ShieldCheck}
                title="Privacy"
                subtitle="Manage how your information is shared."
              />

              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold text-slate-800">
                      Show profile to group members
                    </p>
                    <p className="text-[10px] text-slate-500 mt-1">
                      Make your profile visible to group members.
                    </p>
                  </div>
                  <Toggle
                    label="Show profile to group members"
                    checked={privacy.groupProfile}
                    onChange={(value) =>
                      togglePrivacy("groupProfile", value)
                    }
                  />
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold text-slate-800">
                      Access requests
                    </p>
                    <p className="text-[10px] text-slate-500 mt-1">
                      Manage requests for shared information.
                    </p>
                  </div>
                  <Toggle
                    label="Access requests"
                    checked={privacy.accessRequests}
                    onChange={(value) =>
                      togglePrivacy("accessRequests", value)
                    }
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={exportData}
                className="mt-5 inline-flex items-center gap-2
                  rounded-lg border border-slate-200
                  px-3 py-2 text-[11px] font-bold
                  text-slate-700 hover:bg-slate-50"
              >
                <Download size={14} />
                Export My Data
              </button>

              <p className="text-[10px] text-slate-400 mt-2">
                Downloads the settings currently available in this page.
              </p>
            </section>
          )}

          {/* SECURITY CARD */}
          {(activeTab === "Account" ||
            activeTab === "Security") && (
            <section className="bg-white border border-slate-200
              rounded-2xl p-5 shadow-sm">
              <SectionTitle
                icon={LockKeyhole}
                title="Security"
                subtitle="Keep your account secure."
              />

              <button
                type="button"
                onClick={() => setPasswordOpen(!passwordOpen)}
                className="inline-flex items-center gap-2
                  rounded-lg border border-slate-200
                  px-3 py-2 text-[11px] font-bold
                  text-slate-700 hover:bg-slate-50"
              >
                <LockKeyhole size={13} />
                Change Password
                <ChevronDown size={13} />
              </button>

              {passwordOpen && (
                <div className="mt-4 space-y-3">
                  <Field
                    label="Current password"
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                  />
                  <Field
                    label="New password"
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!currentPassword || !newPassword) {
                        setMessage("Enter both password fields.");
                        return;
                      }
                      setMessage(
                        "Password change requires backend authentication."
                      );
                    }}
                    className="rounded-lg bg-indigo-600
                      px-3 py-2 text-[11px] font-bold text-white"
                  >
                    Update Password
                  </button>
                </div>
              )}

              <div className="border-t border-slate-100 my-5" />

              <p className="text-[11px] font-bold text-slate-800 mb-1">
                Active sessions
              </p>
              <p className="text-[10px] text-slate-500 mb-4">
                Devices that may be signed in to your account.
              </p>

              <div className="flex items-start gap-3">
                <Monitor size={17} className="text-slate-500 mt-1" />
                <div className="flex-1">
                  <p className="text-[11px] font-bold text-slate-800">
                    Windows · Chrome
                  </p>
                  <p className="text-[10px] text-slate-500 mt-1">
                    Current browser session
                  </p>
                  <span className="inline-flex items-center gap-1
                    mt-2 rounded-full bg-emerald-50
                    px-2 py-1 text-[9px] font-bold text-emerald-700">
                    <Check size={11} />
                    Current Session
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3 mt-4">
                <Smartphone size={17} className="text-slate-500 mt-1" />
                <div>
                  <p className="text-[11px] font-bold text-slate-800">
                    Other devices
                  </p>
                  <p className="text-[10px] text-slate-500 mt-1">
                    Session information requires backend integration.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  setMessage("Connect this action to your session management API.")
                }
                className="mt-5 rounded-lg border border-slate-200
                  px-3 py-2 text-[10px] font-bold
                  text-slate-700 hover:bg-slate-50"
              >
                Sign Out Other Sessions
              </button>
            </section>
          )}

          {/* DELETE ACCOUNT */}
          {(activeTab === "Account" ||
            activeTab === "Security") && (
            <section className="bg-white border border-slate-200
              rounded-2xl p-5 shadow-sm">
              <SectionTitle
                icon={Trash2}
                title="Delete Account"
                subtitle="Permanently remove your account."
              />

              <div className="rounded-xl border border-rose-100
                bg-rose-50 p-3.5">
                <div className="flex items-start gap-2">
                  <AlertTriangle size={16}
                    className="text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] font-bold text-rose-700">
                      This is a permanent action.
                    </p>
                    <p className="text-[10px] text-rose-600 mt-1 leading-relaxed">
                      Deleting your account may affect your profile
                      and access to shared groups. Confirm with your
                      team before connecting account deletion.
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowDeleteConfirm(true)}
                className="mt-4 inline-flex items-center gap-2
                  rounded-lg bg-rose-600 px-3 py-2
                  text-[11px] font-bold text-white
                  hover:bg-rose-700"
              >
                <Trash2 size={13} />
                Delete Account
              </button>
            </section>
          )}

        </div>
      </div>

      {/* Delete confirmation modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center
          justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-sm rounded-2xl
            bg-white p-6 shadow-2xl">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-rose-100
                text-rose-600 flex items-center justify-center">
                <AlertTriangle size={20} />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Delete Account?
              </h3>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Are you sure you want to delete this account?
              This action should only proceed after server-side
              verification and confirmation.
            </p>

            <div className="flex justify-end gap-2 mt-6">
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(false)}
                className="rounded-lg border border-slate-200
                  px-4 py-2 text-xs font-bold text-slate-700"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowDeleteConfirm(false);
                  setMessage(
                    "Account deletion is not connected. No account was deleted."
                  );
                }}
                className="rounded-lg bg-rose-600 px-4 py-2
                  text-xs font-bold text-white"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

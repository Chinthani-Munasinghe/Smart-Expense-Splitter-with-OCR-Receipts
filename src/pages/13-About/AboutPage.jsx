
import React from 'react';
import {
  Wallet,
  Users,
  ScanLine,
  Scale,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Receipt,
  Target,
  Heart,
  Lightbulb,
  CircleDollarSign,
  Layers3,
  TrendingUp,
  Handshake,
  ChevronRight
} from 'lucide-react';

const features = [
  {
    icon: Wallet,
    number: '01',
    title: 'Smart Expense Splitting',
    description:
      'Add shared expenses and divide costs fairly among group members.',
    color: 'text-violet-700',
    bg: 'bg-violet-100',
    border: 'hover:border-violet-300',
    accent: 'from-violet-500 to-purple-600'
  },
  {
    icon: ScanLine,
    number: '02',
    title: 'Receipt OCR',
    description:
      'Upload receipts and simplify the process of reviewing expense details.',
    color: 'text-blue-700',
    bg: 'bg-blue-100',
    border: 'hover:border-blue-300',
    accent: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Users,
    number: '03',
    title: 'Group Management',
    description:
      'Create groups, add members and organise expenses for shared activities.',
    color: 'text-emerald-700',
    bg: 'bg-emerald-100',
    border: 'hover:border-emerald-300',
    accent: 'from-emerald-500 to-teal-500'
  },
  {
    icon: Scale,
    number: '04',
    title: 'Smart Settlement',
    description:
      'View balances, understand who owes whom and simplify repayments.',
    color: 'text-orange-700',
    bg: 'bg-orange-100',
    border: 'hover:border-orange-300',
    accent: 'from-orange-500 to-pink-500'
  }
];

const steps = [
  {
    number: '01',
    icon: Users,
    title: 'Create a Group',
    description: 'Start a group and add the people sharing expenses.',
    color: 'bg-violet-100 text-violet-700'
  },
  {
    number: '02',
    icon: Receipt,
    title: 'Add Expenses',
    description: 'Record shared costs or upload a receipt for review.',
    color: 'bg-blue-100 text-blue-700'
  },
  {
    number: '03',
    icon: CircleDollarSign,
    title: 'Split the Bill',
    description: 'Choose a split method and review each member’s share.',
    color: 'bg-emerald-100 text-emerald-700'
  },
  {
    number: '04',
    icon: Scale,
    title: 'Settle Balances',
    description: 'Check outstanding balances and organise repayments.',
    color: 'bg-orange-100 text-orange-700'
  }
];

function SectionLabel({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-100/80 px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider text-violet-700">
      <Sparkles size={14} />
      {children}
    </span>
  );
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#F6F4FC] p-4 sm:p-5 lg:p-7">
      <div className="mx-auto max-w-[1450px] space-y-7">

        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
          <span>Personal workspace</span>
          <ChevronRight size={15} />
          <span className="font-semibold text-violet-700">About SmartSplit</span>
        </div>

        {/* Hero section */}
        <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#29105C] via-[#5921B8] to-[#963EE8] shadow-xl shadow-violet-200/70">

          {/* Decorative shapes */}
          <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full border-[35px] border-white/10" />
          <div className="pointer-events-none absolute -bottom-28 right-1/4 h-64 w-64 rounded-full bg-fuchsia-400/20 blur-3xl" />
          <div className="pointer-events-none absolute right-[42%] top-8 text-4xl text-white/20">✦</div>
          <div className="pointer-events-none absolute bottom-10 right-10 text-3xl text-white/30">✧</div>

          <div className="relative grid items-center gap-8 p-6 sm:p-9 lg:grid-cols-[1.2fr_0.8fr] lg:p-12">

            {/* Hero text */}
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-xs font-bold tracking-wide text-purple-100 backdrop-blur-sm">
                <Sparkles size={15} />
                A SMARTER WAY TO SHARE
              </span>

              <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Split Expenses.
                <span className="mt-1 block bg-gradient-to-r from-yellow-200 via-pink-200 to-purple-100 bg-clip-text text-transparent">
                  Share Moments.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-purple-100 sm:text-base">
                Meet SmartSplit — a shared expense management application
                designed to help groups organise expenses, review receipts,
                track balances and simplify settlements in one place.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#features"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-violet-800 shadow-lg transition hover:-translate-y-0.5 hover:bg-purple-50"
                >
                  Explore Features
                  <ArrowRight size={17} />
                </a>

                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  How It Works
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-xs font-medium text-purple-100">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={16} />
                  Organised Expenses
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={16} />
                  Clear Balances
                </span>
              </div>
            </div>

            {/* Decorative dashboard illustration */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute inset-5 rounded-full bg-fuchsia-300/20 blur-3xl" />

              <div className="relative rotate-1 rounded-3xl border border-white/25 bg-white/10 p-3 shadow-2xl backdrop-blur-md sm:p-5">

                <div className="rounded-2xl bg-white p-4 shadow-xl sm:p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-slate-400">
                        YOUR GROUP
                      </p>
                      <h3 className="mt-1 text-lg font-extrabold text-slate-900">
                        Weekend Getaway
                      </h3>
                    </div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                      <Users size={23} />
                    </div>
                  </div>

                  <div className="mt-5 rounded-2xl bg-gradient-to-r from-violet-700 to-purple-500 p-4 text-white">
                    <div className="flex items-center gap-2 text-xs text-purple-100">
                      <TrendingUp size={15} />
                      Total shared expenses
                    </div>
                    <p className="mt-2 text-3xl font-black">LKR 24,000</p>
                    <p className="mt-1 text-xs text-purple-100">
                      Example project data
                    </p>
                  </div>

                  <div className="mt-5 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                        <Receipt size={19} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-slate-800">
                          Expenses recorded
                        </p>
                        <p className="text-xs text-slate-400">
                          Shared group costs
                        </p>
                      </div>
                      <CheckCircle2 size={19} className="text-emerald-500" />
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                        <ScanLine size={19} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-slate-800">
                          Receipt review
                        </p>
                        <p className="text-xs text-slate-400">
                          Check extracted details
                        </p>
                      </div>
                      <CheckCircle2 size={19} className="text-blue-500" />
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                        <Scale size={19} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-slate-800">
                          Balance tracking
                        </p>
                        <p className="text-xs text-slate-400">
                          Review who owes whom
                        </p>
                      </div>
                      <ArrowRight size={19} className="text-orange-500" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -left-3 top-10 flex items-center gap-2 rounded-xl border border-white/50 bg-white px-3 py-2.5 shadow-xl sm:-left-6">
                <div className="rounded-lg bg-emerald-100 p-2 text-emerald-700">
                  <ShieldCheck size={19} />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-800">
                    Stay Organised
                  </p>
                  <p className="text-[10px] text-slate-400">
                    Expenses in one place
                  </p>
                </div>
              </div>

              <div className="absolute -bottom-4 right-1 flex items-center gap-2 rounded-xl border border-white/50 bg-white px-3 py-2.5 shadow-xl sm:-right-3">
                <div className="rounded-lg bg-pink-100 p-2 text-pink-600">
                  <Heart size={19} />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-800">
                    Better Together
                  </p>
                  <p className="text-[10px] text-slate-400">
                    Share fairly
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About introduction */}
        <section className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">

          <div className="rounded-3xl border border-violet-100 bg-white p-6 shadow-sm sm:p-8">
            <SectionLabel>Who We Are</SectionLabel>

            <h2 className="mt-5 text-2xl font-black leading-tight text-slate-900 sm:text-3xl">
              Making shared expenses
              <span className="text-violet-700"> easier to manage.</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              SmartSplit is a project that brings group expenses, receipt
              processing, balance tracking and settlements together in one
              application. It helps users keep expense information organised
              and understand how shared costs are divided.
            </p>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              Whether expenses come from a trip, a meal with friends or shared
              living costs, SmartSplit aims to make expense management clearer
              and more convenient.
            </p>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-violet-100 bg-gradient-to-r from-violet-50 to-fuchsia-50 p-4">
              <div className="rounded-xl bg-white p-2.5 text-violet-700 shadow-sm">
                <Lightbulb size={23} />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900">
                  The idea behind SmartSplit
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Make it easier to record shared costs, review each person's
                  share and track outstanding balances.
                </p>
              </div>
            </div>
          </div>

          <div className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#E9DEFF] via-[#F4E8FF] to-[#DCEBFF] p-6 sm:p-8">
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-fuchsia-300/40 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-10 -left-8 h-40 w-40 rounded-full bg-blue-300/40 blur-2xl" />

            <div className="relative">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-violet-700 shadow-md">
                <Target size={29} />
              </div>

              <h2 className="mt-5 text-2xl font-black text-slate-900">
                Our Mission
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-700">
                To provide a simple and organised way for people to manage
                shared expenses, understand their financial responsibilities
                and settle balances with greater clarity.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/80 bg-white/75 p-4 backdrop-blur">
                  <Wallet size={23} className="text-violet-700" />
                  <p className="mt-3 text-sm font-extrabold text-slate-900">
                    Simple
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Expense management
                  </p>
                </div>

                <div className="rounded-2xl border border-white/80 bg-white/75 p-4 backdrop-blur">
                  <Handshake size={23} className="text-emerald-600" />
                  <p className="mt-3 text-sm font-extrabold text-slate-900">
                    Fair
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Shared cost tracking
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="scroll-mt-6 space-y-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <SectionLabel>What SmartSplit Offers</SectionLabel>
              <h2 className="mt-4 text-2xl font-black text-slate-900 sm:text-3xl">
                Everything in one place
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Tools to help organise group expenses from start to settlement.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {features.map(feature => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.number}
                  className={`group relative overflow-hidden rounded-2xl border border-violet-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl ${feature.border}`}
                >
                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${feature.accent}`} />

                  <div className="flex items-start justify-between gap-3">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${feature.bg} ${feature.color} transition group-hover:scale-110`}>
                      <Icon size={24} />
                    </div>
                    <span className="text-2xl font-black text-slate-100">
                      {feature.number}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base font-extrabold text-slate-900">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {feature.description}
                  </p>

                  <div className={`mt-5 h-1 w-12 rounded-full bg-gradient-to-r ${feature.accent} transition-all group-hover:w-full`} />
                </article>
              );
            })}
          </div>
        </section>

        {/* Workflow */}
        <section id="how-it-works" className="scroll-mt-6 overflow-hidden rounded-3xl border border-violet-100 bg-white shadow-sm">
          <div className="bg-gradient-to-r from-violet-100 via-purple-50 to-blue-50 p-6 sm:p-8">
            <SectionLabel>Simple Workflow</SectionLabel>
            <h2 className="mt-4 text-2xl font-black text-slate-900 sm:text-3xl">
              How SmartSplit works
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              Follow four simple steps to organise and manage shared expenses.
            </p>
          </div>

          <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-7 xl:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div key={step.number} className="relative">
                  <div className="rounded-2xl border border-slate-100 bg-[#FCFBFF] p-5 transition hover:border-violet-200 hover:bg-violet-50/60">
                    <div className="flex items-center justify-between">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${step.color}`}>
                        <Icon size={24} />
                      </div>
                      <span className="text-xl font-black text-slate-200">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="mt-5 font-extrabold text-slate-900">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {step.description}
                    </p>
                  </div>

                  {index < steps.length - 1 && (
                    <div className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-violet-100 bg-white p-1.5 text-violet-500 shadow-sm xl:block">
                      <ArrowRight size={16} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Closing banner */}
        <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-r from-[#351078] via-violet-700 to-[#A43CE1] p-6 text-white shadow-lg sm:p-9">
          <div className="pointer-events-none absolute -right-8 -top-16 h-48 w-48 rounded-full border-[24px] border-white/10" />

          <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-sm font-bold text-purple-200">
                <Layers3 size={19} />
                SmartSplit Workspace
              </div>

              <h2 className="mt-3 text-2xl font-black sm:text-3xl">
                Shared expenses, made clearer.
              </h2>

              <p className="mt-3 text-sm leading-6 text-purple-100">
                Keep groups, expenses, receipts and balances organised with
                SmartSplit.
              </p>
            </div>

            <a
              href="/dashboard"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-violet-800 shadow-md transition hover:-translate-y-0.5 hover:bg-purple-50"
            >
              Go to Dashboard
              <ArrowRight size={17} />
            </a>
          </div>
        </section>

        {/* Footer */}
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-violet-200 px-2 py-5 text-xs text-slate-500">
          <p className="font-semibold">
            SmartSplit <span className="mx-1 text-violet-400">·</span>
            About our project
          </p>
          <p className="flex items-center gap-2">
            <ShieldCheck size={15} className="text-violet-600" />
            Shared expenses, organised in one place
          </p>
        </footer>
      </div>
    </main>
  );
}

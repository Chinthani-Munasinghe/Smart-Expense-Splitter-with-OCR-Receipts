import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Play,
  Layers,
  Check,
  Shield,
  Clock,
  HelpCircle,
  Lightbulb,
  Receipt,
  Users,
  Building2,
  Car,
  UtensilsCrossed,
  Home,
  Compass
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#FDFDFF] flex flex-col font-sans text-slate-900 selection:bg-indigo-600 selection:text-white">
      <Navbar />

      {/* ========================================================
          HERO SECTION
          ======================================================== */}
      <section className="relative pt-12 pb-16 md:pt-16 md:pb-24 overflow-hidden border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column: Headline & Primary CTAs */}
            <div className="lg:col-span-7 space-y-6 text-left">
              {/* Pill Badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50/80 text-indigo-700 text-xs font-semibold">
                <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>No spreadsheets required</span>
              </div>

              {/* Exact Headline from Figma */}
              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-slate-900 tracking-tight leading-[1.12]">
                Stop doing the<br />
                math.<br />
                Start enjoying the<br />
                moment.
              </h1>

              {/* Subheading */}
              <p className="text-base sm:text-lg text-slate-600 max-w-lg font-normal leading-relaxed">
                SmartSplit turns messy shared expenses into fair, simple, and transparent settlements.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/signup"
                  className="px-6 py-3 rounded-xl bg-[#4338CA] hover:bg-[#3730A3] text-white font-bold text-sm shadow-sm transition-all"
                >
                  Start Splitting
                </Link>

                <a
                  href="#how-it-works"
                  className="px-5 py-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-semibold text-sm transition-all flex items-center gap-2"
                >
                  <Play className="w-3.5 h-3.5 fill-slate-800 text-slate-800" />
                  <span>See how it works</span>
                </a>
              </div>

              {/* Trust Microcopy */}
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500 pt-1">
                <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[2.5]" />
                <span>Verified by actual group trips in Sri Lanka</span>
              </div>
            </div>

            {/* Right Column: Hero Preview Widget Card */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Floating Preview Card matching Figma Screenshot */}
                <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xl p-5 sm:p-6 space-y-4">
                  {/* Card Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-lg bg-[#4338CA] text-white flex items-center justify-center">
                        <Layers className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-xs font-bold text-slate-900">smartsplit</span>
                    </div>
                    <span className="text-[11px] font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full">
                      Verified settlement
                    </span>
                  </div>

                  {/* Greeting */}
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      Good evening, Chinthani 👋
                    </h3>
                  </div>

                  {/* Two Balance Boxes (You are owed / You owe) */}
                  <div className="grid grid-cols-2 gap-3">
                    {/* You are owed */}
                    <div className="p-3 rounded-xl bg-slate-50/90 border border-slate-100">
                      <span className="text-[11px] font-semibold text-slate-500 block">
                        You are owed
                      </span>
                      <div className="text-lg font-extrabold text-[#16A34A] mt-0.5">
                        +Rs. 7,500
                      </div>
                      <span className="text-[10px] text-slate-400 block mt-0.5">
                        2 friends owe you
                      </span>
                    </div>

                    {/* You owe */}
                    <div className="p-3 rounded-xl bg-slate-50/90 border border-slate-100">
                      <span className="text-[11px] font-semibold text-slate-500 block">
                        You owe
                      </span>
                      <div className="text-lg font-extrabold text-[#DC2626] mt-0.5">
                        -Rs. 2,850
                      </div>
                      <span className="text-[10px] text-slate-400 block mt-0.5">
                        1 payment pending
                      </span>
                    </div>
                  </div>

                  {/* Active Group Box: Weekend in Ella */}
                  <div className="p-3.5 rounded-xl border border-slate-100 bg-white shadow-2xs space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-900">
                        Weekend in Ella · 4 members
                      </span>
                      <span className="font-extrabold text-slate-900">
                        Rs. 42,500
                      </span>
                    </div>

                    {/* Member chips row */}
                    <div className="grid grid-cols-3 gap-1.5 text-center">
                      <div className="p-1.5 rounded-lg bg-slate-50 text-[10px]">
                        <span className="text-slate-400 block truncate">Chinthani</span>
                        <span className="font-bold text-slate-800">Rs. 4,050</span>
                      </div>
                      <div className="p-1.5 rounded-lg bg-slate-50 text-[10px]">
                        <span className="text-slate-400 block truncate">Kayoothini</span>
                        <span className="font-bold text-slate-800">Rs. 3,750</span>
                      </div>
                      <div className="p-1.5 rounded-lg bg-slate-50 text-[10px]">
                        <span className="text-slate-400 block truncate">Ashan</span>
                        <span className="font-bold text-slate-800">Rs. 4,200</span>
                      </div>
                    </div>

                    {/* Green compression banner */}
                    <div className="p-2 rounded-lg bg-[#E6F9F0] text-[#0A854C] text-[11px] font-bold text-center flex items-center justify-center gap-1">
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      <span>7 debts compressed to 3 payments</span>
                    </div>
                  </div>

                  {/* Card Bottom Actions */}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <Link
                      to="/balances"
                      className="py-2.5 rounded-xl bg-[#4338CA] hover:bg-[#3730A3] text-white text-xs font-bold text-center transition-all shadow-2xs"
                    >
                      View Balance
                    </Link>
                    <Link
                      to="/settlement/settle"
                      className="py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold text-center transition-all"
                    >
                      Settle Up
                    </Link>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          HORIZONTAL USE-CASE TICKER BAR
          ======================================================== */}
      <div className="border-b border-slate-100 bg-white py-4 overflow-x-auto select-none">
        <div className="max-w-5xl mx-auto px-4 flex items-center justify-between gap-6 text-xs font-semibold text-slate-500 whitespace-nowrap min-w-max md:min-w-0">
          <span className="flex items-center gap-1.5">
            <Compass className="w-4 h-4 text-indigo-600" /> Group Trips
          </span>
          <span className="text-slate-300">|</span>
          <span className="flex items-center gap-1.5">
            <Home className="w-4 h-4 text-indigo-600" /> Shared Apartments
          </span>
          <span className="text-slate-300">|</span>
          <span className="flex items-center gap-1.5">
            <UtensilsCrossed className="w-4 h-4 text-indigo-600" /> Dinner Parties
          </span>
          <span className="text-slate-300">|</span>
          <span className="flex items-center gap-1.5">
            <Car className="w-4 h-4 text-indigo-600" /> Road Trips
          </span>
          <span className="text-slate-300">|</span>
          <span className="flex items-center gap-1.5">
            <Building2 className="w-4 h-4 text-indigo-600" /> Roommate Expenses
          </span>
        </div>
      </div>

      {/* ========================================================
          SECTION 1 — THE PROBLEM
          "Great company. Awkward calculations."
          ======================================================== */}
      <section className="py-16 md:py-24 border-b border-slate-100 bg-[#FAFAFE]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Text */}
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                THE PROBLEM
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Great company.<br />
                Awkward calculations.
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Who paid for the fuel? Was the service charge 10%? Everyone wants to be fair, but figuring out who owes who at the end of a trip ruins the vibe.
              </p>
              <div>
                <Link
                  to="/signup"
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1"
                >
                  <span>Explore group features</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Card: The Old Way */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7 shadow-sm space-y-4 max-w-md mx-auto lg:mx-0 lg:ml-auto w-full">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                THE OLD WAY
              </span>
              <div className="space-y-2.5 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <span className="text-rose-500 font-bold">✕</span>
                  <span>17 messages in WhatsApp</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-rose-500 font-bold">✕</span>
                  <span>3 contradictory screenshots</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-rose-500 font-bold">✕</span>
                  <span>Someone overpaid by Rs. 3,000</span>
                </div>
              </div>

              {/* Purple Quote Box */}
              <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-100 text-indigo-900 text-xs font-medium italic">
                “Can someone just tell me how much I actually owe?”
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 2 — HOW IT WORKS
          "Three steps. Zero guesswork."
          ======================================================== */}
      <section id="how-it-works" className="py-16 md:py-24 border-b border-slate-100 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-left space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              HOW IT WORKS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Three steps. Zero guesswork.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Step 1 */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-3">
              <span className="text-2xl font-black text-slate-900 block">01</span>
              <h3 className="text-base font-bold text-slate-900">Capture it</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Snap a photo of the paper receipt or upload an invoice.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-3">
              <span className="text-2xl font-black text-slate-900 block">02</span>
              <h3 className="text-base font-bold text-slate-900">Split it</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Assign items to who actually ordered them. Tax & tip calculate automatically.
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-3">
              <span className="text-2xl font-black text-slate-900 block">03</span>
              <h3 className="text-base font-bold text-slate-900">Settle it</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                One tap to simplify group debts down to the fewest payments.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================
          SECTION 3 — RECEIPT SCANNER
          "Your receipt, without the retyping."
          ======================================================== */}
      <section className="py-16 md:py-24 border-b border-slate-100 bg-[#FAFAFE]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Text */}
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                RECEIPT SCANNER
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Your receipt,<br />
                without the retyping.
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Capture items, prices and totals from any paper receipt. Review and correct in seconds with our smart OCR parser.
              </p>
              <div>
                <Link
                  to="/receipt/upload"
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1"
                >
                  <span>Explore OCR feature</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Card: Ceylon Bites Receipt Preview */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7 shadow-sm space-y-4 max-w-md mx-auto lg:mx-0 lg:ml-auto w-full">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">
                  Ceylon Bites · Passara Road, Ella
                </span>
                <span className="text-[11px] font-bold text-[#0A854C] bg-[#E6F9F0] px-2 py-0.5 rounded-full">
                  ✓ 5 items detected
                </span>
              </div>

              <div className="space-y-2 text-xs divide-y divide-slate-100">
                <div className="flex justify-between pt-2">
                  <span className="text-slate-600">Wood-fired Pizza</span>
                  <span className="font-bold text-slate-900">Rs. 1,800</span>
                </div>
                <div className="flex justify-between pt-2">
                  <span className="text-slate-600">Pasta</span>
                  <span className="font-bold text-slate-900">Rs. 2,600</span>
                </div>
                <div className="flex justify-between pt-2">
                  <span className="text-slate-600">Ginger Beer</span>
                  <span className="font-bold text-slate-900">Rs. 1,200</span>
                </div>
              </div>

              {/* Purple Discrepancy Note Box */}
              <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-100 text-indigo-900 text-xs leading-relaxed">
                💡 <strong>Discrepancy detected and resolved:</strong> 1 item added (+Rs. 1,450), 1 false discount removed.
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 4 — ITEMIZED SPLITTING
          "Share the pizza. Not someone else’s coffee."
          ======================================================== */}
      <section className="py-16 md:py-24 border-b border-slate-100 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Card: Who ordered what? */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7 shadow-sm space-y-4 max-w-md mx-auto lg:mx-0 w-full order-2 lg:order-1">
              <div>
                <span className="text-xs font-bold text-slate-900 block">
                  Who ordered what?
                </span>
                <span className="text-xs text-slate-500">
                  Wood-fired Pizza · Rs. 1,800
                </span>
              </div>

              {/* Avatar chips */}
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#4338CA] text-white font-bold text-[10px] flex items-center justify-center">C</span>
                <span className="w-6 h-6 rounded-full bg-slate-200 text-slate-700 font-bold text-[10px] flex items-center justify-center">K</span>
                <span className="w-6 h-6 rounded-full bg-slate-200 text-slate-700 font-bold text-[10px] flex items-center justify-center">A</span>
                <span className="text-[11px] text-slate-400 ml-1">Shared by 2</span>
              </div>

              {/* Member breakdown */}
              <div className="space-y-2 text-xs divide-y divide-slate-100 pt-2 border-t border-slate-100">
                <div className="flex justify-between pt-1">
                  <span className="text-slate-600">Chinthani’s share</span>
                  <span className="font-bold text-slate-900">Rs. 4,050</span>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="text-slate-600">Kayoothini’s share</span>
                  <span className="font-bold text-slate-900">Rs. 3,750</span>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="text-slate-600">Ashan’s share</span>
                  <span className="font-bold text-slate-900">Rs. 4,200</span>
                </div>
              </div>
            </div>

            {/* Right Text */}
            <div className="space-y-4 order-1 lg:order-2">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                ITEMIZED SPLITTING
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Share the pizza.<br />
                Not someone else’s coffee.
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Nobody wants to pay for drinks they didn't order. Assign dishes line-by-line in seconds so everyone pays only for what they had.
              </p>
              <div>
                <Link
                  to="/receipt/item-assignment"
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1"
                >
                  <span>See item splitting</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 5 — SMART SETTLEMENT
          "Less back-and-forth. The same fair outcome."
          ======================================================== */}
      <section className="py-16 md:py-24 border-b border-slate-100 bg-[#FAFAFE]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Text */}
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                SMART SETTLEMENT
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Less back-and-forth.<br />
                The same fair outcome.
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                SmartSplit runs an optimization algorithm that cancels out circular debts. 7 IOUs collapse into 3 direct payments with zero math loss.
              </p>
              <div>
                <Link
                  to="/settlement/smart"
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1"
                >
                  <span>Explore debt optimizer</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Card: Smart Settlement Plan */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7 shadow-sm space-y-4 max-w-md mx-auto lg:mx-0 lg:ml-auto w-full">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">
                  Smart settlement plan
                </span>
                <span className="text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full">
                  3 payments instead of 7
                </span>
              </div>

              <div className="space-y-2.5 text-xs divide-y divide-slate-100">
                <div className="flex justify-between pt-2">
                  <span className="text-slate-600">Ashan → Chinthani</span>
                  <span className="font-bold text-slate-900">Rs. 4,200</span>
                </div>
                <div className="flex justify-between pt-2">
                  <span className="text-slate-600">Kayoothini → Chinthani</span>
                  <span className="font-bold text-slate-900">Rs. 2,500</span>
                </div>
                <div className="flex justify-between pt-2">
                  <span className="text-slate-600">Daham → Chinthani</span>
                  <span className="font-bold text-slate-900">Rs. 800</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 6 — SETTLE UP
          "Pay your way. Keep everyone in sync."
          ======================================================== */}
      <section className="py-16 md:py-24 border-b border-slate-100 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Card: Reconciled voucher */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7 shadow-sm space-y-3 max-w-md mx-auto lg:mx-0 w-full order-2 lg:order-1 text-center sm:text-left">
              <span className="text-xs font-semibold text-slate-500 block">
                All debts reconciled
              </span>
              <div className="w-8 h-8 rounded-full border-2 border-emerald-500 text-emerald-500 flex items-center justify-center">
                <Check className="w-4 h-4 stroke-[3]" />
              </div>
              <div className="text-2xl font-black text-slate-900">
                Rs. 2,500
              </div>
              <span className="text-xs text-slate-500 block">
                Direct settlement · Bank Transfer
              </span>
              <div>
                <span className="text-[11px] font-bold text-[#0A854C] bg-[#E6F9F0] px-2.5 py-0.5 rounded-full inline-block">
                  ✓ Confirmed
                </span>
              </div>
              <div className="text-[11px] text-slate-400 pt-1">
                Recorded in Ella Weekend group history
              </div>
            </div>

            {/* Right Text */}
            <div className="space-y-4 order-1 lg:order-2">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                SETTLE UP
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Pay your way.<br />
                Keep everyone in sync.
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Clear your share via Bank Transfer, Cash, or mobile payment. SmartSplit keeps an immutable audit log so no one ever asks "did you send it?".
              </p>
              <div>
                <Link
                  to="/history"
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1"
                >
                  <span>How settlements work</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 7 — VISIBILITY / ANALYTICS
          "See the bigger picture."
          ======================================================== */}
      <section className="py-16 md:py-24 border-b border-slate-100 bg-[#FAFAFE]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Text */}
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                VISIBILITY
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                See the bigger picture.
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Understand where group spending goes. Track categories, monitor budgets, and make every future getaway easier to manage.
              </p>
              <div>
                <Link
                  to="/dashboard"
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1"
                >
                  <span>Explore trip analytics</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Card: Category Breakdown */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7 shadow-sm space-y-4 max-w-md mx-auto lg:mx-0 lg:ml-auto w-full">
              <span className="text-xs font-bold text-slate-900 block">
                Weekend in Ella · Rs. 42,500
              </span>

              {/* Progress bars */}
              <div className="space-y-3 text-xs">
                <div>
                  <div className="flex justify-between text-slate-600 mb-1">
                    <span>Accommodation · 45%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full bg-[#4338CA] rounded-full w-[45%]"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-slate-600 mb-1">
                    <span>Food & Dining · 35%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full bg-[#6366F1] rounded-full w-[35%]"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-slate-600 mb-1">
                    <span>Transport · 20%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full bg-indigo-300 rounded-full w-[20%]"></div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 8 — REAL SCENARIOS
          "For the people you do life with."
          ======================================================== */}
      <section className="py-16 md:py-24 border-b border-slate-100 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="text-left space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              REAL SCENARIOS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              For the people you do life with.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: Weekend in Ella */}
            <div className="rounded-2xl border border-slate-200/80 overflow-hidden bg-white shadow-2xs hover:shadow-md transition-shadow">
              <div className="h-44 overflow-hidden bg-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=800&auto=format&fit=crop&q=80"
                  alt="Weekend in Ella"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 space-y-1">
                <h3 className="text-sm font-bold text-slate-900">Weekend in Ella</h3>
                <p className="text-xs text-slate-500">4 friends · 3 days</p>
              </div>
            </div>

            {/* Card 2: Apartment Expenses */}
            <div className="rounded-2xl border border-slate-200/80 overflow-hidden bg-white shadow-2xs hover:shadow-md transition-shadow">
              <div className="h-44 overflow-hidden bg-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop&q=80"
                  alt="Apartment Expenses"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 space-y-1">
                <h3 className="text-sm font-bold text-slate-900">Apartment Expenses</h3>
                <p className="text-xs text-slate-500">3 roommates · Ongoing</p>
              </div>
            </div>

            {/* Card 3: Birthday Dinner */}
            <div className="rounded-2xl border border-slate-200/80 overflow-hidden bg-white shadow-2xs hover:shadow-md transition-shadow">
              <div className="h-44 overflow-hidden bg-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80"
                  alt="Birthday Dinner"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 space-y-1">
                <h3 className="text-sm font-bold text-slate-900">Birthday Dinner</h3>
                <p className="text-xs text-slate-500">6 friends · 1 night</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================
          SECTION 9 — PRIVACY FIRST
          "Shared with your group. Not the world."
          ======================================================== */}
      <section className="py-16 md:py-24 border-b border-slate-100 bg-[#FAFAFE]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Text */}
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                PRIVACY FIRST
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Shared with your group.<br />
                Not the world.
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Your financial data belongs to you and your group members. No ads, no data selling, no public profiles. Complete cryptographic confidentiality.
              </p>
              <div>
                <a
                  href="#privacy"
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1"
                >
                  <span>Read our privacy policy</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right Card: Privacy & Security */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7 shadow-sm space-y-4 max-w-md mx-auto lg:mx-0 lg:ml-auto w-full">
              <span className="text-xs font-bold text-slate-900 block">
                Privacy & Security
              </span>

              <div className="space-y-3 text-xs text-slate-600">
                <div>
                  <strong className="text-slate-800 block">End-to-end group isolation</strong>
                  <span>Only invited members can view receipt details.</span>
                </div>
                <div>
                  <strong className="text-slate-800 block">Zero third-party trackers</strong>
                  <span>We don't sell your receipts or personal financial information.</span>
                </div>
                <div>
                  <strong className="text-slate-800 block">Decentralized architecture</strong>
                  <span>Every edit and settlement produces an immutable group audit trail.</span>
                </div>
              </div>

              <div className="pt-2">
                <span className="text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full inline-block">
                  100% Private · Zero Trackers
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          BOTTOM HERO CTA BANNER
          "More memories. Less mental math."
          ======================================================== */}
      <section className="py-20 bg-[#281c74] text-white text-center select-none">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            More memories. Less mental math.
          </h2>
          <p className="text-sm sm:text-base text-indigo-200">
            Split your next trip or dinner in under 60 seconds.
          </p>
          <div className="pt-4">
            <Link
              to="/signup"
              className="inline-block px-7 py-3 rounded-xl bg-white text-slate-900 font-bold text-sm shadow-md hover:bg-slate-100 transition-colors"
            >
              Start Splitting
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

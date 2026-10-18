import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Play,
  Camera,
  Layers,
  Scale,
  ShieldCheck,
  TrendingUp,
  Receipt,
  Users,
  Clock,
  ChevronRight
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden bg-gradient-to-b from-white via-indigo-50/20 to-slate-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column: Value Prop & CTA */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold tracking-wide uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                THE NEW WAY TO SPLIT EXPENSES
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
                Stop doing the math.<br />
                <span className="text-slate-900">Start enjoying the moment.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed">
                SmartSplit turns messy shared expenses into simple, fair, and transparent settlements with instant OCR receipt scanning.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/signup"
                  className="btn-primary w-full sm:w-auto text-base !py-3.5 !px-8 shadow-indigo-600/25"
                >
                  <span>Start Splitting</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Link>

                <a
                  href="#how-it-works"
                  className="btn-secondary w-full sm:w-auto text-base !py-3.5 !px-6"
                >
                  <Play className="w-4 h-4 text-indigo-600 fill-indigo-600" />
                  <span>See how it works</span>
                </a>
              </div>

              {/* Trust Microcopy */}
              <div className="flex items-center justify-center lg:justify-start gap-2 text-xs font-medium text-slate-500 pt-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>No credit card required • Free for groups • Instant setup</span>
              </div>
            </div>

            {/* Right Column: Hero Preview Widget Card */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Decorative glow */}
                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-sky-500 rounded-3xl blur-xl opacity-20 -z-10"></div>

                {/* Main Card */}
                <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xl p-6 sm:p-7 space-y-6">
                  {/* Card Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center">
                        <Layers className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-bold text-slate-900 tracking-tight">smartsplit</span>
                    </div>
                    <span className="badge-pill badge-indigo">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse"></span> Active Session
                    </span>
                  </div>

                  {/* Greeting */}
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900">
                      Good afternoon, Chinthani 👋
                    </h3>
                    <p className="text-xs text-slate-500">Your weekend trip balance is up to date</p>
                  </div>

                  {/* Balance Pills */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-100">
                      <div className="text-[11px] font-semibold text-emerald-800">You are owed</div>
                      <div className="text-xl font-extrabold text-emerald-600 tracking-tight mt-0.5">
                        +Rs. 7,500
                      </div>
                      <div className="text-[10px] text-emerald-700 font-medium mt-1">From 2 members</div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-rose-50/70 border border-rose-100">
                      <div className="text-[11px] font-semibold text-rose-800">You owe</div>
                      <div className="text-xl font-extrabold text-rose-600 tracking-tight mt-0.5">
                        -Rs. 2,850
                      </div>
                      <div className="text-[10px] text-rose-700 font-medium mt-1">To Daham Bandara</div>
                    </div>
                  </div>

                  {/* Trip Activity Box */}
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-800">Recent activity: Ella Trip</span>
                      <span className="text-[10px] font-semibold text-slate-500">LKR 42,500</span>
                    </div>

                    <div className="text-[11px] text-slate-500 font-medium">
                      Weekend in Ella • 4 members
                    </div>

                    {/* Member Avatars with share */}
                    <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                      <div className="p-2 rounded-lg bg-white border border-slate-200/60 shadow-xs">
                        <div className="text-[11px] font-bold text-slate-800 truncate">Chinthani</div>
                        <div className="text-[11px] font-extrabold text-indigo-600 mt-0.5">Rs. 4,050</div>
                      </div>
                      <div className="p-2 rounded-lg bg-white border border-slate-200/60 shadow-xs">
                        <div className="text-[11px] font-bold text-slate-800 truncate">Kayoothini</div>
                        <div className="text-[11px] font-extrabold text-slate-700 mt-0.5">Rs. 3,750</div>
                      </div>
                      <div className="p-2 rounded-lg bg-white border border-slate-200/60 shadow-xs">
                        <div className="text-[11px] font-bold text-slate-800 truncate">Ashan</div>
                        <div className="text-[11px] font-extrabold text-slate-700 mt-0.5">Rs. 4,200</div>
                      </div>
                    </div>

                    <Link
                      to="/receipt/upload"
                      className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-emerald-100/60 text-emerald-800 hover:bg-emerald-100 text-xs font-bold transition-colors"
                    >
                      <span>+ Add an expense (Scan Receipt)</span>
                    </Link>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3 pt-1">
                    <Link
                      to="/dashboard"
                      className="btn-primary flex-1 !py-2.5 text-xs font-bold"
                    >
                      View Details
                    </Link>
                    <Link
                      to="/settlement/smart"
                      className="btn-secondary flex-1 !py-2.5 text-xs font-bold"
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

      {/* FEATURE PILLS STRIP */}
      <section className="border-y border-slate-200 bg-white py-5">
        <div className="container-custom">
          <div className="flex flex-wrap items-center justify-center lg:justify-between gap-6 text-xs sm:text-sm font-semibold text-slate-600">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-indigo-600" /> OCR Receipt Scanner
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-indigo-600" /> Smart Settlement (Fewer Debts)
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-indigo-600" /> Sri Lanka LKR Default
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-indigo-600" /> Exact Itemized Splits
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-indigo-600" /> Offline Settlement Proof
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 1: THE PROBLEM */}
      <section id="features" className="py-20 bg-slate-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold tracking-wider uppercase text-indigo-600">THE PROBLEM</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Great company.<br />Awkward calculations.
              </h2>
              <p className="text-slate-600 leading-relaxed font-normal">
                Who paid for the taxi? Why is a salad share Rs. 1,450 when you only had coffee? Stop the group chat anxiety before it ruins memories.
              </p>
              <div className="pt-2">
                <Link to="/signup" className="inline-flex items-center gap-2 text-indigo-600 font-bold hover:text-indigo-700">
                  <span>Explore all features</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-card space-y-4">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-amber-500" />
                  <span className="text-sm font-bold text-slate-800">Why do we wait?</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  The average group delay is <span className="font-bold text-slate-900">14 days</span> before settling group vacation costs. The math gets messy, receipts fade, and friends forget.
                </p>
                <div className="p-3.5 rounded-xl bg-indigo-50 border border-indigo-100 text-xs font-medium text-indigo-900 flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>We solve this in seconds: Snap the receipt, tap friends who ordered, and let Smart Settlement clear debts with minimal transfers.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: HOW IT WORKS (3 STEPS) */}
      <section id="how-it-works" className="py-20 bg-white border-t border-slate-200">
        <div className="container-custom space-y-14">
          <div className="text-center max-w-xl mx-auto space-y-3">
            <span className="text-xs font-bold tracking-wider uppercase text-indigo-600">HOW IT WORKS</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Three steps. Zero guesswork.
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              From paper receipt to settled balances in under two minutes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 01 */}
            <div className="p-7 rounded-2xl bg-slate-50 border border-slate-200 shadow-xs space-y-4 hover:border-indigo-300 transition-colors">
              <div className="text-3xl font-extrabold text-indigo-600">01</div>
              <h3 className="text-lg font-bold text-slate-900">Capture it</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Snap a photo of any receipt with our smart OCR. Crumpled paper, phone screens, or restaurant bills are parsed accurately.
              </p>
            </div>

            {/* Step 02 */}
            <div className="p-7 rounded-2xl bg-slate-50 border border-slate-200 shadow-xs space-y-4 hover:border-indigo-300 transition-colors">
              <div className="text-3xl font-extrabold text-indigo-600">02</div>
              <h3 className="text-lg font-bold text-slate-900">Split it</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Assign items to whoever enjoyed them in a couple taps. Tax and service charges are calculated automatically.
              </p>
            </div>

            {/* Step 03 */}
            <div className="p-7 rounded-2xl bg-slate-50 border border-slate-200 shadow-xs space-y-4 hover:border-indigo-300 transition-colors">
              <div className="text-3xl font-extrabold text-indigo-600">03</div>
              <h3 className="text-lg font-bold text-slate-900">Settle it</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Our smart settlement algorithm simplifies tangled debts. Cut 7 back-and-forth bank transfers down to just 2 or 3 direct payments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: SMART OCR SCANNER */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-4 order-2 lg:order-1">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between pb-2 border-b border-dashed border-slate-300">
                  <span className="font-bold text-slate-900">Ceylon Bites - Ella Resto</span>
                  <span className="text-slate-400">#4910</span>
                </div>
                <div className="space-y-1.5 py-1 text-slate-700">
                  <div className="flex justify-between">
                    <span>1x Margherita Pizza</span>
                    <span className="font-semibold">Rs. 1,800</span>
                  </div>
                  <div className="flex justify-between">
                    <span>2x Ginger Beer</span>
                    <span className="font-semibold">Rs. 900</span>
                  </div>
                  <div className="flex justify-between">
                    <span>1x Lava Cake</span>
                    <span className="font-semibold">Rs. 1,450</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Service Charge & Tax</span>
                    <span className="font-semibold">Rs. 500</span>
                  </div>
                </div>
                <div className="pt-2 border-t border-dashed border-slate-300 flex justify-between font-bold text-slate-900 text-sm">
                  <span>Detected Subtotal</span>
                  <span className="text-indigo-600">Rs. 4,650</span>
                </div>
                <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-800 font-sans text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>99.4% Accuracy detected • Parsed 4 items in 1.2s</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4 order-1 lg:order-2">
              <span className="text-xs font-bold tracking-wider uppercase text-indigo-600">SMART OCR SCANNER</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Your receipt,<br />without the retyping.
              </h2>
              <p className="text-slate-600 leading-relaxed font-normal">
                Extract items, tax and totals from any invoice. Handle crumpled paper, poor restaurant lighting, and handwritten totals without lifting a finger.
              </p>
              <div className="pt-2">
                <Link to="/receipt/upload" className="inline-flex items-center gap-2 text-indigo-600 font-bold hover:text-indigo-700">
                  <span>See how the scanner works</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 4: ITEMIZED SPLITTING */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold tracking-wider uppercase text-indigo-600">ITEMIZED SPLITTING</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Share the pizza.<br />Not someone else's coffee.
              </h2>
              <p className="text-slate-600 leading-relaxed font-normal">
                Split by exact items, not just equal cuts. Because everyone should pay for what they actually ordered, without breaking out a complicated spreadsheet.
              </p>
              <div className="pt-2">
                <Link to="/signup" className="inline-flex items-center gap-2 text-indigo-600 font-bold hover:text-indigo-700">
                  <span>Try itemized split demo</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-card space-y-3">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Who ordered what?</div>
                <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-slate-900">Margherita Pizza (Rs. 1,800)</div>
                    <div className="text-[11px] text-slate-500">Split between 2 people</div>
                  </div>
                  <div className="flex gap-1.5">
                    <span className="badge-pill badge-indigo text-[10px]">Chinthani: Rs. 900</span>
                    <span className="badge-pill badge-indigo text-[10px]">Kayoothini: Rs. 900</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-slate-900">Lava Cake (Rs. 1,450)</div>
                    <div className="text-[11px] text-slate-500">Single person order</div>
                  </div>
                  <span className="badge-pill badge-amber text-[10px]">Ashan: Rs. 1,450</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 5: DEBT SIMPLIFICATION */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-3">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800">Smart Settlement Algorithm</span>
                  <span className="badge-pill badge-success text-[10px]">7 obligations cut to 3</span>
                </div>
                <div className="space-y-2 pt-2 text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex justify-between items-center">
                    <span className="font-semibold text-slate-700">Kayoothini → Chinthani</span>
                    <span className="font-extrabold text-indigo-600">Rs. 2,500</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex justify-between items-center">
                    <span className="font-semibold text-slate-700">Ashan → Chinthani</span>
                    <span className="font-extrabold text-indigo-600">Rs. 4,200</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex justify-between items-center">
                    <span className="font-semibold text-slate-700">Daham → Chinthani</span>
                    <span className="font-extrabold text-indigo-600">Rs. 800</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold tracking-wider uppercase text-indigo-600">DEBT SIMPLIFICATION</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Less back-and-forth.<br />The same fair outcome.
              </h2>
              <p className="text-slate-600 leading-relaxed font-normal">
                SmartSplit rewires outstanding debt without changing anyone's net balance. Transforming chaotic debt webs into a clean, minimal chain of transactions.
              </p>
              <div className="pt-2">
                <Link to="/settlement/smart" className="inline-flex items-center gap-2 text-indigo-600 font-bold hover:text-indigo-700">
                  <span>Explore smart settlement</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 6: REAL SCENARIOS */}
      <section id="scenarios" className="py-20 bg-white border-t border-slate-200">
        <div className="container-custom space-y-12">
          <div className="text-center max-w-xl mx-auto space-y-3">
            <span className="text-xs font-bold tracking-wider uppercase text-indigo-600">REAL SCENARIOS</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              For the people you do life with.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white group hover:shadow-card transition-shadow">
              <img
                src="https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=600&auto=format&fit=crop&q=80"
                alt="Weekend in Ella"
                className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="p-5">
                <h3 className="font-bold text-slate-900 text-base">Weekend in Ella</h3>
                <p className="text-xs text-slate-500 mt-1">4 friends • 14 expenses</p>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white group hover:shadow-card transition-shadow">
              <img
                src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&auto=format&fit=crop&q=80"
                alt="Apartment Expenses"
                className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="p-5">
                <h3 className="font-bold text-slate-900 text-base">Apartment Expenses</h3>
                <p className="text-xs text-slate-500 mt-1">Roommates • Monthly rent & bills</p>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white group hover:shadow-card transition-shadow">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&auto=format&fit=crop&q=80"
                alt="Birthday Dinner"
                className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="p-5">
                <h3 className="font-bold text-slate-900 text-base">Birthday Dinner</h3>
                <p className="text-xs text-slate-500 mt-1">8 friends • Custom item split</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: SECURITY */}
      <section id="security" className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold tracking-wider uppercase text-indigo-600">SECURITY</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Shared with your group.<br />Not the world.
              </h2>
              <p className="text-slate-600 leading-relaxed font-normal">
                End-to-end privacy for your group's financial transactions and receipts. No third-party data sharing, no ads, no trackers. Your financial life stays yours.
              </p>
              <div className="pt-2">
                <Link to="/signup" className="inline-flex items-center gap-2 text-indigo-600 font-bold hover:text-indigo-700">
                  <span>Read our privacy pledge</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card space-y-3.5">
                <div className="flex items-center gap-2.5 text-slate-900 font-bold text-sm">
                  <ShieldCheck className="w-5 h-5 text-indigo-600" />
                  <span>Privacy-first architecture</span>
                </div>
                <ul className="space-y-2 text-xs text-slate-600">
                  <li className="flex items-center gap-2">✓ No banking credentials or card numbers stored</li>
                  <li className="flex items-center gap-2">✓ Receipt images auto-deleted after 30 days</li>
                  <li className="flex items-center gap-2">✓ Encrypted local storage and private group links</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION BANNER (Dark Royal Indigo Section) */}
      <section className="bg-indigo-950 text-white py-20">
        <div className="container-custom text-center space-y-6 max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            More memories. Less mental math.
          </h2>
          <p className="text-indigo-200 text-sm sm:text-base font-normal">
            Split the cost in seconds. Settle up and move on.
          </p>
          <div className="pt-2">
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 bg-white text-slate-900 hover:bg-slate-100 font-bold text-sm sm:text-base py-3.5 px-8 rounded-full shadow-lg transition-transform hover:scale-105"
            >
              <span>Start Splitting</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

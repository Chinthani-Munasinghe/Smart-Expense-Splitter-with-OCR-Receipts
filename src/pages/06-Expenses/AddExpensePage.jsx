import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AppLayout from '../../components/layout/AppLayout';
import {
  Camera,
  Plus,
  Receipt,
  ArrowRight,
  Sparkles,
  CreditCard,
  DollarSign,
  Calendar,
  FileText
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function AddExpensePage() {
  const navigate = useNavigate();
  const { allMembers, groups, currentGroupId, addExpense } = useApp();

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [payerId, setPayerId] = useState('usr_chinthani');
  const [groupId, setGroupId] = useState(currentGroupId || 'weekend-in-ella');
  const [category, setCategory] = useState('Food & Dining');
  const [paymentMethod, setPaymentMethod] = useState('Credit Card');
  const [date, setDate] = useState('18 Oct 2026');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const categories = [
    'Food & Dining',
    'Transportation',
    'Groceries',
    'Accommodation',
    'Activities',
    'General'
  ];

  const paymentMethods = ['Credit Card', 'Cash', 'Bank Transfer', 'FriMi / Genie'];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please provide an expense title');
      return;
    }
    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      setError('Please provide a valid amount in LKR');
      return;
    }

    const payer = allMembers.find(m => m.id === payerId) || allMembers[0];
    const group = groups.find(g => g.id === groupId) || groups[0];

    const expId = addExpense({
      title: title.trim(),
      amount: Number(amount),
      paidById: payer.id,
      paidByName: payer.name,
      groupId: group.id,
      groupName: group.name,
      category,
      paymentMethod,
      date,
      hasReceipt: false,
      notes: notes.trim(),
      splits: group.members.map(mId => {
        const mem = allMembers.find(m => m.id === mId) || { name: 'Member' };
        return {
          memberId: mId,
          name: mem.shortName,
          amount: Math.round(Number(amount) / group.members.length),
          isPaid: mId === payer.id
        };
      })
    });

    navigate(`/expenses/${expId}`);
  };

  return (
    <AppLayout
      title="Add an Expense"
      subtitle="Record an expense manually or snap a receipt using Smart OCR"
      showActions={false}
    >
      <div className="max-w-2xl mx-auto space-y-6">
        
        {/* PROMINENT OCR FAST-TRACK HERO CARD */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 relative overflow-hidden group">
          <div className="space-y-1.5 z-10">
            <span className="badge-pill bg-white/20 text-white border border-white/30 text-[10px]">
              <Sparkles className="w-3 h-3 text-amber-300" /> RECOMMENDED
            </span>
            <h3 className="text-xl font-extrabold tracking-tight">
              Have a paper or digital receipt?
            </h3>
            <p className="text-xs text-indigo-100 max-w-sm">
              Use Smart OCR to auto-extract items, taxes, and assign exact dishes to friends in seconds.
            </p>
          </div>

          <Link
            to="/receipt/upload"
            className="btn-secondary !py-3 !px-5 text-xs font-bold text-slate-900 bg-white hover:bg-slate-50 shrink-0 z-10 shadow-lg group-hover:scale-105 transition-transform"
          >
            <Camera className="w-4 h-4 text-indigo-600" />
            <span>Scan Receipt with OCR</span>
          </Link>
        </div>

        {/* OR MANUAL FORM CARD */}
        <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-card space-y-5">
          <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Or Enter Expense Details
            </h4>
            <span className="text-xs text-slate-400">All amounts in LKR</span>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
              {error}
            </div>
          )}

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Expense Description *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => { setTitle(e.target.value); setError(''); }}
              placeholder="e.g. Dinner at Ceylon Bites, TukTuk hire"
              className="input-clean text-sm font-semibold"
            />
          </div>

          {/* Amount & Currency */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Amount (LKR) *
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-xs font-extrabold text-slate-400">
                  Rs.
                </span>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => { setAmount(e.target.value); setError(''); }}
                  placeholder="0.00"
                  className="input-clean pl-10 text-base font-extrabold text-slate-900"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Currency
              </label>
              <div className="input-clean text-sm font-bold bg-slate-100 text-slate-700 cursor-not-allowed">
                LKR
              </div>
            </div>
          </div>

          {/* Who Paid & Group */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Who Paid?
              </label>
              <select
                value={payerId}
                onChange={(e) => setPayerId(e.target.value)}
                className="input-clean text-xs font-semibold cursor-pointer"
              >
                {allMembers.map(m => (
                  <option key={m.id} value={m.id}>
                    {m.name} {m.isCurrentUser ? '(You)' : ''}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Which Group?
              </label>
              <select
                value={groupId}
                onChange={(e) => setGroupId(e.target.value)}
                className="input-clean text-xs font-semibold cursor-pointer"
              >
                {groups.map(g => (
                  <option key={g.id} value={g.id}>
                    {g.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Category Chips */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Category
            </label>
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  type="button"
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    category === cat
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Payment Method & Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Payment Method
              </label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="input-clean text-xs font-semibold cursor-pointer"
              >
                {paymentMethods.map(pm => (
                  <option key={pm} value={pm}>{pm}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Date
              </label>
              <input
                type="text"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="input-clean text-xs font-semibold"
              />
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Notes
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={2}
              placeholder="Add optional notes (e.g. dinner after hike)"
              className="input-clean text-xs"
            />
          </div>

          {/* Action CTAs */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="btn-secondary !py-2.5 !px-5 text-xs font-bold"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="btn-primary !py-2.5 !px-6 text-xs font-bold flex items-center gap-1.5"
            >
              <span>Save Expense</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>

      </div>
    </AppLayout>
  );
}

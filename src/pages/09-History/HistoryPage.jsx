import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  History as HistoryIcon,
  Search,
  Filter,
  Receipt,
  CreditCard,
  PlusCircle,
  Edit3,
  Calendar,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Users,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function HistoryPage() {
  const navigate = useNavigate();
  const { history, activeGroup } = useApp();
  const [filterType, setFilterType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredHistory = history.filter(item => {
    const matchesFilter =
      filterType === 'all' ||
      (filterType === 'settlements' && item.type === 'settlement') ||
      (filterType === 'expenses' && item.type === 'expense_added') ||
      (filterType === 'receipts' && (item.type === 'ocr_verified' || item.type === 'ocr_corrected'));

    const matchesSearch =
      searchQuery === '' ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.reference && item.reference.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesFilter && matchesSearch;
  });

  const getBadgeIcon = (type) => {
    switch (type) {
      case 'settlement':
        return <CheckCircle2 className="w-4 h-4 text-emerald-600" />;
      case 'ocr_verified':
      case 'ocr_corrected':
        return <Receipt className="w-4 h-4 text-indigo-600" />;
      case 'expense_added':
        return <PlusCircle className="w-4 h-4 text-amber-600" />;
      default:
        return <Users className="w-4 h-4 text-blue-600" />;
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-4 sm:space-y-5">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
              Audit & Ledger
            </span>
            <span className="text-xs text-slate-500">Group: {activeGroup.name}</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">
            Activity & History
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            Complete verifiable timeline of all OCR scans, expense splits, corrections, and payments.
          </p>
        </div>

        {/* Quick Action */}
        <button
          onClick={() => navigate('/receipt/upload')}
          className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-2xs flex items-center justify-center gap-2 self-start sm:self-auto transition-colors cursor-pointer"
        >
          <Receipt className="w-4 h-4" />
          <span>Scan New Receipt</span>
        </button>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs p-3 sm:p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        {/* Category Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:pb-0">
          {[
            { id: 'all', label: 'All Activity' },
            { id: 'settlements', label: 'Settlements' },
            { id: 'expenses', label: 'Expenses' },
            { id: 'receipts', label: 'OCR Receipts' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setFilterType(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                filterType === tab.id
                  ? 'bg-indigo-600 text-white shadow-2xs'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-60">
          <Search className="w-4 h-4 text-slate-600 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search activity..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-600"
          />
        </div>
      </div>

      {/* Timeline List */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs divide-y divide-slate-100 overflow-hidden">
        {filteredHistory.length === 0 ? (
          <div className="p-8 text-center text-slate-600">
            <HistoryIcon className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <h3 className="text-xs sm:text-sm font-bold text-slate-800">No matching activities found</h3>
            <p className="text-xs text-slate-600 mt-0.5">Try clearing your search query or switching filters.</p>
          </div>
        ) : (
          filteredHistory.map((item) => (
            <div
              key={item.id}
              className="p-3 sm:p-3.5 hover:bg-slate-50/70 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-start gap-2.5 sm:gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center shrink-0 mt-0.5">
                  {getBadgeIcon(item.type)}
                </div>

                <div className="space-y-0.5">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900">{item.title}</h3>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                      {item.category}
                    </span>
                    {item.status && (
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full ${
                        item.status === 'Settled'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : item.status === 'Verified'
                          ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                          : 'bg-amber-50 text-amber-700'
                      }`}>
                        {item.status}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600">{item.description}</p>
                  <div className="text-[11px] text-slate-600 flex items-center gap-2">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-slate-600" /> {item.date}
                    </span>
                    {item.reference && (
                      <span className="font-mono text-slate-600 font-semibold">
                        Ref: #{item.reference}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {item.amount !== null && (
                <div className="text-right sm:shrink-0 pl-10 sm:pl-0">
                  <div className={`text-sm sm:text-base font-extrabold ${
                    item.type === 'settlement' ? 'text-emerald-600' : 'text-slate-900'
                  }`}>
                    {item.type === 'settlement' ? '✓ ' : ''}
                    LKR {item.amount.toLocaleString()}
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-slate-600">
                    {item.type === 'settlement' ? 'Cleared Payment' : 'Total Expense'}
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Audit Log Guarantee Badge */}
      <div className="p-3 sm:p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between text-xs text-slate-600">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-indigo-600 shrink-0" />
          <span>Every receipt modification, line-item assignment, and settlement is recorded with an immutable timestamp.</span>
        </div>
        <button
          onClick={() => navigate('/dashboard')}
          className="text-xs font-bold text-indigo-600 hover:text-indigo-700 hover:underline flex items-center gap-1 shrink-0 ml-2 cursor-pointer"
        >
          <span>Dashboard</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

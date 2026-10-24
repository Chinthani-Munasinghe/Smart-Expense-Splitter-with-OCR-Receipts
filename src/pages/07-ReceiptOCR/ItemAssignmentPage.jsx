import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  DollarSign,
  UserCheck,
  Check,
  RotateCcw,
  Info
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function ItemAssignmentPage() {
  const navigate = useNavigate();
  const {
    correctedItems,
    itemAssignments,
    toggleItemMember,
    allMembers,
    activeGroup,
    calculatedSplit
  } = useApp();

  const groupMembers = allMembers.filter(m => activeGroup.members.includes(m.id));

  // Quick preset: Split All Equally
  const handleSplitEqually = () => {
    correctedItems.forEach(item => {
      groupMembers.forEach(m => {
        if (!itemAssignments[item.id]?.includes(m.id)) {
          toggleItemMember(item.id, m.id);
        }
      });
    });
  };

  const totalAssignedItems = correctedItems.filter(
    item => (itemAssignments[item.id]?.length || 0) > 0
  ).length;

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* 1. Top Navigation & Breadcrumbs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <button
            onClick={() => navigate('/receipt/corrected-review')}
            className="inline-flex items-center text-xs font-semibold text-slate-500 hover:text-slate-800 mb-1 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Back to Receipt Verification
          </button>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
              Step 4 of 5 · Assignment
            </span>
            <span className="text-xs text-slate-500">Group: {activeGroup.name}</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-tight mt-0.5">
            Assign Items to Group Members
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Tap members who shared each dish. SmartSplit automatically calculates split totals.
          </p>
        </div>

        {/* Quick actions */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={handleSplitEqually}
            className="px-3 py-1.5 text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-xl border border-indigo-200 transition-colors flex items-center gap-1.5 cursor-pointer shadow-2xs"
          >
            <Users className="w-3.5 h-3.5" />
            <span>Split All Equally</span>
          </button>
        </div>
      </div>

      {/* 2. Live Running Shares Bar */}
      <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-slate-200/90 shadow-2xs">
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Live Member Shares ({totalAssignedItems}/{correctedItems.length} items allocated)
            </span>
          </div>
          <span className="text-xs font-semibold text-slate-500">
            Total Items: <strong className="text-slate-900 font-bold">LKR {calculatedSplit.itemsSubtotal.toLocaleString()}</strong>
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {calculatedSplit.memberTotals.map(({ member, itemShare, total }) => (
            <div
              key={member.id}
              className="p-2.5 rounded-xl bg-slate-50/80 border border-slate-200/80 hover:bg-white hover:border-indigo-200 transition-all"
            >
              <div className="flex items-center gap-1.5 mb-1">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-5 h-5 rounded-full object-cover ring-1 ring-slate-200"
                />
                <span className="text-xs font-bold text-slate-800 truncate">
                  {member.name}
                </span>
              </div>
              <div className="text-sm font-extrabold text-slate-900 tracking-tight">
                LKR {itemShare.toLocaleString()}
              </div>
              <div className="text-[10px] text-slate-500">
                + tax: <span className="font-semibold text-slate-700">LKR {total.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Items List for Assignment */}
      <div className="space-y-3">
        {correctedItems.map((item, index) => {
          const assigned = itemAssignments[item.id] || [];
          const isAssigned = assigned.length > 0;
          const sharePerPerson = isAssigned ? Math.round(item.price / assigned.length) : item.price;

          return (
            <div
              key={item.id}
              className={`bg-white rounded-2xl p-3.5 sm:p-4 border transition-all shadow-2xs ${
                isAssigned
                  ? 'border-slate-200/90 hover:border-indigo-200'
                  : 'border-amber-300 bg-amber-50/20'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2.5 border-b border-slate-100">
                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center font-bold text-indigo-700 text-xs shrink-0 mt-0.5">
                    0{index + 1}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-sm font-bold text-slate-900">{item.name}</h2>
                      <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded-full">
                        Qty: {item.quantity || item.qty || 1}
                      </span>
                      {item.isUserAdded && (
                        <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">
                          Added by You
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      {isAssigned ? (
                        <span>
                          Shared by <strong className="text-indigo-700">{assigned.length} member{assigned.length > 1 ? 's' : ''}</strong> ·{' '}
                          <strong className="text-slate-800">LKR {sharePerPerson.toLocaleString()}</strong> each
                        </span>
                      ) : (
                        <span className="text-amber-700 font-medium">
                          ⚠️ Not assigned to anyone yet
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <div className="text-base font-extrabold text-slate-900">
                    LKR {item.price.toLocaleString()}
                  </div>
                  <div className="text-[10px] text-slate-400">Total item price</div>
                </div>
              </div>

              {/* Member Selection Chips */}
              <div className="pt-2.5">
                <div className="text-[11px] font-semibold text-slate-600 mb-2">
                  Select who shared this item:
                </div>
                <div className="flex flex-wrap gap-2">
                  {groupMembers.map(member => {
                    const isSelected = assigned.includes(member.id);
                    return (
                      <button
                        key={member.id}
                        type="button"
                        onClick={() => toggleItemMember(item.id, member.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#4338CA] text-white shadow-xs ring-2 ring-[#4338CA]/30'
                            : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700 border border-slate-200/80'
                        }`}
                      >
                        <img
                          src={member.avatar}
                          alt={member.name}
                          className="w-4 h-4 rounded-full object-cover ring-1 ring-white"
                        />
                        <span>{member.name}</span>
                        {isSelected && (
                          <Check className="w-3.5 h-3.5 ml-0.5 text-white stroke-[2.5]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tax & Service Notice Banner */}
      <div className="p-3 rounded-xl bg-indigo-50/70 border border-indigo-100 flex items-start gap-2.5 text-xs">
        <Info className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
        <div className="text-slate-700 leading-relaxed text-[11px]">
          <strong className="text-indigo-900">Tax & Service Charge: </strong>
          The 10% charge of <strong>LKR {calculatedSplit.taxAmount.toLocaleString()}</strong> is split proportionally based on each member's dish orders.
        </div>
      </div>

      {/* Action Footer */}
      <div className="flex items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={() => navigate('/receipt/corrected-review')}
          className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-colors text-xs cursor-pointer shadow-2xs"
        >
          Back to Verification
        </button>

        <button
          type="button"
          onClick={() => navigate('/receipt/split-summary')}
          className="px-5 py-2.5 rounded-xl bg-[#4338CA] hover:bg-[#3730A3] active:bg-[#2F278A] text-white text-xs sm:text-sm font-bold shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Continue to Split Summary</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

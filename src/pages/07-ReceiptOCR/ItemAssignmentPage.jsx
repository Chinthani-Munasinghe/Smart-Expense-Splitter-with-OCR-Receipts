import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Info,
  DollarSign,
  UserCheck,
  Check,
  RotateCcw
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
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Top Navigation & Breadcrumbs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <button
            onClick={() => navigate('/receipt/corrected-review')}
            className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-slate-800 mb-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to Receipt Verification
          </button>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
              Step 4 of 5 · Assignment
            </span>
            <span className="text-xs text-slate-500">Group: {activeGroup.name}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Assign Items to Group Members
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Tap members who shared each dish. SmartSplit automatically splits item totals fairly.
          </p>
        </div>

        {/* Quick actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleSplitEqually}
            className="px-3.5 py-2 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg border border-indigo-200 transition-colors flex items-center gap-1.5"
          >
            <Users className="w-3.5 h-3.5" /> Split All Equally
          </button>
        </div>
      </div>

      {/* Live Running Shares Bar (Sticky Header Style) */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
              Live Member Shares ({totalAssignedItems}/{correctedItems.length} items allocated)
            </span>
          </div>
          <span className="text-xs font-semibold text-slate-500">
            Total Items: <strong className="text-slate-900 font-bold">LKR {calculatedSplit.itemsSubtotal.toLocaleString()}</strong>
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {calculatedSplit.memberTotals.map(({ member, itemShare, total }) => (
            <div
              key={member.id}
              className="p-3 rounded-xl bg-slate-50/80 border border-slate-200/60 hover:bg-white hover:border-indigo-200 hover:shadow-xs transition-all"
            >
              <div className="flex items-center gap-2 mb-1.5">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-6 h-6 rounded-full object-cover ring-1 ring-slate-200"
                />
                <span className="text-xs font-bold text-slate-800 truncate">
                  {member.name}
                </span>
              </div>
              <div className="text-base font-extrabold text-slate-900 tracking-tight">
                LKR {itemShare.toLocaleString()}
              </div>
              <div className="text-[11px] text-slate-600">
                + tax: <span className="font-semibold text-slate-700">LKR {total.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Items List for Assignment */}
      <div className="space-y-4">
        {correctedItems.map((item, index) => {
          const assigned = itemAssignments[item.id] || [];
          const isAssigned = assigned.length > 0;
          const sharePerPerson = isAssigned ? Math.round(item.price / assigned.length) : item.price;

          return (
            <div
              key={item.id}
              className={`bg-white rounded-2xl p-5 border transition-all ${
                isAssigned
                  ? 'border-slate-200 shadow-xs hover:border-indigo-200'
                  : 'border-amber-300 bg-amber-50/20 shadow-xs'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center font-bold text-indigo-700 text-xs shrink-0 mt-0.5">
                    0{index + 1}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-slate-900">{item.name}</h3>
                      <span className="text-[11px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full">
                        Qty: {item.quantity}
                      </span>
                      {item.isUserAdded && (
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">
                          Added by You
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-600 mt-0.5">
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

                <div className="text-right">
                  <div className="text-lg font-extrabold text-slate-900">
                    LKR {item.price.toLocaleString()}
                  </div>
                  <div className="text-xs text-slate-600">Total item price</div>
                </div>
              </div>

              {/* Member Selection Chips */}
              <div className="pt-4">
                <div className="text-xs font-semibold text-slate-600 mb-2.5">
                  Select who shared this item:
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {groupMembers.map(member => {
                    const isSelected = assigned.includes(member.id);
                    return (
                      <button
                        key={member.id}
                        type="button"
                        onClick={() => toggleItemMember(item.id, member.id)}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                          isSelected
                            ? 'bg-indigo-600 text-white shadow-xs ring-2 ring-indigo-600 ring-offset-1'
                            : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700 border border-slate-200/80'
                        }`}
                      >
                        <img
                          src={member.avatar}
                          alt={member.name}
                          className="w-5 h-5 rounded-full object-cover ring-1 ring-white"
                        />
                        <span>{member.name}</span>
                        {isSelected ? (
                          <Check className="w-3.5 h-3.5 ml-0.5 text-white stroke-[2.5]" />
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tax & Service Note */}
      <div className="p-4 rounded-xl bg-indigo-50/60 border border-indigo-100/80 flex items-start gap-3">
        <Info className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
        <div className="text-xs text-indigo-900 leading-relaxed">
          <strong>Tax & Service Charge Notice:</strong> A 10% tax/service charge of{' '}
          <strong>LKR {calculatedSplit.taxAmount.toLocaleString()}</strong> is split equally among all{' '}
          {groupMembers.length} members (LKR{' '}
          {Math.round(calculatedSplit.taxAmount / groupMembers.length).toLocaleString()} each) in the final split calculation.
        </div>
      </div>

      {/* Action Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-200">
        <button
          type="button"
          onClick={() => navigate('/receipt/corrected-review')}
          className="w-full sm:w-auto px-5 py-3 rounded-xl border border-slate-300 text-slate-700 font-bold hover:bg-slate-50 transition-colors text-center"
        >
          Back to Verification
        </button>

        <button
          type="button"
          onClick={() => navigate('/receipt/split-summary')}
          className="w-full sm:w-auto px-7 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 text-center"
        >
          <span>Continue to Split Summary</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

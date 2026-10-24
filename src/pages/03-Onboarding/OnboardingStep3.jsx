import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pencil, ChevronDown, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import OnboardingLayout from '../../components/onboarding/OnboardingLayout';

export default function OnboardingStep3() {
  const navigate = useNavigate();
  const { setOnboardingData, setCurrentGroupId } = useApp();

  const [groupName, setGroupName] = useState('Weekend in Ella');
  const [groupType, setGroupType] = useState('Travel');
  const [currency, setCurrency] = useState('LKR');
  const [memberEmail, setMemberEmail] = useState('kayoothini@example.com');

  const handleCreateGroup = (e) => {
    e.preventDefault();
    setOnboardingData((prev) => ({
      ...prev,
      groupName,
      groupCategory: groupType,
      currency,
      members: ['Chinthani (You)', 'Kayoothini', 'Ashan', 'Daham']
    }));

    setCurrentGroupId('weekend-in-ella');
    navigate('/dashboard');
  };

  return (
    <OnboardingLayout
      step={3}
      title="Create your first group"
      subtitle="Give your shared expenses a home. You can invite more people later."
      footerNote="You can skip this and create a group later."
    >
      <form onSubmit={handleCreateGroup} className="space-y-3 sm:space-y-3.5">
        {/* GROUP NAME */}
        <div className="relative rounded-xl border border-slate-200 px-3.5 py-2 sm:py-2.5 bg-white flex items-center justify-between shadow-2xs">
          <div className="w-full">
            <label className="block text-[11px] font-medium text-slate-400 select-none">
              Group name
            </label>
            <input
              type="text"
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
              className="w-full text-sm font-semibold text-slate-900 bg-transparent outline-none pt-0.5"
              placeholder="e.g. Weekend in Ella"
              required
            />
          </div>
          <Pencil className="w-4 h-4 text-slate-400 shrink-0 ml-2" />
        </div>

        {/* ROW: GROUP TYPE & CURRENCY DROPDOWNS */}
        <div className="grid grid-cols-2 gap-3">
          {/* Group Type Dropdown */}
          <div className="relative rounded-xl border border-slate-200 px-3.5 py-2 sm:py-2.5 bg-white flex items-center justify-between shadow-2xs">
            <div className="w-full">
              <label className="block text-[11px] font-medium text-slate-400 select-none">
                Group type
              </label>
              <select
                value={groupType}
                onChange={(e) => setGroupType(e.target.value)}
                className="w-full text-sm font-semibold text-slate-900 bg-transparent outline-none pt-0.5 appearance-none cursor-pointer"
              >
                <option value="Travel">Travel</option>
                <option value="Living">Living</option>
                <option value="Dining">Dining</option>
                <option value="Events">Events</option>
              </select>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 ml-1 pointer-events-none" />
          </div>

          {/* Currency Dropdown */}
          <div className="relative rounded-xl border border-slate-200 px-3.5 py-2 sm:py-2.5 bg-white flex items-center justify-between shadow-2xs">
            <div className="w-full">
              <label className="block text-[11px] font-medium text-slate-400 select-none">
                Currency
              </label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full text-sm font-semibold text-slate-900 bg-transparent outline-none pt-0.5 appearance-none cursor-pointer"
              >
                <option value="LKR">LKR</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
              </select>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 ml-1 pointer-events-none" />
          </div>
        </div>

        {/* ADD MEMBERS INPUT */}
        <div className="rounded-xl border border-slate-200 px-3.5 py-2 sm:py-2.5 bg-white shadow-2xs">
          <div className="flex items-center justify-between">
            <div className="w-full">
              <label className="block text-[11px] font-medium text-slate-400 select-none">
                Add members
              </label>
              <input
                type="text"
                value={memberEmail}
                onChange={(e) => setMemberEmail(e.target.value)}
                className="w-full text-sm font-semibold text-slate-900 bg-transparent outline-none pt-0.5"
                placeholder="name@example.com"
              />
            </div>
            <Pencil className="w-4 h-4 text-slate-400 shrink-0 ml-2" />
          </div>
          <p className="text-[11px] text-slate-400 mt-0.5 select-none">
            Invitations are sent when you create the group.
          </p>
        </div>

        {/* MEMBER AVATARS & NAMES PREVIEW ROW */}
        <div className="flex items-center gap-2 pt-0.5">
          <div className="flex items-center gap-1.5">
            <div className="w-6 h-6 rounded-full bg-[#EDE9FE] text-[#4338CA] font-bold text-xs flex items-center justify-center">
              C
            </div>
            <div className="w-6 h-6 rounded-full bg-[#EDE9FE] text-[#4338CA] font-bold text-xs flex items-center justify-center">
              K
            </div>
            <div className="w-6 h-6 rounded-full bg-[#EDE9FE] text-[#4338CA] font-bold text-xs flex items-center justify-center">
              A
            </div>
            <div className="w-6 h-6 rounded-full bg-[#EDE9FE] text-[#4338CA] font-bold text-xs flex items-center justify-center">
              D
            </div>
          </div>
          <span className="text-xs text-slate-600 font-medium ml-1 truncate">
            Chinthani, Kayoothini, Ashan & Daham
          </span>
        </div>

        {/* ACTION BUTTONS ROW */}
        <div className="flex items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate('/onboarding/2')}
            className="px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-sm transition-all cursor-pointer"
          >
            Back
          </button>

          <button
            type="submit"
            className="flex-1 py-2.5 sm:py-3 rounded-xl bg-[#4338CA] hover:bg-[#3730A3] active:bg-[#2F278A] text-white font-bold text-sm shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
            <span>Create Group & Continue</span>
          </button>
        </div>
      </form>
    </OnboardingLayout>
  );
}

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Upload,
  Pencil,
  ChevronDown,
  Info,
  MoreHorizontal,
  Check,
  ArrowDownLeft,
  X,
  Plus
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function CreateGroupPage() {
  const navigate = useNavigate();
  const { addGroup } = useApp();

  const [name, setName] = useState('Weekend in Ella');
  const [description, setDescription] = useState(
    'A weekend of tea trails, good food and shared memories.'
  );
  const [groupType, setGroupType] = useState('Travel');
  const [currency] = useState('Sri Lankan Rupee (LKR)');
  const [memberEmail, setMemberEmail] = useState('kayoothini@example.com');
  const [invitedMembers, setInvitedMembers] = useState(['K', 'A', 'D']);
  const [image] = useState(
    'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=800&auto=format&fit=crop&q=80'
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newGroupId = addGroup({
      name: name.trim(),
      category: groupType,
      currency: 'LKR',
      description: description.trim(),
      coverImage: image,
      members: ['usr_chinthani', 'usr_kayoothini', 'usr_ashan', 'usr_daham']
    });

    navigate(`/groups/${newGroupId}`);
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* 1. Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Create Group
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Set up a space for clear, shared expenses.
          </p>
        </div>

        <Link
          to="/groups"
          className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold transition-all shadow-2xs flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5 rotate-45" />
          <span>Cancel</span>
        </Link>
      </div>

      {/* 2. Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-start">
        {/* LEFT COLUMN: Group Details Form (~60%) */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-4 sm:p-5 md:p-6 space-y-3.5 sm:space-y-4"
        >
          <span className="text-sm sm:text-base font-bold text-slate-900 block">
            Group details
          </span>

          {/* Group Cover Banner */}
          <div>
            <div className="h-28 sm:h-36 w-full rounded-xl overflow-hidden bg-slate-100 border border-slate-200/80">
              <img
                src={image}
                alt="Group Preview"
                className="w-full h-full object-cover"
              />
            </div>
            <button
              type="button"
              className="mt-2.5 px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-all inline-flex items-center gap-1.5 shadow-2xs cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Upload group image</span>
            </button>
          </div>

          {/* Group Name Input */}
          <div className="p-2.5 sm:p-3 rounded-xl border-2 border-[#4338CA] bg-white transition-all shadow-2xs">
            <label className="text-[10px] font-bold uppercase tracking-wider text-[#4338CA] block">
              Group name
            </label>
            <div className="flex items-center justify-between mt-0.5">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Weekend in Ella"
                className="w-full text-xs sm:text-sm font-semibold text-slate-900 bg-transparent focus:outline-none"
              />
              <Pencil className="w-3.5 h-3.5 text-slate-400 shrink-0 ml-2" />
            </div>
          </div>

          {/* Description Input */}
          <div className="p-2.5 sm:p-3 rounded-xl border border-slate-200 bg-white transition-all shadow-2xs">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Description
            </label>
            <div className="flex items-center justify-between mt-0.5">
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What is this group for?"
                className="w-full text-xs sm:text-sm text-slate-800 bg-transparent focus:outline-none"
              />
              <Pencil className="w-3.5 h-3.5 text-slate-400 shrink-0 ml-2" />
            </div>
          </div>

          {/* Group Type & Currency Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Group Type Dropdown */}
            <div className="p-2.5 sm:p-3 rounded-xl border border-slate-200 bg-white shadow-2xs relative">
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Group type
              </label>
              <div className="flex items-center justify-between mt-0.5">
                <select
                  value={groupType}
                  onChange={(e) => setGroupType(e.target.value)}
                  className="w-full text-xs sm:text-sm text-slate-800 bg-transparent focus:outline-none cursor-pointer appearance-none pr-6"
                >
                  <option value="Travel">Travel</option>
                  <option value="Home & Living">Home & Living</option>
                  <option value="Dining & Outing">Dining & Outing</option>
                  <option value="Project">Project</option>
                  <option value="Other">Other</option>
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 pointer-events-none" />
              </div>
            </div>

            {/* Currency Dropdown */}
            <div className="p-2.5 sm:p-3 rounded-xl border border-slate-200 bg-white shadow-2xs relative">
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Currency
              </label>
              <div className="flex items-center justify-between mt-0.5">
                <select
                  value={currency}
                  disabled
                  className="w-full text-xs sm:text-sm text-slate-800 bg-transparent focus:outline-none cursor-not-allowed appearance-none pr-6"
                >
                  <option value="Sri Lankan Rupee (LKR)">Sri Lankan Rupee (LKR)</option>
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Invite Members Input */}
          <div className="p-2.5 sm:p-3 rounded-xl border border-slate-200 bg-white transition-all shadow-2xs">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Invite members by email
            </label>
            <div className="flex items-center justify-between mt-0.5">
              <input
                type="email"
                value={memberEmail}
                onChange={(e) => setMemberEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full text-xs sm:text-sm text-slate-800 bg-transparent focus:outline-none"
              />
              <Pencil className="w-3.5 h-3.5 text-slate-400 shrink-0 ml-2" />
            </div>
          </div>

          {/* Ready Invitations Pills */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              {invitedMembers.map((initial, i) => (
                <div
                  key={i}
                  className="w-5.5 h-5.5 rounded-full bg-[#EDE9FE] text-[#4338CA] font-bold text-[10px] flex items-center justify-center shadow-2xs"
                >
                  {initial}
                </div>
              ))}
            </div>
            <span className="text-xs text-slate-500 font-medium">
              3 invitations ready
            </span>
          </div>

          {/* One Group Currency Info Banner */}
          <div className="p-3 sm:p-3.5 rounded-xl bg-[#EDE9FE]/70 border border-[#DDD6FE] flex items-start gap-2.5">
            <Info className="w-4 h-4 text-[#4338CA] shrink-0 mt-0.5" />
            <div className="text-xs text-[#4338CA]">
              <span className="font-bold">One group currency: </span>
              <span className="text-slate-600">All expenses and balances in this group use LKR.</span>
            </div>
          </div>

          {/* Form Action Buttons */}
          <div className="flex items-center gap-2.5 pt-1">
            <Link
              to="/groups"
              className="px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-all shadow-2xs cursor-pointer"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="px-4.5 py-2 rounded-xl bg-[#4338CA] hover:bg-[#3730A3] active:bg-[#2F278A] text-white text-xs font-bold shadow-xs transition-all cursor-pointer"
            >
              Create Group
            </button>
          </div>
        </form>

        {/* RIGHT COLUMN: Live Preview (~40%) */}
        <div className="lg:col-span-5 space-y-4">
          <div>
            <span className="text-sm sm:text-base font-bold text-slate-900 block mb-2">
              Live preview
            </span>

            {/* Preview Card matching Figma */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-3.5 sm:p-4 flex flex-col justify-between">
              <div>
                <div className="h-32 sm:h-36 w-full rounded-xl overflow-hidden bg-slate-100">
                  <img
                    src={image}
                    alt={name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex items-start justify-between gap-2 mt-2.5">
                  <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
                    {name || 'New Group'}
                  </h2>
                  <button type="button" className="p-1 text-slate-400">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5">
                  4 members · Today · Kayoothini added dinner
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-end justify-between gap-3">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    TOTAL SPENDING
                  </span>
                  <div className="text-base sm:text-lg font-black text-slate-900 mt-0.5">
                    LKR 125,450
                  </div>
                </div>

                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 sm:py-1 rounded-full bg-[#E6F9F0] text-[#0A854C] text-[11px] font-bold">
                  <Check className="w-3 h-3 stroke-[2.5]" />
                  <ArrowDownLeft className="w-3 h-3 stroke-[2.2]" />
                  <span>Owed +LKR 7,500</span>
                </span>
              </div>

              <div className="mt-3 flex items-center gap-1.5">
                {['C', 'K', 'A', 'D'].map((initial, i) => (
                  <div
                    key={i}
                    className="w-6 h-6 rounded-full bg-[#EDE9FE] text-[#4338CA] font-bold text-[11px] flex items-center justify-center shadow-2xs"
                  >
                    {initial}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* What members can do info card */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-3.5 sm:p-4 space-y-1.5">
            <span className="text-xs sm:text-sm font-bold text-slate-900 block">
              What members can do
            </span>
            <p className="text-xs text-slate-600 leading-relaxed">
              Add expenses, review receipts, see shared balances and record payments.
            </p>
            <p className="text-[11px] text-slate-400 leading-relaxed pt-0.5">
              You'll be the admin. Invitations are sent only after you create the group.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import {
  Settings,
  Plus,
  Info,
  Check,
  UserPlus,
  Trash2,
  ShieldCheck,
  ArrowRight
} from 'lucide-react';
import {
  allGroupsList,
  groupOverviewStats,
  groupRecentExpensesList,
  groupMembersData
} from '../../data/mockData';

export default function GroupOverviewPage() {
  const { groupId } = useParams();
  const navigate = useNavigate();

  const currentGroup =
    allGroupsList.find((g) => g.id === groupId) || allGroupsList[0];

  const [activeTab, setActiveTab] = useState('Overview');
  const [members, setMembers] = useState(groupMembersData);
  const [showAddMemberModal, setShowAddMemberModal] = useState(false);
  const [newMemberEmail, setNewMemberEmail] = useState('');

  const tabs = ['Overview', 'Expenses', 'Balances', 'Members', 'History'];

  const handleAddMember = (e) => {
    e.preventDefault();
    if (!newMemberEmail.trim()) return;
    const namePart = newMemberEmail.split('@')[0];
    const newM = {
      id: `usr_${Date.now()}`,
      name: namePart.charAt(0).toUpperCase() + namePart.slice(1),
      email: newMemberEmail.trim(),
      role: 'Member',
      balanceFormatted: 'LKR 0',
      isPositive: true,
      initial: namePart.charAt(0).toUpperCase()
    };
    setMembers([...members, newM]);
    setNewMemberEmail('');
    setShowAddMemberModal(false);
  };

  const handleRemoveMember = (id) => {
    setMembers(members.filter((m) => m.id !== id));
  };

  const handleChangeRole = (id) => {
    setMembers(
      members.map((m) => {
        if (m.id === id) {
          return {
            ...m,
            role: m.role === 'Admin' ? 'Member' : 'Admin'
          };
        }
        return m;
      })
    );
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* ========================================================
          IMAGE 1: MEMBERS VIEW (When activeTab === 'Members')
          ======================================================== */}
      {activeTab === 'Members' ? (
        <div className="space-y-4 sm:space-y-5">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Members
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                {currentGroup.name} · Roles and group balances
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowAddMemberModal(true)}
              className="px-4 py-2 sm:px-4.5 sm:py-2 rounded-xl bg-[#4338CA] hover:bg-[#3730A3] active:bg-[#2F278A] text-white font-bold text-xs sm:text-sm shadow-xs transition-all flex items-center justify-center gap-1.5 self-start sm:self-auto cursor-pointer"
            >
              <UserPlus className="w-4 h-4 stroke-[2.2]" />
              <span>Add Member</span>
            </button>
          </div>

          {/* Alert Banner 1: Group ledger snapshot */}
          <div className="p-3 sm:p-3.5 rounded-xl bg-[#EDE9FE]/70 border border-[#DDD6FE] flex items-start gap-2.5">
            <Info className="w-4 h-4 text-[#4338CA] shrink-0 mt-0.5" />
            <div>
              <span className="text-xs font-bold text-[#4338CA] block">
                Group ledger snapshot
              </span>
              <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5 leading-relaxed">
                These balances sum to LKR 0. This member snapshot is distinct from the smart settlement example and your global totals.
              </p>
            </div>
          </div>

          {/* Tab Bar within Members View to allow toggling back to Overview */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${activeTab === tab
                  ? 'bg-[#EDE9FE] text-[#4338CA]'
                  : 'bg-white hover:bg-slate-50 text-slate-600 border border-slate-200/80'
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Members List Card */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-4 sm:p-5 space-y-4">
            <span className="text-xs sm:text-sm font-bold text-slate-900 block">
              {members.length} members
            </span>

            <div className="divide-y divide-slate-100">
              {members.map((member) => (
                <div key={member.id} className="py-3 first:pt-0 last:pb-0 space-y-2.5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-[#EDE9FE] text-[#4338CA] font-bold text-xs flex items-center justify-center shrink-0">
                        {member.initial}
                      </div>
                      <div>
                        <div className="text-xs sm:text-sm font-bold text-slate-900">
                          {member.name}
                        </div>
                        <div className="text-[11px] text-slate-400 mt-0.5">
                          {member.email} · {member.role}
                        </div>
                      </div>
                    </div>

                    <div
                      className={`text-xs sm:text-sm font-extrabold whitespace-nowrap ${member.isPositive ? 'text-[#0A854C]' : 'text-[#DC2626]'
                        }`}
                    >
                      {member.balanceFormatted}
                    </div>
                  </div>

                  {/* Actions (Change Role / Remove Member) */}
                  {member.role !== 'Admin' && (
                    <div className="flex items-center gap-2 pl-9.5">
                      <button
                        type="button"
                        onClick={() => handleChangeRole(member.id)}
                        className="px-2.5 py-1 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 text-[11px] font-bold transition-all shadow-2xs cursor-pointer"
                      >
                        Change Role
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveMember(member.id)}
                        className="px-2.5 py-1 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 text-[11px] font-bold transition-all shadow-2xs cursor-pointer"
                      >
                        Remove Member
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Alert Banner 2: Admin permissions */}
          <div className="p-3 sm:p-3.5 rounded-xl bg-[#EDE9FE]/70 border border-[#DDD6FE] flex items-start gap-2.5">
            <Info className="w-4 h-4 text-[#4338CA] shrink-0 mt-0.5" />
            <div>
              <span className="text-xs font-bold text-[#4338CA] block">
                Admin permissions
              </span>
              <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5 leading-relaxed">
                Removing a member does not erase their expenses or outstanding balances. Settle their balance first.
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* ========================================================
           IMAGE 3: GROUP OVERVIEW VIEW (Default / Tab === 'Overview')
           ======================================================== */
        <div className="space-y-4 sm:space-y-5">
          {/* 1. Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-tight">
                {currentGroup.name}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                {currentGroup.category} · {members.length} members · Created 04 Oct 2026
              </p>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <Link
                to="/settlement/settle"
                className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold transition-all shadow-2xs flex items-center gap-1.5 cursor-pointer"
              >
                <span>Settle Up</span>
              </Link>
              <button
                type="button"
                onClick={() => navigate('/settings')}
                className="p-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-600 text-xs font-bold transition-all shadow-2xs flex items-center gap-1 cursor-pointer"
                title="Settings"
              >
                <Settings className="w-4 h-4 text-slate-600" />
              </button>
            </div>
          </div>

          {/* 2. Panoramic Cover Image (Compact Height) */}
          <div className="h-32 sm:h-40 lg:h-44 w-full rounded-2xl overflow-hidden bg-slate-100 shadow-2xs border border-slate-200/80">
            <img
              src={currentGroup.image}
              alt={currentGroup.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* 3. Four Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5">
            {/* Metric 1 */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-3.5 sm:p-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                TOTAL SPENT
              </span>
              <div className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1 tracking-tight">
                {groupOverviewStats.totalSpent}
              </div>
              <div className="text-[11px] text-slate-400 mt-1">
                {groupOverviewStats.totalSpentSub}
              </div>
            </div>

            {/* Metric 2 */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-3.5 sm:p-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                YOUR BALANCE
              </span>
              <div className="text-xl sm:text-2xl font-extrabold text-[#0A854C] mt-1 tracking-tight">
                {groupOverviewStats.yourBalance}
              </div>
              <div className="text-[11px] text-slate-400 mt-1">
                {groupOverviewStats.yourBalanceSub}
              </div>
            </div>

            {/* Metric 3 */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-3.5 sm:p-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                YOU PAID
              </span>
              <div className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1 tracking-tight">
                {groupOverviewStats.youPaid}
              </div>
              <div className="text-[11px] text-slate-400 mt-1">
                {groupOverviewStats.youPaidSub}
              </div>
            </div>

            {/* Metric 4 */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-3.5 sm:p-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                YOU OWE · SHARE
              </span>
              <div className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1 tracking-tight">
                {groupOverviewStats.youOweShare}
              </div>
              <div className="text-[11px] text-slate-400 mt-1">
                {groupOverviewStats.youOweShareSub}
              </div>
            </div>
          </div>

          {/* 4. Purple Info Banner */}
          <div className="p-3 sm:p-3.5 rounded-xl bg-[#EDE9FE]/70 border border-[#DDD6FE] flex items-start gap-2.5">
            <Info className="w-4 h-4 text-[#4338CA] shrink-0 mt-0.5" />
            <div>
              <span className="text-xs font-bold text-[#4338CA] block">
                Allocation ≠ outstanding debt
              </span>
              <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5 leading-relaxed">
                LKR 42,500 paid - LKR 35,000 allocated = +LKR 7,500 group balance before any new recorded settlements. Your allocated share is not an amount to pay again.
              </p>
            </div>
          </div>

          {/* 5. Horizontal Navigation Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${activeTab === tab
                  ? 'bg-[#EDE9FE] text-[#4338CA]'
                  : 'bg-white hover:bg-slate-50 text-slate-600 border border-slate-200/80'
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* 6. Two-Column Grid: Left (Recent Expenses) & Right (Group Members) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
            {/* Left Column: Recent Expenses (~60%) */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-4 sm:p-5 space-y-3">
              <span className="text-xs sm:text-sm font-bold text-slate-900 block">
                Recent expenses
              </span>

              <div className="divide-y divide-slate-100">
                {groupRecentExpensesList.map((exp) => (
                  <div
                    key={exp.id}
                    className="py-2.5 sm:py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-xs sm:text-sm font-bold text-slate-900">
                        {exp.title}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        {exp.description}
                      </div>
                    </div>

                    <div className="text-xs sm:text-sm font-extrabold text-slate-900 whitespace-nowrap">
                      {exp.amountFormatted}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex items-center gap-2">
                <Link
                  to="/expenses/add"
                  className="px-3.5 py-2 rounded-xl bg-[#4338CA] hover:bg-[#3730A3] active:bg-[#2F278A] text-white font-bold text-xs shadow-xs transition-all inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Add Expense</span>
                </Link>
                <Link
                  to="/settlement/settle"
                  className="px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 font-bold text-xs shadow-2xs transition-all inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Settle Up</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Group Members (~40%) */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-4 sm:p-5 space-y-3">
              <span className="text-xs sm:text-sm font-bold text-slate-900 block">
                Group members
              </span>

              <div className="space-y-2.5">
                {members.map((m) => (
                  <div key={m.id} className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-[#EDE9FE] text-[#4338CA] font-bold text-xs flex items-center justify-center shrink-0">
                      {m.initial}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">
                        {m.name}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {m.role}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('Members')}
                  className="px-3.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-bold transition-all inline-block shadow-2xs cursor-pointer"
                >
                  View Members
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Member Modal */}
      {showAddMemberModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <h3 className="text-base font-bold text-slate-900">Add Group Member</h3>
            <p className="text-xs text-slate-500">
              Invite a friend or roommate by email to join {currentGroup.name}.
            </p>

            <form onSubmit={handleAddMember} className="space-y-4">
              <input
                type="email"
                required
                value={newMemberEmail}
                onChange={(e) => setNewMemberEmail(e.target.value)}
                placeholder="friend@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-[#4338CA]"
              />

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddMemberModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#4338CA] hover:bg-[#3730A3] text-white text-xs font-bold shadow-xs"
                >
                  Send Invite
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Plus, X, Users, MapPin, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function OnboardingStep3() {
  const navigate = useNavigate();
  const { onboardingData, setOnboardingData, setCurrentGroupId } = useApp();

  const [groupName, setGroupName] = useState('Weekend in Ella');
  const [members, setMembers] = useState([
    'Chinthani (You)',
    'Kayoothini Sivanantham',
    'Ashan Perera',
    'Daham Bandara'
  ]);
  const [newMemberName, setNewMemberName] = useState('');

  const handleAddMember = (e) => {
    e.preventDefault();
    if (newMemberName.trim() && !members.includes(newMemberName.trim())) {
      setMembers([...members, newMemberName.trim()]);
      setNewMemberName('');
    }
  };

  const handleRemoveMember = (name) => {
    if (name.includes('You')) return; // Do not remove self
    setMembers(members.filter(m => m !== name));
  };

  const handleCreateGroup = () => {
    setOnboardingData(prev => ({
      ...prev,
      groupName,
      members
    }));
    setCurrentGroupId('weekend-in-ella');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-xl w-full mx-auto space-y-8">
        
        {/* Progress Header */}
        <div>
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            <span>Onboarding • Step 3 of 3</span>
            <span className="text-emerald-600 font-extrabold">100% Ready</span>
          </div>
          <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
            <div className="bg-emerald-500 h-full w-full rounded-full transition-all duration-300"></div>
          </div>
        </div>

        {/* Content Card */}
        <div className="bg-white p-6 sm:p-9 rounded-2xl border border-slate-200 shadow-card space-y-6">
          <div>
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">First Group</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              Create your first group
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed">
              We've pre-configured your first trip group based on the Ella journey.
            </p>
          </div>

          {/* Group Name & Currency */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Group Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  className="input-clean text-sm font-bold text-slate-800"
                  placeholder="e.g. Weekend in Ella"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Currency
              </label>
              <div className="input-clean text-sm font-bold bg-slate-100 text-slate-700 cursor-not-allowed">
                LKR (Default)
              </div>
            </div>
          </div>

          {/* Members List */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Group Members ({members.length})
              </label>
              <span className="text-xs text-indigo-600 font-semibold">Ella Squad</span>
            </div>

            <div className="space-y-2">
              {members.map((member, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center text-xs">
                      {member[0]}
                    </div>
                    <span className="font-bold text-slate-800">{member}</span>
                    {member.includes('You') && (
                      <span className="px-1.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700 text-[10px] font-bold">
                        Host
                      </span>
                    )}
                  </div>

                  {!member.includes('You') && (
                    <button
                      type="button"
                      onClick={() => handleRemoveMember(member)}
                      className="text-slate-400 hover:text-rose-600 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Add Member Field */}
            <form onSubmit={handleAddMember} className="flex gap-2 pt-1">
              <input
                type="text"
                value={newMemberName}
                onChange={(e) => setNewMemberName(e.target.value)}
                placeholder="Add friend (e.g. Senith, Rashika)"
                className="input-clean text-xs flex-1"
              />
              <button
                type="submit"
                className="btn-secondary !py-2 !px-3.5 text-xs font-bold shrink-0 flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            </form>
          </div>

          {/* Summary Box */}
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-100 text-xs text-emerald-900 flex items-center gap-2.5">
            <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Ready! You can now scan receipts, split costs, and optimize settlements.</span>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex items-center gap-3">
            <button
              onClick={() => navigate('/onboarding/2')}
              className="btn-secondary !py-3.5 text-sm font-bold flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              onClick={handleCreateGroup}
              className="btn-primary flex-1 !py-3.5 text-sm font-bold flex items-center justify-center gap-2"
            >
              <span>Create Group & Go to Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

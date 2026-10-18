import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppLayout from '../../components/layout/AppLayout';
import { Users, Plus, X, ArrowLeft, ArrowRight, Check, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function CreateGroupPage() {
  const navigate = useNavigate();
  const { allMembers, addGroup } = useApp();

  const [name, setName] = useState('');
  const [category, setCategory] = useState('Travel');
  const [description, setDescription] = useState('');
  const [currency] = useState('LKR');
  const [selectedMembers, setSelectedMembers] = useState([
    allMembers[0], // Chinthani
    allMembers[1], // Kayoothini
    allMembers[2], // Ashan
    allMembers[3]  // Daham
  ]);
  const [customMemberInput, setCustomMemberInput] = useState('');
  const [error, setError] = useState('');

  const categories = ['Travel', 'Home & Living', 'Dining & Outing', 'Project', 'Other'];

  const toggleMember = (member) => {
    if (member.isCurrentUser) return; // Cannot remove self
    if (selectedMembers.find(m => m.id === member.id)) {
      setSelectedMembers(selectedMembers.filter(m => m.id !== member.id));
    } else {
      setSelectedMembers([...selectedMembers, member]);
    }
  };

  const handleAddCustomMember = (e) => {
    e.preventDefault();
    if (customMemberInput.trim()) {
      const newM = {
        id: `usr_${Date.now()}`,
        name: customMemberInput.trim(),
        shortName: customMemberInput.trim().split(' ')[0],
        isCurrentUser: false
      };
      setSelectedMembers([...selectedMembers, newM]);
      setCustomMemberInput('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please provide a group name');
      return;
    }
    if (selectedMembers.length < 2) {
      setError('Please add at least 2 members');
      return;
    }

    const newGroupId = addGroup({
      name: name.trim(),
      category,
      currency,
      description,
      members: selectedMembers
    });

    navigate(`/groups/${newGroupId}`);
  };

  return (
    <AppLayout
      title="Create New Group"
      subtitle="Organize shared expenses for a trip, house, or outing"
      showActions={false}
    >
      <div className="max-w-2xl mx-auto space-y-6">
        <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-card space-y-6">
          
          {/* Header */}
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">Group Details</h3>
            <p className="text-xs text-slate-500 mt-1">Configure group parameters and add participants.</p>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
              {error}
            </div>
          )}

          {/* Group Name & Currency */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Group Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => { setName(e.target.value); setError(''); }}
                placeholder="e.g. Weekend in Ella, Nuwara Eliya Cabin"
                className="input-clean text-sm font-semibold"
              />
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

          {/* Category Selection */}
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

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Optional Description
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Shared expenses for hiking and cabin stay"
              className="input-clean text-sm"
            />
          </div>

          {/* Member Selection */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Select Members ({selectedMembers.length} selected)
              </label>
              <span className="text-xs text-slate-400">Tap to toggle</span>
            </div>

            {/* Quick friend chips */}
            <div className="flex flex-wrap gap-2">
              {allMembers.map(m => {
                const isSelected = selectedMembers.some(sm => sm.id === m.id);
                return (
                  <button
                    type="button"
                    key={m.id}
                    onClick={() => toggleMember(m)}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                      isSelected
                        ? 'bg-indigo-50 border-indigo-300 text-indigo-700 shadow-xs'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    <span>{m.shortName}</span>
                    {isSelected ? <Check className="w-3.5 h-3.5 text-indigo-600" /> : <Plus className="w-3.5 h-3.5 text-slate-400" />}
                  </button>
                );
              })}
            </div>

            {/* Add Custom Person Input */}
            <div className="flex gap-2 pt-2">
              <input
                type="text"
                value={customMemberInput}
                onChange={(e) => setCustomMemberInput(e.target.value)}
                placeholder="Add someone else by name (e.g. Rashika, Senith)"
                className="input-clean text-xs flex-1"
              />
              <button
                type="button"
                onClick={handleAddCustomMember}
                className="btn-secondary !py-2 !px-3.5 text-xs font-bold"
              >
                + Add
              </button>
            </div>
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
              <span>Create Group</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}

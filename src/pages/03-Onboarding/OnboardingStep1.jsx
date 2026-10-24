import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pencil, ArrowRight, Hand } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import OnboardingLayout from '../../components/onboarding/OnboardingLayout';

export default function OnboardingStep1() {
  const navigate = useNavigate();
  const { user, setUser, onboardingData, setOnboardingData } = useApp();

  const [name, setName] = useState(user?.shortName || onboardingData?.name || 'Chinthani');

  const handleContinue = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    setUser(prev => ({
      ...prev,
      name: `${name} Munasinghe`,
      shortName: name
    }));

    setOnboardingData(prev => ({
      ...prev,
      name
    }));

    navigate('/onboarding/2');
  };

  return (
    <OnboardingLayout
      step={1}
      title="Let's get to know you"
      subtitle="What should your friends call you?"
      footerNote="You can change this anytime in settings."
    >
      <form onSubmit={handleContinue} className="space-y-3.5 sm:space-y-4">
        {/* Input Field: Name with active purple outline */}
        <div className="relative rounded-xl border-2 border-[#4338CA] px-3.5 py-2 sm:py-2.5 bg-white flex items-center justify-between shadow-2xs">
          <div className="w-full">
            <label className="block text-[11px] font-medium text-slate-400 select-none">
              Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full text-sm font-semibold text-slate-900 bg-transparent outline-none pt-0.5"
              placeholder="e.g. Chinthani"
              required
            />
          </div>
          <Pencil className="w-4 h-4 text-slate-400 shrink-0 ml-2" />
        </div>

        {/* Welcome Greeting Lavender Card */}
        <div className="p-3.5 sm:p-4 rounded-2xl bg-[#F0EEFF] text-slate-900 space-y-1.5">
          {/* Hand Icon */}
          <div className="text-[#4338CA]">
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" />
              <path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2" />
              <path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8" />
              <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
            </svg>
          </div>

          <h3 className="text-sm font-bold text-slate-900">
            Nice to meet you, {name || 'friend'}.
          </h3>

          <p className="text-xs text-slate-600 leading-relaxed">
            You're a few steps away from clearer shared expenses.
          </p>
        </div>

        {/* Continue Button */}
        <div className="pt-1.5">
          <button
            type="submit"
            className="w-full py-2.5 sm:py-3 rounded-xl bg-[#4338CA] hover:bg-[#3730A3] active:bg-[#2F278A] text-white font-bold text-sm shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
            <span>Continue</span>
          </button>
        </div>
      </form>
    </OnboardingLayout>
  );
}

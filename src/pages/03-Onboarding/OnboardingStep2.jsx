import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  Plane,
  Home,
  Heart,
  Calendar,
  Briefcase,
  CheckCircle2,
  Circle,
  ArrowRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import OnboardingLayout from '../../components/onboarding/OnboardingLayout';

export default function OnboardingStep2() {
  const navigate = useNavigate();
  const { onboardingData, setOnboardingData } = useApp();

  // Selected categories (defaults from Figma: Friends & Travel checked)
  const [selectedCategories, setSelectedCategories] = useState(
    onboardingData.splitCategories || ['Friends', 'Travel']
  );

  const options = [
    { id: 'Friends', label: 'Friends', icon: Users },
    { id: 'Travel', label: 'Travel', icon: Plane },
    { id: 'Roommates', label: 'Roommates', icon: Home },
    { id: 'Family', label: 'Family', icon: Heart },
    { id: 'Events', label: 'Events', icon: Calendar },
    { id: 'Work', label: 'Work', icon: Briefcase }
  ];

  const toggleCategory = (id) => {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleContinue = () => {
    setOnboardingData((prev) => ({
      ...prev,
      splitCategories: selectedCategories,
      splitCategory: selectedCategories[0] || 'Travel'
    }));
    navigate('/onboarding/3');
  };

  return (
    <OnboardingLayout
      step={2}
      title="What do you usually split?"
      subtitle="We'll tailor your starting experience. Choose all that fit."
      footerNote="You can change this anytime in settings."
    >
      <div className="space-y-3.5 sm:space-y-4">
        {/* Options List */}
        <div className="space-y-2">
          {options.map((option) => {
            const Icon = option.icon;
            const isSelected = selectedCategories.includes(option.id);

            return (
              <div
                key={option.id}
                onClick={() => toggleCategory(option.id)}
                className={`p-2.5 sm:p-3 rounded-xl border transition-all flex items-center justify-between cursor-pointer select-none ${
                  isSelected
                    ? 'border-[#4338CA] bg-[#EDE9FE]/80 shadow-2xs'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 ${
                      isSelected ? 'text-[#4338CA]' : 'text-slate-400'
                    }`}
                  />
                  <span
                    className={`text-sm font-semibold ${
                      isSelected ? 'text-slate-900' : 'text-slate-700'
                    }`}
                  >
                    {option.label}
                  </span>
                </div>

                {isSelected ? (
                  <CheckCircle2 className="w-4 h-4 text-[#4338CA] stroke-[2.5]" />
                ) : (
                  <Circle className="w-4 h-4 text-slate-300 stroke-[1.5]" />
                )}
              </div>
            );
          })}
        </div>

        {/* Action Buttons Row */}
        <div className="flex items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate('/onboarding/1')}
            className="px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-sm transition-all cursor-pointer"
          >
            Back
          </button>

          <button
            type="button"
            onClick={handleContinue}
            className="flex-1 py-2.5 sm:py-3 rounded-xl bg-[#4338CA] hover:bg-[#3730A3] active:bg-[#2F278A] text-white font-bold text-sm shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
            <span>Continue</span>
          </button>
        </div>
      </div>
    </OnboardingLayout>
  );
}

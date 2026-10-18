import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layers, Plane, Home, Utensils, Heart, Package, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function OnboardingStep1() {
  const navigate = useNavigate();
  const { onboardingData, setOnboardingData } = useApp();

  const [selected, setSelected] = useState(onboardingData.splitCategory || 'Trips & Vacations');

  const categories = [
    { id: 'Trips & Vacations', icon: Plane, label: 'Trips & Vacations', desc: 'Weekend getaways, road trips, flights & hotels' },
    { id: 'Rent & Roommates', icon: Home, label: 'Rent & Roommates', desc: 'Apartment rent, wifi, electricity, house groceries' },
    { id: 'Dinners & Drinks', icon: Utensils, label: 'Dinners & Drinks', desc: 'Group restaurant dinners, brunches, cafes' },
    { id: 'Couples & Dates', icon: Heart, label: 'Couples & Dates', desc: 'Shared living, date nights, shared subscriptions' },
    { id: 'Other Shared Costs', icon: Package, label: 'Other Shared Costs', desc: 'Events, projects, team outings' }
  ];

  const handleContinue = () => {
    setOnboardingData(prev => ({ ...prev, splitCategory: selected }));
    navigate('/onboarding/2');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-xl w-full mx-auto space-y-8">
        
        {/* Progress Header */}
        <div>
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            <span>Onboarding • Step 1 of 3</span>
            <span className="text-indigo-600">33%</span>
          </div>
          <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
            <div className="bg-indigo-600 h-full w-1/3 rounded-full transition-all duration-300"></div>
          </div>
        </div>

        {/* Content Card */}
        <div className="bg-white p-6 sm:p-9 rounded-2xl border border-slate-200 shadow-card space-y-6">
          <div>
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Personalize Experience</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              What do you primarily split?
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed">
              We'll customize your defaults and receipt suggestions based on your main activity.
            </p>
          </div>

          {/* Options Grid */}
          <div className="space-y-3">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isSelected = selected === cat.id;
              return (
                <div
                  key={cat.id}
                  onClick={() => setSelected(cat.id)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/50 shadow-xs ring-2 ring-indigo-600/10'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{cat.label}</h4>
                      <p className="text-xs text-slate-500">{cat.desc}</p>
                    </div>
                  </div>
                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                    isSelected ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300'
                  }`}>
                    {isSelected && <span className="w-2 h-2 rounded-full bg-white"></span>}
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="pt-3">
            <button
              onClick={handleContinue}
              className="btn-primary w-full !py-3.5 text-sm font-bold flex items-center justify-center gap-2"
            >
              <span>Continue to Step 2</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

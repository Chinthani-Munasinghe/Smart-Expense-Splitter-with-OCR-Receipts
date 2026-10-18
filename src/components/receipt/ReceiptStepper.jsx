import React from 'react';

export default function ReceiptStepper({ currentStep = 'upload' }) {
  const steps = [
    { id: 'upload', label: 'Upload' },
    { id: 'review', label: 'Review' },
    { id: 'assign', label: 'Assign' },
    { id: 'summary', label: 'Summary' }
  ];

  return (
    <div className="flex items-center gap-1.5 overflow-x-auto pb-1 select-none">
      {steps.map((step) => {
        const isActive = step.id === currentStep;
        return (
          <span
            key={step.id}
            className={`px-3.5 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap transition-all ${
              isActive
                ? 'bg-[#EDE9FE] text-[#4338CA]'
                : 'text-slate-400'
            }`}
          >
            <span
              className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center ${
                isActive ? 'border-[#4338CA]' : 'border-slate-300'
              }`}
            >
              {isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-[#4338CA]" />
              )}
            </span>
            <span>{step.label}</span>
          </span>
        );
      })}
    </div>
  );
}

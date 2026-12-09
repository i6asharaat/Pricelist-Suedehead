import React from 'react';

// ============================================================================
// HOME APP ICON BUTTON
// ============================================================================
export default function AppIconButton({ label, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-1.5 group cursor-pointer focus:outline-none"
    >
      <div className="w-[68px] h-[68px] rounded-[16px] overflow-hidden shadow-[0_3px_12px_rgba(0,0,0,0.08)] transition-transform duration-200 group-hover:scale-105 group-active:scale-90">
        {children}
      </div>
      <span className="text-[12px] font-medium text-[#1C1C1E] tracking-tight">
        {label}
      </span>
    </button>
  );
}

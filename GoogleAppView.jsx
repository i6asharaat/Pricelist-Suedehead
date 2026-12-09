import React from 'react';

// ============================================================================
// 2. GOOGLE APP VIEW (HOMEPAGE DISPLAY ONLY, SEARCH DISABLED)
// ============================================================================
export default function GoogleAppView({ onClose }) {
  return (
    <div className="flex-1 bg-white flex flex-col justify-between overflow-hidden">
      {/* Top Bar */}
      <div className="px-4 pt-3 pb-2 flex items-center justify-between">
        <button
          onClick={onClose}
          className="text-[13px] font-semibold text-[#4285F4] flex items-center gap-1 cursor-pointer"
        >
          <span>‹</span>
          <span>Home</span>
        </button>
        <div className="w-7 h-7 rounded-full bg-[#4285F4] text-white text-[12px] font-bold flex items-center justify-center">
          G
        </div>
      </div>

      {/* Center Google Logo & Non-Interactive Search Bar */}
      <div className="px-6 -mt-12 flex flex-col items-center">
        <div className="text-[44px] font-semibold tracking-tight select-none mb-6">
          <span className="text-[#4285F4]">G</span>
          <span className="text-[#EA4335]">o</span>
          <span className="text-[#FBBC05]">o</span>
          <span className="text-[#4285F4]">g</span>
          <span className="text-[#34A853]">l</span>
          <span className="text-[#EA4335]">e</span>
        </div>

        {/* Disabled Search Input */}
        <div
          aria-disabled="true"
          className="w-full px-4 py-3 rounded-full border border-[#DFE1E5] shadow-[0_1px_6px_rgba(32,33,36,0.12)] flex items-center justify-between text-[#9AA0A6] pointer-events-none select-none"
        >
          <div className="flex items-center gap-3">
            <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none" strokeWidth="2.2">
              <circle cx="11" cy="11" r="7" />
              <line x1="16.5" y1="16.5" x2="21" y2="21" />
            </svg>
            <span className="text-[13px]">Search Google or type a URL</span>
          </div>
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#4285F4]">
            <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.91-3c-.49 0-.9.36-.98.85C16.52 14.2 14.47 16 12 16s-4.52-1.8-4.93-4.15c-.08-.49-.49-.85-.98-.85-.61 0-1.09.54-1 1.14.49 3 2.89 5.35 5.91 5.78V20c0 .55.45 1 1 1s1-.45 1-1v-2.08c3.02-.43 5.42-2.78 5.91-5.78.1-.6-.39-1.14-1-1.14z" />
          </svg>
        </div>

        <div className="flex items-center gap-3 mt-5 pointer-events-none select-none">
          <span className="px-4 py-2 rounded bg-[#F8F9FA] text-[12px] text-[#3C4043]">
            Google Search
          </span>
          <span className="px-4 py-2 rounded bg-[#F8F9FA] text-[12px] text-[#3C4043]">
            I'm Feeling Lucky
          </span>
        </div>
      </div>

      {/* Footer */}
      <div className="py-3 bg-[#F2F2F2] text-center text-[11px] text-[#70757A]">
        Indonesia
      </div>
    </div>
  );
}

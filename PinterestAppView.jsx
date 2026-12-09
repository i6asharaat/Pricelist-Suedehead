import React from 'react';

// ============================================================================
// 6. PINTEREST APP VIEW (6 PHOTOS ONLY + NON-CLICKABLE BOTTOM NAVBAR)
// ============================================================================
export default function PinterestAppView({ photos, onClose }) {
  const sixPhotos = photos.slice(0, 6);

  return (
    <div className="flex-1 bg-white flex flex-col justify-between overflow-hidden">
      {/* Top Bar */}
      <div className="px-4 pt-3 pb-2 flex items-center justify-between border-b border-black/5 shrink-0">
        <button
          onClick={onClose}
          className="text-[13px] font-semibold text-[#E60023] flex items-center gap-1 cursor-pointer"
        >
          <span>‹</span>
          <span>Home</span>
        </button>
        <span className="text-[14px] font-bold text-[#1C1C1E] border-b-2 border-[#1C1C1E] pb-0.5">
          All
        </span>
        <div className="w-10" />
      </div>

      {/* Strictly 6 Masonry Photos Grid */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-3">
        <div className="columns-2 gap-2.5 space-y-2.5">
          {sixPhotos.map((item) => (
            <div key={item.id} className="break-inside-avoid space-y-1">
              <div className="w-full rounded-[16px] overflow-hidden bg-[#F2F2F7]">
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-auto object-cover block"
                />
              </div>
              <div className="px-1 flex items-center justify-between text-[11px] text-[#1C1C1E]/80 font-medium">
                <span className="truncate">{item.title}</span>
                <span>•••</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pinterest Bottom Navbar (Strictly Non-Clickable) */}
      <div
        aria-disabled="true"
        className="px-6 py-2.5 bg-white border-t border-black/5 flex items-center justify-between text-[#1C1C1E] pointer-events-none select-none shrink-0"
      >
        <div className="flex flex-col items-center gap-0.5">
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#1C1C1E]">
            <path d="M12 3L4 9v12h5v-7h6v7h5V9l-8-6z" />
          </svg>
          <span className="text-[9px] font-semibold">Home</span>
        </div>

        <div className="flex flex-col items-center gap-0.5 text-[#8E8E93]">
          <svg viewBox="0 0 24 24" className="w-5 h-5 stroke-current fill-none" strokeWidth="2.2">
            <circle cx="11" cy="11" r="7" />
            <line x1="16.5" y1="16.5" x2="21" y2="21" />
          </svg>
          <span className="text-[9px] font-medium">Search</span>
        </div>

        <div className="flex flex-col items-center gap-0.5 text-[#8E8E93]">
          <svg viewBox="0 0 24 24" className="w-5 h-5 stroke-current fill-none" strokeWidth="2.4">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          <span className="text-[9px] font-medium">Create</span>
        </div>

        <div className="flex flex-col items-center gap-0.5 text-[#8E8E93]">
          <svg viewBox="0 0 24 24" className="w-5 h-5 stroke-current fill-none" strokeWidth="2">
            <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
          </svg>
          <span className="text-[9px] font-medium">Inbox</span>
        </div>

        <div className="flex flex-col items-center gap-0.5 text-[#8E8E93]">
          <div className="w-5 h-5 rounded-full bg-[#E5E5EA] flex items-center justify-center text-[9px] font-bold text-[#1C1C1E]">
            S
          </div>
          <span className="text-[9px] font-medium">Saved</span>
        </div>
      </div>
    </div>
  );
}

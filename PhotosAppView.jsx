import React, { useMemo, useRef, useState } from 'react';
import { DEFAULT_DATA } from './data';

// ============================================================================
// 7. PHOTOS APP VIEW (21 FULL PHOTOS IN 3-COL GRID + FAVOURITES UI + SLIDE)
// ============================================================================
export default function PhotosAppView({ photos, onClose }) {
  const fullPhotos = useMemo(() => {
    const base = Array.isArray(photos) && photos.length > 0 ? photos : DEFAULT_DATA.galleryPhotos;
    const normalized = base.map((item) =>
      typeof item === 'string' ? { url: item, fav: true } : item
    );
    // Ensure at least 21 photos so the 3-column grid is always completely full (7 full rows)
    const filled = [...normalized];
    let i = 0;
    while (filled.length < 21) {
      const fallback = DEFAULT_DATA.galleryPhotos[i % DEFAULT_DATA.galleryPhotos.length];
      filled.push(fallback);
      i += 1;
    }
    return filled.slice(0, 21);
  }, [photos]);

  const [activeIndex, setActiveIndex] = useState(null);
  const [slideOffset, setSlideOffset] = useState(0);
  const touchStartX = useRef(0);
  const isDragging = useRef(false);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? fullPhotos.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === fullPhotos.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="flex-1 bg-white flex flex-col overflow-hidden relative">
      {/* Top Translucent Header matching Favourites Album Screenshot */}
      <div className="absolute top-0 inset-x-0 z-20 px-3 pt-3 pb-2 bg-gradient-to-b from-black/45 via-black/20 to-transparent flex items-center justify-between text-white">
        <button
          onClick={onClose}
          className="px-2.5 py-1 rounded-full bg-black/35 backdrop-blur-md text-[13px] font-medium flex items-center gap-0.5 cursor-pointer active:scale-95 transition-transform"
        >
          <span className="text-[16px] leading-none">‹</span>
          <span>Albums</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-black/35 backdrop-blur-md text-[12px] font-medium select-none">
            Select
          </span>
          <span className="w-7 h-7 rounded-full bg-black/35 backdrop-blur-md text-[11px] font-bold flex items-center justify-center select-none">
            •••
          </span>
        </div>
      </div>

      {/* Edge-to-Edge Full 3-Column Square Grid (21 Photos = 7 Complete Rows) */}
      <div className="flex-1 overflow-y-auto no-scrollbar bg-white pb-16">
        <div className="relative grid grid-cols-3 gap-[2px] w-full">
          {/* Bold "Favourites" Title Overlay matching reference screenshot */}
          <div className="pointer-events-none select-none absolute top-[54px] left-3 z-10 text-white font-bold text-[24px] tracking-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]">
            Favourites
          </div>

          {fullPhotos.map((item, idx) => (
            <button
              key={idx}
              onClick={() => {
                setSlideOffset(0);
                setActiveIndex(idx);
              }}
              className="relative aspect-square w-full overflow-hidden bg-[#EAEAE6] cursor-pointer group focus:outline-none"
            >
              <img
                src={item.url}
                alt={`Favourite ${idx + 1}`}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />

              {/* Bottom-left White Heart Icon */}
              {item.fav !== false && (
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 fill-white/95 drop-shadow-[0_1px_3px_rgba(0,0,0,0.5)] absolute bottom-1.5 left-1.5 pointer-events-none"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              )}

              {/* Optional Video Duration Stamp (e.g., 0:57) */}
              {item.duration && (
                <span className="absolute bottom-1.5 right-1.5 text-[10px] font-semibold text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.65)] tabular-nums pointer-events-none">
                  {item.duration}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Translucent iOS Photos Tab Bar */}
      <div className="absolute bottom-0 inset-x-0 z-20 bg-[#E8E8EC]/90 backdrop-blur-xl border-t border-black/10 px-5 pt-1.5 pb-2.5 flex items-center justify-between select-none pointer-events-none">
        <div className="flex flex-col items-center gap-0.5 text-[#6E6E73]">
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
            <path d="M4 6h16v12H4z" opacity="0.35" />
            <path d="M3 5h18v14H3V5zm2 2v10h14V7H5zm3 7l2.5-3 2 2.5 3-4L18 14H8z" />
          </svg>
          <span className="text-[10px] font-medium">Library</span>
        </div>

        <div className="flex flex-col items-center gap-0.5 text-[#6E6E73]">
          <svg viewBox="0 0 24 24" className="w-5 h-5 stroke-current fill-none" strokeWidth="1.8">
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <path d="M7 9h10M7 13h6" />
          </svg>
          <span className="text-[10px] font-medium">For You</span>
        </div>

        <div className="flex flex-col items-center gap-0.5 text-[#007AFF]">
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
            <path d="M4 6h16v2H4V6zm-1 4h18v9a2 2 0 01-2 2H5a2 2 0 01-2-2v-9z" />
          </svg>
          <span className="text-[10px] font-semibold">Albums</span>
        </div>

        <div className="flex flex-col items-center gap-0.5 text-[#6E6E73]">
          <svg viewBox="0 0 24 24" className="w-5 h-5 stroke-current fill-none" strokeWidth="2.1">
            <circle cx="11" cy="11" r="6.5" />
            <line x1="16" y1="16" x2="21" y2="21" />
          </svg>
          <span className="text-[10px] font-medium">Search</span>
        </div>
      </div>

      {/* Fullscreen Swipeable / Slideable Lightbox */}
      {activeIndex !== null && (
        <div
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
            isDragging.current = true;
          }}
          onTouchMove={(e) => {
            if (!isDragging.current) return;
            const dx = e.touches[0].clientX - touchStartX.current;
            setSlideOffset(dx * 0.45);
          }}
          onTouchEnd={(e) => {
            if (!isDragging.current) return;
            isDragging.current = false;
            const dx = e.changedTouches[0].clientX - touchStartX.current;
            setSlideOffset(0);
            if (dx < -40) handleNext();
            if (dx > 40) handlePrev();
          }}
          className="smooth-fade-slide absolute inset-0 z-40 bg-black text-white flex flex-col justify-between"
        >
          {/* Lightbox Top Bar */}
          <div className="px-4 pt-3 pb-2 flex items-center justify-between bg-black/70 backdrop-blur-md">
            <button
              onClick={() => setActiveIndex(null)}
              className="text-[13px] font-semibold text-[#0A84FF] cursor-pointer"
            >
              ‹ Favourites
            </button>
            <span className="text-[12px] font-medium tabular-nums">
              {activeIndex + 1} of {fullPhotos.length}
            </span>
            <div className="w-14" />
          </div>

          {/* Center Slideable Image with Prev / Next Buttons */}
          <div className="relative flex-1 flex items-center justify-center px-2 overflow-hidden">
            <img
              key={activeIndex}
              src={fullPhotos[activeIndex].url}
              alt={`Favourite ${activeIndex + 1}`}
              style={{
                transform: `translateX(${slideOffset}px)`,
                transition: isDragging.current
                  ? 'none'
                  : 'transform 0.36s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease',
              }}
              className="max-w-full max-h-[75%] object-contain rounded-lg select-none"
            />

            <button
              onClick={handlePrev}
              aria-label="Previous"
              className="absolute left-3 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
            >
              ‹
            </button>
            <button
              onClick={handleNext}
              aria-label="Next"
              className="absolute right-3 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
            >
              ›
            </button>
          </div>

          {/* Bottom Thumbnail Strip */}
          <div className="px-3 py-3 bg-black/90 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {fullPhotos.map((thumb, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`w-10 h-10 rounded overflow-hidden shrink-0 transition-all cursor-pointer ${
                  idx === activeIndex ? 'ring-2 ring-white scale-105' : 'opacity-45'
                }`}
              >
                <img src={thumb.url} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

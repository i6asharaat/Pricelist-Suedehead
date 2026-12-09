import React, { useState } from 'react';
import { DEFAULT_DATA } from './data';
import { useSpringValue } from './useSpringValue';
import IosIcons from './IosIcons';
import AppIconButton from './AppIconButton';
import PricelistAppView from './PricelistAppView';
import GoogleAppView from './GoogleAppView';
import SettingsAppView from './SettingsAppView';
import SpotifyAppView from './SpotifyAppView';
import PinterestAppView from './PinterestAppView';
import PhotosAppView from './PhotosAppView';

// ============================================================================
// MAIN REACT APP COMPONENT
// ============================================================================
export default function App() {
  const [data] = useState(() => {
    try {
      const saved = localStorage.getItem('ios7_single_home_v4');
      return saved ? JSON.parse(saved) : DEFAULT_DATA;
    } catch {
      return DEFAULT_DATA;
    }
  });

  // Active Full-Screen iOS App Modal ('pricelist' | 'google' | 'settings' | 'spotify' | 'pinterest' | 'photos' | null)
  const [activeApp, setActiveApp] = useState(null);
  const [appOpenTarget, setAppOpenTarget] = useState(0);
  const appSpring = useSpringValue(appOpenTarget, 290, 27);

  const openApp = (appName) => {
    setActiveApp(appName);
    requestAnimationFrame(() => setAppOpenTarget(1));
  };

  const closeApp = () => {
    setAppOpenTarget(0);
    setTimeout(() => {
      setActiveApp(null);
    }, 260);
  };

  const formatRupiah = (num) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(num);

  const buildWaUrl = (text) => {
    const num = (data.whatsapp || "6281313169971").replace(/\D/g, '');
    return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="min-h-[100dvh] w-full bg-[#F5F5F3] sm:bg-[#E6E6E2] flex items-stretch sm:items-center justify-center sm:p-4 select-none font-sans text-[#1C1C1E]">
      {/* Smooth CSS transitions for tabs, galleries, and mobile spring views */}
      <style>{`
        .smooth-fade-slide {
          transition: opacity 0.34s cubic-bezier(0.22, 1, 0.36, 1),
                      transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .gallery-photo-card {
          transition: transform 0.34s cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 0.34s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .gallery-photo-card:active {
          transform: scale(0.97);
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* Full-Scale Mobile-First Viewport */}
      <div className="relative w-full sm:max-w-[460px] min-h-[100dvh] sm:min-h-[780px] sm:h-[88dvh] sm:max-h-[880px] bg-[#FBFBF9] sm:rounded-[34px] sm:border sm:border-black/10 sm:shadow-[0_24px_60px_rgba(0,0,0,0.1)] overflow-hidden flex flex-col justify-between">

        {/* ================================================================ */}
        {/* 1. CLASSIC IPHONE 7 STATUS BAR (22:18 + Moon + Signal + Battery) */}
        {/* ================================================================ */}
        <header className="px-5 pt-3 pb-1.5 flex items-center justify-between text-[13px] font-semibold text-[#1C1C1E] tracking-tight shrink-0 z-20">
          <div className="flex items-center gap-1.5">
            <span className="tabular-nums">22:18</span>
            {/* Do Not Disturb Crescent Moon */}
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-[#1C1C1E]">
              <path d="M12.3 3c.1 0 .2 0 .3.1-.4 1-.6 2.1-.6 3.2 0 4.8 3.9 8.7 8.7 8.7 1.1 0 2.2-.2 3.2-.6.1.1.1.2.1.3 0 5.1-4.2 9.3-9.3 9.3S5.4 19.8 5.4 14.7c0-4.9 3.8-8.9 8.6-9.2-.6-1.5-1.1-2.5-1.7-2.5z" />
            </svg>
          </div>

          <div className="flex items-center gap-2">
            {/* Signal Bars */}
            <div className="flex items-end gap-[2px] h-3">
              <span className="w-[3px] h-[4.5px] bg-[#1C1C1E] rounded-[0.5px]" />
              <span className="w-[3px] h-[7px] bg-[#1C1C1E] rounded-[0.5px]" />
              <span className="w-[3px] h-[9.5px] bg-[#1C1C1E] rounded-[0.5px]" />
              <span className="w-[3px] h-[12px] bg-[#1C1C1E]/35 rounded-[0.5px]" />
            </div>
            {/* Wi-Fi */}
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#1C1C1E]">
              <path d="M12 19.5l3.5-4.2c-1-.7-2.2-1.1-3.5-1.1s-2.5.4-3.5 1.1L12 19.5zm0-14C7.8 5.5 4 7.1 1 9.7l1.8 2.1C5.3 9.6 8.5 8.3 12 8.3s6.7 1.3 9.2 3.5L23 9.7c-3-2.6-6.8-4.2-11-4.2zm0 5.6c-2.6 0-5 .9-6.9 2.5l1.8 2.1c1.4-1.1 3.2-1.8 5.1-1.8s3.7.7 5.1 1.8l1.8-2.1c-1.9-1.6-4.3-2.5-6.9-2.5z" />
            </svg>
            {/* Battery */}
            <div className="flex items-center">
              <div className="w-[23px] h-[11.5px] rounded-[3px] border border-[#1C1C1E]/50 p-[1.5px] flex items-center">
                <div className="w-[84%] h-full bg-[#1C1C1E] rounded-[1.5px]" />
              </div>
              <div className="w-[1.5px] h-[4.5px] bg-[#1C1C1E]/50 rounded-r-[1px] ml-[0.5px]" />
            </div>
          </div>
        </header>

        {/* ================================================================ */}
        {/* 2. SINGLE HOME SCREEN CONTENT (SCALES BACK WHEN APP OPENS)      */}
        {/* ================================================================ */}
        <div
          style={{
            transform: `scale(${1 - appSpring * 0.05})`,
            opacity: 1 - appSpring * 0.22,
          }}
          className="flex-1 px-6 pt-2 pb-2 flex flex-col justify-between will-change-transform"
        >
          {/* Top 2x2 Large Widgetsmith Photo Collage */}
          <div className="flex flex-col items-center">
            <div className="w-full aspect-square max-w-[340px] max-h-[340px] rounded-[26px] overflow-hidden bg-white shadow-[0_3px_14px_rgba(0,0,0,0.06)] grid grid-cols-2 grid-rows-2 gap-[3px] p-[2px]">
              {data.homePhotos.map((src, idx) => (
                <div
                  key={idx}
                  className="relative w-full h-full overflow-hidden bg-[#EAEAE6]"
                >
                  <img
                    src={src}
                    alt={`Widgetsmith ${idx + 1}`}
                    draggable={false}
                    className="w-full h-full object-cover grayscale contrast-110"
                  />
                </div>
              ))}
            </div>
            <span className="text-[12px] font-medium text-[#1C1C1E]/85 mt-2">
              Widgetsmith
            </span>
          </div>

          {/* 6 App Icons Grid */}
          <div className="space-y-5 my-auto pt-2">
            {/* Row 1: Pricelist, Google, Settings */}
            <div className="grid grid-cols-3 gap-x-4 px-1">
              <AppIconButton label="Pricelist" onClick={() => openApp('pricelist')}>
                <IosIcons.Pricelist />
              </AppIconButton>

              <AppIconButton label="Google" onClick={() => openApp('google')}>
                <IosIcons.Google />
              </AppIconButton>

              <AppIconButton label="Settings" onClick={() => openApp('settings')}>
                <IosIcons.Settings />
              </AppIconButton>
            </div>

            {/* Row 2: Spotify, Pinterest, Photos */}
            <div className="grid grid-cols-3 gap-x-4 px-1">
              <AppIconButton label="Spotify" onClick={() => openApp('spotify')}>
                <IosIcons.Spotify />
              </AppIconButton>

              <AppIconButton label="Pinterest" onClick={() => openApp('pinterest')}>
                <IosIcons.Pinterest />
              </AppIconButton>

              <AppIconButton label="Photos" onClick={() => openApp('photos')}>
                <IosIcons.Photos />
              </AppIconButton>
            </div>
          </div>
        </div>

        {/* ================================================================ */}
        {/* 3. DECORATIVE SEARCH PILL + BOTTOM 3-ICON DOCK                   */}
        {/* ================================================================ */}
        <div
          style={{
            transform: `scale(${1 - appSpring * 0.03})`,
            opacity: 1 - appSpring * 0.22,
          }}
          className="px-4 pb-4 pt-1 flex flex-col items-center gap-3 shrink-0 z-10 will-change-transform"
        >
          {/* Decorative Spotlight Search Pill (Non-interactive) */}
          <div className="px-4 py-1.5 rounded-full bg-[#E5E5E3]/90 text-[#555558] text-[12px] font-medium flex items-center gap-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] pointer-events-none">
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 stroke-current fill-none" strokeWidth="2.4">
              <circle cx="11" cy="11" r="7" />
              <line x1="16.5" y1="16.5" x2="21" y2="21" />
            </svg>
            <span>Search</span>
          </div>

          {/* Persistent 3-Icon Frosted Gray Dock (All 3 non-clickable) */}
          <div className="w-full rounded-[28px] bg-[#E2E2E0]/88 backdrop-blur-xl py-3.5 px-7 flex items-center justify-around shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
            {/* Telepon (Non-clickable) */}
            <div
              aria-disabled="true"
              className="w-[60px] h-[60px] rounded-[15px] overflow-hidden shadow-xs pointer-events-none"
            >
              <IosIcons.Phone />
            </div>

            {/* Kompas / Safari (Non-clickable) */}
            <div
              aria-disabled="true"
              className="w-[60px] h-[60px] rounded-[15px] overflow-hidden shadow-xs pointer-events-none"
            >
              <IosIcons.Safari />
            </div>

            {/* WhatsApp (Non-clickable) */}
            <div
              aria-disabled="true"
              className="w-[60px] h-[60px] rounded-[15px] overflow-hidden shadow-xs pointer-events-none"
            >
              <IosIcons.WhatsApp />
            </div>
          </div>
        </div>

        {/* ================================================================ */}
        {/* 4. FULL-SCREEN SPRING-ANIMATED APP VIEWS                         */}
        {/* ================================================================ */}
        {activeApp && (
          <div
            style={{
              opacity: Math.min(appSpring * 1.15, 1),
              transform: `scale(${0.92 + appSpring * 0.08}) translateY(${(1 - appSpring) * 24}px)`,
            }}
            className="absolute inset-0 z-30 bg-white flex flex-col overflow-hidden will-change-transform"
          >
            {activeApp === 'pricelist' && (
              <PricelistAppView
                data={data}
                onClose={closeApp}
                formatRupiah={formatRupiah}
                buildWaUrl={buildWaUrl}
              />
            )}

            {activeApp === 'google' && <GoogleAppView onClose={closeApp} />}

            {activeApp === 'settings' && (
              <SettingsAppView data={data} onClose={closeApp} />
            )}

            {activeApp === 'spotify' && (
              <SpotifyAppView tracks={data.spotifyTracks} onClose={closeApp} />
            )}

            {activeApp === 'pinterest' && (
              <PinterestAppView photos={data.pinterestPhotos} onClose={closeApp} />
            )}

            {activeApp === 'photos' && (
              <PhotosAppView photos={data.galleryPhotos} onClose={closeApp} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

import React, { useState } from 'react';

// ============================================================================
// 3. IPHONE SETTINGS APP VIEW (MINIMALIST SECTIONS ONLY)
// ============================================================================
export default function SettingsAppView({ data, onClose }) {
  const [airplaneMode, setAirplaneMode] = useState(false);

  return (
    <div className="flex-1 bg-[#F2F2F7] flex flex-col overflow-hidden">
      {/* Top Bar */}
      <div className="px-4 pt-3 pb-2 bg-[#F2F2F7] flex items-center justify-between shrink-0">
        <button
          onClick={onClose}
          className="text-[13px] font-semibold text-[#007AFF] flex items-center gap-1 cursor-pointer"
        >
          <span>‹</span>
          <span>Home</span>
        </button>
        <span className="text-[15px] font-bold text-[#1C1C1E]">Settings</span>
        <div className="w-10" />
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-8 space-y-5">
        <h1 className="text-[26px] font-bold tracking-tight text-[#1C1C1E] pt-1">Settings</h1>

        {/* Apple ID / Brand Profile Card */}
        <div className="bg-white rounded-[16px] p-3.5 flex items-center gap-3">
          <img
            src={data.homePhotos[0]}
            alt="Profile"
            className="w-12 h-12 rounded-full object-cover grayscale"
          />
          <div className="flex-1">
            <div className="text-[15px] font-semibold text-[#1C1C1E]">{data.brandName}</div>
            <div className="text-[11px] text-[#8E8E93]">Apple ID, iCloud, Media &amp; Purchases</div>
          </div>
          <span className="text-[#C7C7CC] text-[18px]">›</span>
        </div>

        {/* Classic iPhone Connectivity Group */}
        <div className="bg-white rounded-[16px] divide-y divide-black/5 overflow-hidden">
          <div className="px-4 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-[7px] bg-[#FF9500] text-white flex items-center justify-center text-[14px]">
                ✈️
              </span>
              <span className="text-[14px]">Airplane Mode</span>
            </div>
            <button
              onClick={() => setAirplaneMode(!airplaneMode)}
              className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer ${
                airplaneMode ? 'bg-[#34C759]' : 'bg-[#E9E9EA]'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                  airplaneMode ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="px-4 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-[7px] bg-[#007AFF] text-white flex items-center justify-center text-[13px]">
                📶
              </span>
              <span className="text-[14px]">Wi-Fi</span>
            </div>
            <span className="text-[13px] text-[#8E8E93]">Jofaid ganteng ›</span>
          </div>

          <div className="px-4 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-[7px] bg-[#007AFF] text-white flex items-center justify-center text-[13px]">
                ᛒ
              </span>
              <span className="text-[14px]">Bluetooth</span>
            </div>
            <span className="text-[13px] text-[#8E8E93]">On ›</span>
          </div>
        </div>

        {/* General & Display */}
        <div className="bg-white rounded-[16px] divide-y divide-black/5 overflow-hidden">
          <div className="px-4 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-[7px] bg-[#8E8E93] text-white flex items-center justify-center text-[13px]">
                ⚙️
              </span>
              <span className="text-[14px]">General</span>
            </div>
            <span className="text-[#C7C7CC] text-[16px]">›</span>
          </div>

          <div className="px-4 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-[7px] bg-[#007AFF] text-white flex items-center justify-center text-[13px]">
                ☀️
              </span>
              <span className="text-[14px]">Display &amp; Brightness</span>
            </div>
            <span className="text-[#C7C7CC] text-[16px]">›</span>
          </div>
        </div>
      </div>
    </div>
  );
}

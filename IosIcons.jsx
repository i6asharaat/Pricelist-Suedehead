import React from 'react';

// ============================================================================
// CRISP CLASSIC IOS VECTOR ICONS
// ============================================================================
const IosIcons = {
  Pricelist: () => (
    <div className="w-full h-full bg-gradient-to-b from-[#2C2C2E] to-[#1C1C1E] flex items-center justify-center">
      <svg viewBox="0 0 24 24" className="w-[60%] h-[60%] stroke-white fill-none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
        <rect x="9" y="3" width="6" height="4" rx="1" />
        <path d="M9 12h6" />
        <path d="M9 16h4" />
      </svg>
    </div>
  ),
  Google: () => (
    <div className="w-full h-full bg-white flex items-center justify-center">
      <svg viewBox="0 0 48 48" className="w-[62%] h-[62%]">
        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
      </svg>
    </div>
  ),
  Settings: () => (
    <div className="w-full h-full bg-gradient-to-b from-[#A8AEB5] to-[#7D838A] flex items-center justify-center p-1.5">
      <svg viewBox="0 0 64 64" className="w-full h-full">
        <circle cx="32" cy="32" r="26" fill="none" stroke="#2B2E33" strokeWidth="3.5" strokeDasharray="3 2.5" />
        <circle cx="32" cy="32" r="20" fill="none" stroke="#E5E7EB" strokeWidth="2.5" />
        <circle cx="32" cy="32" r="13" fill="none" stroke="#2B2E33" strokeWidth="3" />
        <circle cx="32" cy="32" r="5" fill="#2B2E33" />
        <g stroke="#2B2E33" strokeWidth="3" strokeLinecap="round">
          <line x1="32" y1="6" x2="32" y2="19" />
          <line x1="32" y1="45" x2="32" y2="58" />
          <line x1="6" y1="32" x2="19" y2="32" />
          <line x1="45" y1="32" x2="58" y2="32" />
          <line x1="13.6" y1="13.6" x2="22.8" y2="22.8" />
          <line x1="41.2" y1="41.2" x2="50.4" y2="50.4" />
          <line x1="50.4" y1="13.6" x2="41.2" y2="22.8" />
          <line x1="22.8" y1="41.2" x2="13.6" y2="50.4" />
        </g>
      </svg>
    </div>
  ),
  Spotify: () => (
    <div className="w-full h-full bg-[#191414] flex items-center justify-center">
      <svg viewBox="0 0 24 24" className="w-[68%] h-[68%]">
        <circle cx="12" cy="12" r="10.5" fill="#1ED760" />
        <path d="M16.6 16.1c-.2.3-.6.4-.9.2-2.5-1.5-5.6-1.9-9.3-1-.4.1-.7-.2-.8-.5-.1-.4.2-.7.5-.8 4.1-.9 7.6-.5 10.3 1.2.3.2.4.6.2.9zm1.3-2.9c-.2.4-.7.5-1.1.3-2.8-1.7-7.1-2.2-10.4-1.2-.4.1-.9-.1-1-.5-.1-.4.1-.9.5-1 3.8-1.2 8.5-.6 11.7 1.3.4.2.5.7.3 1.1zm.1-3c-3.4-2-9-2.2-12.2-1.2-.5.2-1.1-.1-1.2-.6-.2-.5.1-1.1.6-1.2 3.7-1.1 9.9-.9 13.8 1.4.5.3.6.9.4 1.4-.3.4-.9.5-1.4.2z" fill="#191414" />
      </svg>
    </div>
  ),
  Pinterest: () => (
    <div className="w-full h-full bg-white flex items-center justify-center">
      <svg viewBox="0 0 24 24" className="w-[68%] h-[68%]">
        <circle cx="12" cy="12" r="10.5" fill="#E60023" />
        <path fill="#FFFFFF" d="M12.2 6.2c-3.4 0-5.2 2.4-5.2 4.5 0 1.2.5 2.3 1.5 2.7.2.1.3 0 .4-.2l.2-.8c.1-.2 0-.3-.1-.4-.3-.4-.5-.9-.5-1.5 0-1.9 1.4-3.6 3.7-3.6 2 0 3.1 1.2 3.1 2.9 0 2.2-1 4-2.4 4-.8 0-1.4-.6-1.2-1.4.2-1 .7-2 .7-2.7 0-.6-.3-1.1-1-1.1-.8 0-1.5.8-1.5 1.9 0 .7.2 1.2.2 1.2l-.9 3.9c-.3 1.2-.1 2.6 0 2.8 0 .1.1.1.2.1.1-.1 1-1.3 1.3-2.4l.5-1.9c.3.5 1.1 1 1.9 1 2.5 0 4.3-2.3 4.3-5.4 0-2.4-2-4.5-5.2-4.5z" />
      </svg>
    </div>
  ),
  Photos: () => (
    <div className="w-full h-full bg-white flex items-center justify-center">
      <svg viewBox="0 0 64 64" className="w-[78%] h-[78%]">
        <rect x="27" y="6" width="10" height="20" rx="5" fill="#FF9500" opacity="0.88" />
        <rect x="27" y="6" width="10" height="20" rx="5" fill="#FFCC00" opacity="0.88" transform="rotate(45 32 32)" />
        <rect x="27" y="6" width="10" height="20" rx="5" fill="#34C759" opacity="0.88" transform="rotate(90 32 32)" />
        <rect x="27" y="6" width="10" height="20" rx="5" fill="#5AC8FA" opacity="0.88" transform="rotate(135 32 32)" />
        <rect x="27" y="6" width="10" height="20" rx="5" fill="#007AFF" opacity="0.88" transform="rotate(180 32 32)" />
        <rect x="27" y="6" width="10" height="20" rx="5" fill="#AF52DE" opacity="0.88" transform="rotate(225 32 32)" />
        <rect x="27" y="6" width="10" height="20" rx="5" fill="#FF2D55" opacity="0.88" transform="rotate(270 32 32)" />
        <rect x="27" y="6" width="10" height="20" rx="5" fill="#FF3B30" opacity="0.88" transform="rotate(315 32 32)" />
      </svg>
    </div>
  ),
  Phone: () => (
    <div className="w-full h-full bg-gradient-to-b from-[#5DF478] to-[#28CD41] flex items-center justify-center">
      <svg viewBox="0 0 24 24" className="w-[60%] h-[60%] fill-white">
        <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
      </svg>
    </div>
  ),
  Safari: () => (
    <div className="w-full h-full bg-white flex items-center justify-center p-1">
      <div className="w-full h-full rounded-full bg-gradient-to-b from-[#29B6F6] to-[#0288D1] relative flex items-center justify-center">
        <svg viewBox="0 0 24 24" className="w-[78%] h-[78%]">
          <polygon points="12,3 14.2,12 12,12" fill="#FF3B30" transform="rotate(42 12 12)" />
          <polygon points="12,21 9.8,12 12,12" fill="#FFFFFF" transform="rotate(42 12 12)" />
          <polygon points="12,3 9.8,12 12,12" fill="#E53935" transform="rotate(42 12 12)" />
          <polygon points="12,21 14.2,12 12,12" fill="#E5E5EA" transform="rotate(42 12 12)" />
        </svg>
      </div>
    </div>
  ),
  WhatsApp: () => (
    <div className="w-full h-full bg-gradient-to-b from-[#5DF478] to-[#25D366] flex items-center justify-center">
      <svg viewBox="0 0 24 24" className="w-[64%] h-[64%] fill-white">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.83 2.02.9 2.17.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.58.17.29.75 1.23 1.6 1.99 1.1.98 2.03 1.28 2.32 1.43.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.69-.17 1.37z" />
      </svg>
    </div>
  ),
};

export default IosIcons;

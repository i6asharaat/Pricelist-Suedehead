import React, { useMemo, useState } from 'react';

// ============================================================================
// 5. SPOTIFY APP VIEW (SEARCH SONGS + CONNECT / OPEN IN SPOTIFY)
// ============================================================================
export default function SpotifyAppView({ tracks, onClose }) {
  const [query, setQuery] = useState("");
  const [playingId, setPlayingId] = useState(null);

  const filteredTracks = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return tracks;
    return tracks.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.artist.toLowerCase().includes(q) ||
        t.album.toLowerCase().includes(q)
    );
  }, [query, tracks]);

  const spotifyDirectSearchUrl = query.trim()
    ? `https://open.spotify.com/search/${encodeURIComponent(query.trim())}`
    : "https://open.spotify.com";

  return (
    <div className="flex-1 bg-[#121212] text-white flex flex-col overflow-hidden">
      {/* Header */}
      <div className="px-4 pt-3 pb-2 flex items-center justify-between shrink-0">
        <button
          onClick={onClose}
          className="text-[13px] font-semibold text-[#1ED760] flex items-center gap-1 cursor-pointer"
        >
          <span>‹</span>
          <span>Home</span>
        </button>
        <a
          href={spotifyDirectSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-1 rounded-full bg-[#1ED760] text-[#121212] text-[11px] font-bold flex items-center gap-1.5 active:scale-95"
        >
          <span>Hubungkan ke Spotify</span>
          <span>↗</span>
        </a>
      </div>

      {/* Search Title & Input */}
      <div className="px-4 pt-1 pb-3 space-y-2.5 shrink-0">
        <h1 className="text-[24px] font-bold tracking-tight">Search</h1>
        <div className="bg-white rounded-[10px] px-3 py-2.5 flex items-center gap-2 text-[#121212]">
          <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none shrink-0" strokeWidth="2.4">
            <circle cx="11" cy="11" r="7" />
            <line x1="16.5" y1="16.5" x2="21" y2="21" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="What do you want to listen to?"
            className="w-full text-[13px] font-medium bg-transparent focus:outline-none placeholder:text-[#535353]"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="text-[12px] font-bold text-[#535353] cursor-pointer"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Song Results List */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-6 space-y-2">
        <div className="text-[12px] font-bold text-[#B3B3B3] pb-1">
          {query ? `Hasil pencarian "${query}"` : "Lagu Populer & Rekomendasi"}
        </div>

        {filteredTracks.map((track) => {
          const isPlaying = playingId === track.id;
          return (
            <div
              key={track.id}
              onClick={() => setPlayingId(isPlaying ? null : track.id)}
              className="p-2 rounded-xl hover:bg-white/10 transition-colors flex items-center justify-between gap-3 cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={track.cover}
                  alt={track.title}
                  className="w-11 h-11 rounded-[6px] object-cover shrink-0"
                />
                <div className="min-w-0">
                  <div
                    className={`text-[13px] font-semibold truncate ${
                      isPlaying ? 'text-[#1ED760]' : 'text-white'
                    }`}
                  >
                    {track.title}
                  </div>
                  <div className="text-[11px] text-[#B3B3B3] truncate">
                    {track.artist} · {track.duration}
                  </div>
                </div>
              </div>

              <a
                href={track.spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="px-2.5 py-1 rounded-full border border-white/25 hover:border-[#1ED760] text-[10px] font-semibold text-white shrink-0"
              >
                Spotify ↗
              </a>
            </div>
          );
        })}

        {/* Direct Search on Spotify Fallback */}
        <a
          href={spotifyDirectSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 block w-full py-3 rounded-full bg-[#282828] hover:bg-[#333333] text-center text-[12px] font-semibold text-[#1ED760]"
        >
          Cari "{query || 'Semua Lagu'}" langsung di aplikasi Spotify ↗
        </a>
      </div>
    </div>
  );
}

// ============================================================================
// DEFAULT DATA (HOME PHOTOS, PRICELIST WORDING/SETUP, SPOTIFY, PINTEREST, PHOTOS)
// ============================================================================

// Nama folder foto di dalam public/. Ubah di sini jika nama folder berubah.
const PHOTO_FOLDER = "rp only";

// Semua foto diambil dari public/<PHOTO_FOLDER>/.
// BASE_URL otomatis menyesuaikan (misalnya "/studio-nirmala/" di GitHub Pages).
const img = (file) =>
  `${import.meta.env.BASE_URL}${encodeURIComponent(PHOTO_FOLDER)}/${file}`;

export const DEFAULT_DATA = {
  brandName: "Suedehead.",
  whatsapp: "6281313169971",
  homePhotos: [
    img("home-1.jpg"),
    img("home-2.jpg"),
    img("home-4.jpg"),
    img("home-3.jpg"),
  ],
  pricelist: {
    wording: {
      title: "Wording",
      subtitle: "Wording Deskripsi Only",
      short: {
        name: "Short",
        price: 2000,
        desc: "1 sampai 2 baris. Cuman wording deskripsi, engga include Moodboard, Fake Email/Web, Instagram.",
      },
      medium: {
        name: "Medium",
        price: 3500,
        desc: "3 sampai 4 baris. Cuman wording deskripsi, engga include Moodboard, Fake Email/Web, Instagram.",
      },
      photos: [
        img("wording-1.jpg"),
        img("wording-2.jpg"),
        img("wording-3.jpg"),
        img("wording-4.jpg"),
        img("wording-5.jpg"),
      ],
    },
    setup: {
      title: "Setup",
      subtitle: "Set-up Profile",
      short: {
        name: "Short",
        price: 5500,
        desc: "1 sampai 2 baris. Include Moodboard, Fake Email/Web, Instagram. (Kalo mau tambah bisa bilang di whatsapp).",
      },
      medium: {
        name: "Medium",
        price: 7500,
        desc: "3 sampai 4 baris. Include Moodboard, Fake Email/Web, Instagram. (Kalo mau tambah bisa bilang di whatsapp).",
      },
      photos: [
        img("setup-1.jpg"),
        img("setup-2.jpg"),
        img("setup-3.jpg"),
        img("setup-4.jpg"),
        img("setup-5.jpg"),
      ],
    },
    selfPromote: {
      title: "Self Promote",
      subtitle: "SPM + Greetings",
      hasGreetingsOption: true,
      short: {
        name: "Short",
        price: 1500,
        desc: "1 sampai 2 baris buat SPM.",
      },
      medium: {
        name: "Medium",
        price: 2500,
        desc: "3 sampai 4 baris buat SPM.",
      },
      photos: [
        img("selfpromote-1.jpg"),
        img("selfpromote-2.jpg"),
        img("selfpromote-3.jpg"),
        img("selfpromote-4.jpg"),
        img("selfpromote-5.jpg"),
      ],
    },
  },
  spotifyTracks: [
    { id: 1, title: "Cruel Summer", artist: "Taylor Swift", album: "Lover", duration: "2:58", cover: img("cover-1.jpg"), spotifyUrl: "https://open.spotify.com/search/Cruel%20Summer%20Taylor%20Swift" },
    { id: 2, title: "luther", artist: "Kendrick Lamar, SZA", album: "GNX", duration: "2:57", cover: img("cover-2.jpg"), spotifyUrl: "https://open.spotify.com/search/luther%20Kendrick%20Lamar" },
    { id: 3, title: "Birds of a Feather", artist: "Billie Eilish", album: "HIT ME HARD AND SOFT", duration: "3:30", cover: img("cover-3.jpg"), spotifyUrl: "https://open.spotify.com/search/Birds%20of%20a%20Feather%20Billie%20Eilish" },
    { id: 4, title: "Espresso", artist: "Sabrina Carpenter", album: "Short n' Sweet", duration: "2:55", cover: img("cover-4.jpg"), spotifyUrl: "https://open.spotify.com/search/Espresso%20Sabrina%20Carpenter" },
    { id: 5, title: "Supernatural", artist: "Ariana Grande", album: "eternal sunshine", duration: "2:43", cover: img("cover-5.jpg"), spotifyUrl: "https://open.spotify.com/search/Supernatural%20Ariana%20Grande" },
    { id: 6, title: "Nights", artist: "Frank Ocean", album: "Blonde", duration: "5:07", cover: img("cover-6.jpg"), spotifyUrl: "https://open.spotify.com/search/Nights%20Frank%20Ocean" },
    { id: 7, title: "Apocalypse", artist: "Cigarettes After Sex", album: "Cigarettes After Sex", duration: "4:50", cover: img("cover-7.jpg"), spotifyUrl: "https://open.spotify.com/search/Apocalypse%20Cigarettes%20After%20Sex" },
  ],
  pinterestPhotos: [
    { id: 1, url: img("pin-1.jpg"), title: "goin nyc", height: "h-44" },
    { id: 2, url: img("pin-2.jpg"), title: "i js broke up w ma gf", height: "h-56" },
    { id: 3, url: img("pin-3.jpg"), title: "rate my style", height: "h-52" },
    { id: 4, url: img("pin-4.jpg"), title: "izin tampil boss", height: "h-44" },
    { id: 5, url: img("pin-5.jpg"), title: "everyday...", height: "h-48" },
    { id: 6, url: img("pin-6.jpg"), title: "izin kompeee", height: "h-44" },
  ],
  galleryPhotos: [
    { url: img("pin-6.jpg"), fav: true },
    { url: img("pin-4.jpg"), fav: true },
    { url: img("gallery-03.jpg"), fav: true },
    { url: img("gallery-04.jpg"), fav: true },
    { url: img("gallery-05.jpg"), fav: true },
    { url: img("gallery-06.jpg"), fav: true },
    { url: img("gallery-07.jpg"), fav: true },
    { url: img("gallery-08.jpg"), fav: true },
    { url: img("cover-4.jpg"), fav: true, duration: "0:57" },
    { url: img("gallery-10.jpg"), fav: true },
    { url: img("gallery-11.jpg"), fav: true },
    { url: img("cover-1.jpg"), fav: true },
    { url: img("gallery-13.jpg"), fav: false },
    { url: img("gallery-14.jpg"), fav: false },
    { url: img("gallery-15.jpg"), fav: false },
    { url: img("pin-2.jpg"), fav: true },
    { url: img("pin-1.jpg"), fav: true },
    { url: img("gallery-18.jpg"), fav: true },
    { url: img("pin-5.jpg"), fav: true },
    { url: img("cover-2.jpg"), fav: true },
    { url: img("cover-3.jpg"), fav: true },
  ],
};

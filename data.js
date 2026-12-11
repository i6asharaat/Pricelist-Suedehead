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
    img("home-3.jpg"),
    img("home-4.jpg"),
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
        price: 3000,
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
        price: 7000,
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
        price: 2000,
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
    { id: 1, title: "Circe", artist: "Zak Azoury", album: "Circe", duration: "2:12", cover: img("cover-1.jpg"), spotifyUrl: "https://open.spotify.com/track/3BaKLTlA5X7ApOxDMSZtoY?si=LkgUpAw7ScuT4U_ZPTro2Q&utm_source=copy-link&sci=spotify%3Acard-config%3A2Oa6uf9WqnQ4algzp1PZbM" },
    { id: 2, title: "Bernadette", artist: "IAMX", album: "Bernadette", duration: "5:22", cover: img("cover-2.jpg"), spotifyUrl: "https://open.spotify.com/track/43C4RgVHrAGuEtz9uRl93u?si=obwxymUeQPG07BkeaHcX_g&utm_source=copy-link&sci=spotify%3Acard-config%3A6ESZ2sMskR1CzZFUNUP0ac" },
    { id: 3, title: "Mis", artist: "Alex G", album: "Rules", duration: "3:20", cover: img("cover-3.jpg"), spotifyUrl: "https://open.spotify.com/track/0lGTVZfU82bYT2uJw22Kz4?si=ErUY3Xv1SBymyGUgM74hKQ&utm_source=copy-link&sci=spotify%3Acard-config%3A3Pom1llIo5X0r2fG2Y3ZMW" },
    { id: 4, title: "Cowboys and Angels", artist: "George Michael", album: "Best Of Love Vol.11", duration: "7:11", cover: img("cover-4.jpg"), spotifyUrl: "https://open.spotify.com/track/7yMLRvucWJ2k8IiSMMua65?si=qUnEoG9wRg6f-bRTiKlD-Q&utm_source=copy-link&sci=spotify%3Acard-config%3A17DnTLNP1Rr683w4nlMzJZ" },
    { id: 5, title: "I Dreamed I Dream", artist: "Sonic Youth", album: "Sonic Youth", duration: "5:14", cover: img("cover-5.jpg"), spotifyUrl: "https://open.spotify.com/track/3ZSBXMcdSXbTnsivHfkb1e?si=3TT067DESBmVzqNYLgssqg&utm_source=copy-link&sci=spotify%3Acard-config%3A2JwWZuTipg9KRrk1guOkaI" },
    { id: 6, title: "Good Looking", artist: "Suki Waterhouse", album: "Good Looking", duration: "3:34", cover: img("cover-6.jpg"), spotifyUrl: "https://open.spotify.com/track/026wpXkLAjImiWOzzcJBHj?si=g0cOLBqPQSCx6Ml7L7nH6Q&utm_source=copy-link&sci=spotify%3Acard-config%3A0CPMQIt1QEqV39ZTLqc1In" },
    { id: 7, title: "Exit Music (For A Film)", artist: "Radiohead", album: "OK Computer", duration: "4:27", cover: img("cover-7.jpg"), spotifyUrl: "https://open.spotify.com/track/0z1o5L7HJx562xZSATcIpY?si=xl5_w-h7S3O4mUlEKKZOHw&utm_source=copy-link&sci=spotify%3Acard-config%3A6Q42bgTNT9kWORcpcfMvEk" },
    { id: 8, title: "The Reason", artist: "Hoobastank", album: "The Reason (20th Anniversary)", duration: "3:52", cover: img("cover-8.jpg"), spotifyUrl: "https://open.spotify.com/track/5B5eTk7DF8KVp1zpQoY1XY?si=EA5LaFVaROG1NjXFO3UwyQ&utm_source=copy-link&sci=spotify%3Acard-config%3A6xdyG9G4kyXt1sLKQncMxl" },
    { id: 9, title: "Babydoll", artist: "Dominic Fike", album: "Don't Forget About Me, Demos", duration: "1;37", cover: img("cover-9.jpg"), spotifyUrl: "https://open.spotify.com/track/7yNf9YjeO5JXUE3JEBgnYc?si=sw0wM8K6SamvB74XTEhZBg&utm_source=copy-link&sci=spotify%3Acard-config%3A2eD9Y93R0vooiE9J3V1STf" },
    { id: 10, title: "Undone - The Sweater Song", artist: "Weezer", album: "Weezer", duration: "5:05", cover: img("cover-10.jpg"), spotifyUrl: "https://open.spotify.com/track/5WhtlIoxoZrMmuaWWEQhwV?si=92EDKIYWQaqg_KdxuYlJHA&utm_source=copy-link&sci=spotify%3Acard-config%3A157AlhSNKH9s9rbqAfGPB1" },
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

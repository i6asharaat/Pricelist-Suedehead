import React, { useMemo, useState } from 'react';

// ============================================================================
// CUSTOM ORDER TEXT FORM MODAL (WORDING, SETUP & SELF PROMOTE + ADD-ONS + TOTAL)
// ============================================================================

// Pilihan Inrush (biaya tambahan). "none" = tidak pakai Inrush.
const INRUSH_OPTIONS = [
  { key: "none", label: "Tidak pakai", fee: 0 },
  { key: "48", label: "48 jam", fee: 2000 },
  { key: "24", label: "24 jam", fee: 3000 },
  { key: "6", label: "6 jam", fee: 6000 },
];

export default function CustomOrderFormModal({
  pricelistData,
  orderInfo,
  brandName,
  formatRupiah,
  buildWaUrl,
  onClose,
}) {
  const [namaCustomer, setNamaCustomer] = useState("");
  const [numberCustomer, setNumberCustomer] = useState("");
  const [itemOrder, setItemOrder] = useState(
    `${orderInfo.folderTitle} — ${orderInfo.pkgName}`
  );
  const [themeInspo, setThemeInspo] = useState("");
  const [catatanTambahan, setCatatanTambahan] = useState("");

  // Inrush state
  const [inrushOption, setInrushOption] = useState("none");
  const selectedInrush = INRUSH_OPTIONS.find((opt) => opt.key === inrushOption);
  const inrushFee = selectedInrush.fee;

  // Self Promote Sapaan (Greetings) state
  const [greetingsOption, setGreetingsOption] = useState("Tidak Menggunakan Greetings");
  const isSelfPromote = orderInfo.folderKey === "selfPromote";
  const wantsGreetings = isSelfPromote && greetingsOption === "Tambahkan Greetings";
  const greetingsFee = wantsGreetings
    ? orderInfo.pkgKey === "medium"
      ? 3000
      : 2000
    : 0;

  // Tambahan lain: 4 versi SPM (dengan / tanpa Greetings)
  const extraCatalog = useMemo(() => {
    const sp = pricelistData.selfPromote;
    return [
      { id: "spm_short", label: "SPM Short", price: sp.short.price },
      { id: "spm_medium", label: "SPM Medium", price: sp.medium.price },
      // Harga Greetings sama dengan biaya Greetings di bawah (Short 2000, Medium 3000)
      { id: "spm_greetings_short", label: "SPM + Greetings Short", price: sp.short.price + 2000 },
      { id: "spm_greetings_medium", label: "SPM + Greetings Medium", price: sp.medium.price + 3000 },
    ];
  }, [pricelistData]);

  const [hasExtraItem, setHasExtraItem] = useState(false);
  const [selectedExtraIds, setSelectedExtraIds] = useState([]);

  const toggleExtraId = (id) => {
    setSelectedExtraIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedExtraItems = useMemo(
    () => extraCatalog.filter((item) => selectedExtraIds.includes(item.id)),
    [extraCatalog, selectedExtraIds]
  );

  const totalBiaya = useMemo(() => {
    const extrasSum = selectedExtraItems.reduce((acc, item) => acc + item.price, 0);
    return orderInfo.pkgPrice + inrushFee + greetingsFee + extrasSum;
  }, [orderInfo.pkgPrice, inrushFee, greetingsFee, selectedExtraItems]);

  const compiledSellerMessage = useMemo(() => {
    const inrushLine =
      selectedInrush.key === "none"
        ? "Tidak pakai"
        : `${selectedInrush.label} (+${formatRupiah(inrushFee)})`;

    const lines = [
      `Hai atmin, aku mau custom:`,
      `Nama Pelanggan: ${namaCustomer.trim() || "-"}`,
      `Nomor Pelanggan: ${numberCustomer.trim() || "-"}`,
      `Item Pesanan: ${itemOrder.trim() || "-"} (${formatRupiah(orderInfo.pkgPrice)})`,
      `   - Inrush: ${inrushLine}`,
    ];

    if (isSelfPromote) {
      lines.push(
        `   - Greetings: ${greetingsOption}${
          wantsGreetings ? ` (+${formatRupiah(greetingsFee)})` : ""
        }`
      );
    }

    if (hasExtraItem) {
      const extraParts = selectedExtraItems.map(
        (ex) => `${ex.label} (${formatRupiah(ex.price)})`
      );
      lines.push(
        `   - Tambahan lain: ${extraParts.length > 0 ? extraParts.join(", ") : "-"}`
      );
    } else {
      lines.push(`   - Tambahan lain: Tidak ada`);
    }

    lines.push(`Tema/Inspirasi: ${themeInspo.trim() || "-"}`);
    lines.push(`Catatan tambahan: ${catatanTambahan.trim() || "-"}`);
    lines.push(`Total Biaya: ${formatRupiah(totalBiaya)}`);

    return lines.join("\n");
  }, [
    brandName,
    namaCustomer,
    numberCustomer,
    itemOrder,
    orderInfo.pkgPrice,
    inrushOption,
    selectedInrush,
    inrushFee,
    isSelfPromote,
    greetingsOption,
    wantsGreetings,
    greetingsFee,
    hasExtraItem,
    selectedExtraItems,
    themeInspo,
    catatanTambahan,
    totalBiaya,
    formatRupiah,
  ]);

  return (
    <div
      onClick={onClose}
      className="smooth-fade-slide absolute inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-end justify-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="smooth-fade-slide w-full max-h-[92%] bg-white rounded-t-[26px] shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Minimal Close Header */}
        <div className="px-4 pt-3.5 pb-2.5 border-b border-black/5 flex items-center justify-between shrink-0">
          <div className="text-[15px] font-bold text-[#1C1C1E]">
            {orderInfo.folderTitle} — {orderInfo.pkgName}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#F2F2F7] text-[#636366] text-[13px] font-bold flex items-center justify-center cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Scrollable Form Fields */}
        <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3.5 text-[13px]">
          <div>
            <label className="block font-semibold text-[#1C1C1E] mb-1">
              1. Nama Pelanggan
            </label>
            <input
              type="text"
              value={namaCustomer}
              onChange={(e) => setNamaCustomer(e.target.value)}
              placeholder="Masukkan nama kamu"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F4F6] text-[#1C1C1E] focus:outline-none focus:ring-2 focus:ring-[#007AFF]/40"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#1C1C1E] mb-1">
              2. Nomor Pelanggan
            </label>
            <input
              type="text"
              value={numberCustomer}
              onChange={(e) => setNumberCustomer(e.target.value)}
              placeholder="Contoh: 08xxxxxxxx"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F4F6] text-[#1C1C1E] focus:outline-none focus:ring-2 focus:ring-[#007AFF]/40"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#1C1C1E] mb-1">
              3. Item Pesanan
            </label>
            <input
              type="text"
              value={itemOrder}
              onChange={(e) => setItemOrder(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F4F6] text-[#1C1C1E] font-medium focus:outline-none focus:ring-2 focus:ring-[#007AFF]/40"
            />
          </div>

          {/* Inrush (biaya tambahan, berlaku untuk semua paket) */}
          <div className="p-3 rounded-xl bg-[#F4F4F6] space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-[#1C1C1E]">Inrush</span>
              <span className="text-[12px] font-semibold text-[#007AFF]">
                Pilih salah satu
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {INRUSH_OPTIONS.map((opt) => {
                const active = inrushOption === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setInrushOption(opt.key)}
                    className={`px-3 py-2 rounded-lg text-[12px] font-semibold text-center transition-all cursor-pointer ${
                      active
                        ? "bg-[#1C1C1E] text-white shadow-xs"
                        : "bg-white text-[#3A3A3C] border border-black/10"
                    }`}
                  >
                    <div>{opt.label}</div>
                    {opt.fee > 0 && (
                      <div className="text-[11px] font-normal opacity-80 tabular-nums">
                        +{formatRupiah(opt.fee)}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sapaan Option for Self Promote (+Rp 2.000 Short / +Rp 3.000 Medium) */}
          {isSelfPromote && (
            <div className="p-3 rounded-xl bg-[#F4F4F6] space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-[#1C1C1E]">Greetings</span>
                <span className="text-[12px] font-semibold text-[#007AFF]">
                  {orderInfo.pkgKey === "medium" ? "+Rp 3.000 (Medium)" : "+Rp 2.000 (Short)"}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {["Tambahkan Greetings", "Tidak Menggunakan Greetings"].map((opt) => {
                  const active = greetingsOption === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setGreetingsOption(opt)}
                      className={`px-3 py-2 rounded-lg text-[12px] font-semibold text-center transition-all cursor-pointer ${
                        active
                          ? "bg-[#1C1C1E] text-white shadow-xs"
                          : "bg-white text-[#3A3A3C] border border-black/10"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* "Ada tambahan lain?" Section (disembunyikan jika paket utama Self Promote) */}
          {!isSelfPromote && (
            <div className="p-3 rounded-xl bg-[#F4F4F6] space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-[#1C1C1E]">Ada tambahan lain?</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setHasExtraItem(true)}
                    className={`px-3 py-1 rounded-lg text-[12px] font-semibold transition-all cursor-pointer ${
                      hasExtraItem
                        ? "bg-[#007AFF] text-white"
                        : "bg-white text-[#3A3A3C] border border-black/10"
                    }`}
                  >
                    Ya, ada
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setHasExtraItem(false);
                      setSelectedExtraIds([]);
                    }}
                    className={`px-3 py-1 rounded-lg text-[12px] font-semibold transition-all cursor-pointer ${
                      !hasExtraItem
                        ? "bg-[#1C1C1E] text-white"
                        : "bg-white text-[#3A3A3C] border border-black/10"
                    }`}
                  >
                    Tidak
                  </button>
                </div>
              </div>

              {hasExtraItem && (
                <div className="grid grid-cols-2 gap-2 pt-1">
                  {extraCatalog.map((ex) => {
                    const checked = selectedExtraIds.includes(ex.id);
                    return (
                      <button
                        key={ex.id}
                        type="button"
                        onClick={() => toggleExtraId(ex.id)}
                        className={`p-2.5 rounded-lg text-left border transition-all cursor-pointer ${
                          checked
                            ? "bg-white border-[#007AFF] ring-1 ring-[#007AFF]"
                            : "bg-white/80 border-black/10"
                        }`}
                      >
                        <div className="text-[12px] font-semibold text-[#1C1C1E] leading-tight">
                          {ex.label}
                        </div>
                        <div className="text-[11px] text-[#636366] tabular-nums mt-0.5">
                          +{formatRupiah(ex.price)}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          <div>
            <label className="block font-semibold text-[#1C1C1E] mb-1">
              4. Tema/Inspirasi
            </label>
            <input
              type="text"
              value={themeInspo}
              onChange={(e) => setThemeInspo(e.target.value)}
              placeholder="Emoji atau tautan dari saluran Suedehead"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F4F6] text-[#1C1C1E] focus:outline-none focus:ring-2 focus:ring-[#007AFF]/40"
            />
            <p className="text-[12px] text-[#636366] mt-1 leading-snug">
              Untuk tema/inspirasi, silakan gunakan emoji atau salin tautan dari saluran Suedehead.
            </p>
          </div>

          <div>
            <label className="block font-semibold text-[#1C1C1E] mb-1">
              5. Catatan tambahan
            </label>
            <textarea
              rows={2}
              value={catatanTambahan}
              onChange={(e) => setCatatanTambahan(e.target.value)}
              placeholder="Tulis catatan tambahan jika ada..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F4F6] text-[#1C1C1E] resize-none focus:outline-none focus:ring-2 focus:ring-[#007AFF]/40"
            />
          </div>
        </div>

        {/* Submit to Penjual WhatsApp (+62 881-0233-44740) with Dynamic Total */}
        <div className="p-4 border-t border-black/5 bg-white shrink-0 space-y-2.5">
          <div className="flex items-center justify-between text-[13px] px-0.5">
            <span className="text-[#636366] font-medium">Total Biaya</span>
            <span className="text-[15px] font-bold text-[#1C1C1E] tabular-nums">
              {formatRupiah(totalBiaya)}
            </span>
          </div>
          <a
            href={buildWaUrl(compiledSellerMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full py-3 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-white text-[14px] font-bold text-center shadow-sm transition-transform active:scale-[0.98]"
          >
            Kirim Pesanan ke Penjual ↗
          </a>
        </div>
      </div>
    </div>
  );
}

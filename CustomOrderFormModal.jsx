import React, { useMemo, useState } from 'react';

// ============================================================================
// CUSTOM ORDER TEXT FORM MODAL (WORDING, SETUP & SELF PROMOTE + ADD-ONS + TOTAL)
// ============================================================================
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

  // Self Promote Greetings state
  const [greetingsOption, setGreetingsOption] = useState("Tidak menggunakan greetings");
  const isSelfPromote = orderInfo.folderKey === "selfPromote";
  const wantsGreetings = isSelfPromote && greetingsOption === "Tambahkan Greetings";
  const greetingsFee = wantsGreetings
    ? orderInfo.pkgKey === "medium"
      ? 3500
      : 2000
    : 0;

  // Multi-item add-ons ("Ada tambahan lain?")
  const extraCatalog = useMemo(() => {
    const entries = [];
    ['wording', 'setup', 'selfPromote'].forEach((fKey) => {
      const folder = pricelistData[fKey];
      ['short', 'medium'].forEach((pKey) => {
        const pkg = folder[pKey];
        const isPrimary = fKey === orderInfo.folderKey && pKey === orderInfo.pkgKey;
        if (!isPrimary) {
          entries.push({
            id: `${fKey}_${pKey}`,
            label: `${folder.title} (${pkg.name})`,
            price: pkg.price,
          });
        }
      });
    });
    return entries;
  }, [pricelistData, orderInfo.folderKey, orderInfo.pkgKey]);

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
    return orderInfo.pkgPrice + greetingsFee + extrasSum;
  }, [orderInfo.pkgPrice, greetingsFee, selectedExtraItems]);

  const compiledSellerMessage = useMemo(() => {
    const lines = [
      `Halo ${brandName}, aku mau custom:`,
      `Nama Customer: ${namaCustomer.trim() || "-"}`,
      `Number Customer: ${numberCustomer.trim() || "-"}`,
      `Item Order: ${itemOrder.trim() || "-"} (${formatRupiah(orderInfo.pkgPrice)})`,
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

    lines.push(`4. Add theme/inspo: ${themeInspo.trim() || "-"}`);
    lines.push(`5. Catatan tambahan: ${catatanTambahan.trim() || "-"}`);
    lines.push(`Total Biaya: ${formatRupiah(totalBiaya)}`);

    return lines.join("\n");
  }, [
    brandName,
    namaCustomer,
    numberCustomer,
    itemOrder,
    orderInfo.pkgPrice,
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
              1. Nama Customer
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
              2. Number Customer
            </label>
            <input
              type="text"
              value={numberCustomer}
              onChange={(e) => setNumberCustomer(e.target.value)}
              placeholder="Contoh: 0881xxxxxxxx"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F4F6] text-[#1C1C1E] focus:outline-none focus:ring-2 focus:ring-[#007AFF]/40"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#1C1C1E] mb-1">
              3. Item Order
            </label>
            <input
              type="text"
              value={itemOrder}
              onChange={(e) => setItemOrder(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F4F6] text-[#1C1C1E] font-medium focus:outline-none focus:ring-2 focus:ring-[#007AFF]/40"
            />
          </div>

          {/* Greetings Option for Self Promote (+Rp 2.000 Short / +Rp 3.500 Medium) */}
          {isSelfPromote && (
            <div className="p-3 rounded-xl bg-[#F4F4F6] space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-[#1C1C1E]">Opsi Greetings</span>
                <span className="text-[12px] font-semibold text-[#007AFF]">
                  {orderInfo.pkgKey === "medium" ? "+Rp 3.500 (Medium)" : "+Rp 2.000 (Short)"}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {["Tambahkan Greetings", "Tidak menggunakan Greetings"].map((opt) => {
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

          {/* "Ada tambahan lain?" Section */}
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

          <div>
            <label className="block font-semibold text-[#1C1C1E] mb-1">
              4. Add theme/inspo
            </label>
            <input
              type="text"
              value={themeInspo}
              onChange={(e) => setThemeInspo(e.target.value)}
              placeholder="Emoji atau link dari channel Suedehead"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F4F6] text-[#1C1C1E] focus:outline-none focus:ring-2 focus:ring-[#007AFF]/40"
            />
            <p className="text-[12px] text-[#636366] mt-1 leading-snug">
              Untuk Theme/Inspo silakan gunakan emoji atau salin link dari channel Suedehead.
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

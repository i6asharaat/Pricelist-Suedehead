import React, { useState } from 'react';
import CustomOrderFormModal from './CustomOrderFormModal';

// ============================================================================
// 1. PRICELIST APP VIEW (WORDING ONLY, SETUP & SELF PROMOTE + CUSTOM ORDER BOX)
// ============================================================================
export default function PricelistAppView({ data, onClose, formatRupiah, buildWaUrl }) {
  const [selectedFolder, setSelectedFolder] = useState('wording');
  const [expandedPkg, setExpandedPkg] = useState({ short: true, medium: true });
  const [previewPhoto, setPreviewPhoto] = useState(null);
  const [orderModal, setOrderModal] = useState(null);

  const folderKeys = ['wording', 'setup', 'selfPromote'];
  const activeCategory = data.pricelist[selectedFolder];

  const handleSelectFolder = (key) => {
    setSelectedFolder(key);
    setExpandedPkg({ short: true, medium: true });
  };

  const togglePackage = (pkgKey) => {
    setExpandedPkg((prev) => ({ ...prev, [pkgKey]: !prev[pkgKey] }));
  };

  const openOrderForm = (pkgKey, pkg) => {
    setOrderModal({
      folderKey: selectedFolder,
      folderTitle: activeCategory.title,
      pkgKey,
      pkgName: pkg.name,
      pkgPrice: pkg.price,
      hasGreetingsOption: Boolean(activeCategory.hasGreetingsOption),
    });
  };

  return (
    <div className="flex-1 bg-[#F9F9F8] flex flex-col overflow-hidden relative">
      {/* Top Navigation */}
      <div className="px-4 pt-3 pb-2.5 bg-white/90 backdrop-blur-md border-b border-black/5 flex items-center justify-between shrink-0">
        <button
          onClick={onClose}
          className="text-[13px] font-semibold text-[#007AFF] flex items-center gap-1 cursor-pointer transition-opacity hover:opacity-75"
        >
          <span>‹</span>
          <span>Home</span>
        </button>
        <span className="text-[15px] font-bold text-[#1C1C1E]">Price list</span>
        <div className="w-10" />
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar p-3.5 space-y-4">
        {/* 3 Folders: Wording Only, Setup, Self Promote */}
        <div className="grid grid-cols-3 gap-2">
          {folderKeys.map((key) => {
            const folder = data.pricelist[key];
            const isSelected = selectedFolder === key;
            return (
              <button
                key={key}
                onClick={() => handleSelectFolder(key)}
                className={`smooth-fade-slide p-2.5 rounded-[16px] text-left border cursor-pointer ${
                  isSelected
                    ? 'bg-[#1C1C1E] text-white border-[#1C1C1E] shadow-md scale-[1.02]'
                    : 'bg-white text-[#1C1C1E] border-black/5 hover:border-black/15'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[9px] font-semibold uppercase tracking-wider opacity-60">
                    Folder
                  </span>
                  <span
                    className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full ${
                      isSelected ? 'bg-white/15 text-white' : 'bg-[#F2F2F7] text-[#8E8E93]'
                    }`}
                  >
                    2 Paket
                  </span>
                </div>
                <div className="text-[12px] font-bold leading-snug">{folder.title}</div>
                <div
                  className={`text-[10px] mt-0.5 line-clamp-1 ${
                    isSelected ? 'text-white/70' : 'text-[#8E8E93]'
                  }`}
                >
                  {folder.subtitle}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Folder Details (Smooth CSS Transition on Switch) */}
        <div key={selectedFolder} className="smooth-fade-slide space-y-4">
          <div className="bg-white rounded-[20px] divide-y divide-black/5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] overflow-hidden">
            {['short', 'medium'].map((pkgKey) => {
              const pkg = activeCategory[pkgKey];
              const isOpen = Boolean(expandedPkg[pkgKey]);
              return (
                <div key={pkgKey} className="p-4 space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => togglePackage(pkgKey)}
                      className="text-left flex-1 cursor-pointer group"
                    >
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#8E8E93]">
                          {activeCategory.title}
                        </span>
                        <span className="text-[10px] text-[#8E8E93] transition-transform duration-300">
                          {isOpen ? '▾' : '▸'}
                        </span>
                      </div>
                      <h3 className="text-[15px] font-bold text-[#1C1C1E] group-hover:text-[#007AFF] transition-colors">
                        {pkg.name}
                      </h3>
                    </button>

                    <div className="text-right shrink-0">
                      <div className="text-[15px] font-bold text-[#1C1C1E] tabular-nums">
                        {formatRupiah(pkg.price)}
                      </div>
                      <button
                        type="button"
                        onClick={() => openOrderForm(pkgKey, pkg)}
                        className="mt-1 px-2.5 py-1 rounded-full bg-[#007AFF] hover:bg-[#0066D6] text-white text-[11px] font-semibold transition-transform active:scale-95 cursor-pointer"
                      >
                        Pesan Form
                      </button>
                    </div>
                  </div>

                  {/* Smooth Collapsible Package Description */}
                  <div
                    style={{
                      maxHeight: isOpen ? '160px' : '0px',
                      opacity: isOpen ? 1 : 0,
                      transition:
                        'max-height 0.38s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease',
                    }}
                    className="overflow-hidden"
                  >
                    <p className="text-[12px] text-[#636366] leading-relaxed pt-0.5">
                      {pkg.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Neat 5-Photo Showcase Grid */}
          <div className="bg-white rounded-[20px] p-3 shadow-[0_2px_10px_rgba(0,0,0,0.03)] space-y-2.5">
            <div className="px-0.5 flex items-center justify-between">
              <span className="text-[12px] font-bold text-[#1C1C1E]">
                Galeri {activeCategory.title}
              </span>
              <span className="text-[11px] text-[#8E8E93]">
                {activeCategory.photos.slice(0, 5).length} Foto
              </span>
            </div>

            <div className="grid grid-cols-6 gap-2">
              {activeCategory.photos.slice(0, 5).map((photoUrl, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setPreviewPhoto(photoUrl)}
                  className={`gallery-photo-card rounded-[12px] overflow-hidden bg-[#EAEAE6] cursor-pointer focus:outline-none ${
                    index < 2 ? 'col-span-3 aspect-[4/3]' : 'col-span-2 aspect-square'
                  }`}
                >
                  <img
                    src={photoUrl}
                    alt={`${activeCategory.title} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Photo Zoom Lightbox */}
      {previewPhoto && (
        <div
          onClick={() => setPreviewPhoto(null)}
          className="smooth-fade-slide absolute inset-0 z-40 bg-black/90 flex items-center justify-center p-4 cursor-pointer"
        >
          <img
            src={previewPhoto}
            alt="Preview"
            className="max-w-full max-h-[80%] rounded-2xl object-contain"
          />
        </div>
      )}

      {/* Custom Order Form Box Modal (Wording, Setup, & Self Promote) */}
      {orderModal && (
        <CustomOrderFormModal
          pricelistData={data.pricelist}
          orderInfo={orderModal}
          brandName={data.brandName}
          formatRupiah={formatRupiah}
          buildWaUrl={buildWaUrl}
          onClose={() => setOrderModal(null)}
        />
      )}
    </div>
  );
}

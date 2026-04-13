"use client";

import { QRHistoryItem, QRConfig } from "@/types/qr";

interface HistoryPanelProps {
  items: QRHistoryItem[];
  onLoad: (item: QRHistoryItem) => void;
  onDelete: (id: string) => void;
  onClear: () => void;
}

export default function HistoryPanel({
  items,
  onLoad,
  onDelete,
  onClear,
}: HistoryPanelProps) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 px-8">
        <div className="w-16 h-16 rounded-2xl bg-ink-50 flex items-center justify-center mb-5">
          <span className="text-2xl opacity-40">📋</span>
        </div>
        <p className="text-ink-500 font-semibold text-base mb-1">
          Hali hech narsa saqlanmagan
        </p>
        <p className="text-ink-400 text-sm text-center max-w-xs">
          QR code yaratib, "Saqlash" tugmasini bosing — bu yerda ko'rinadi
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <p className="text-sm text-ink-400 font-medium">
          {items.length} ta saqlangan
        </p>
        <button
          onClick={onClear}
          className="text-xs text-coral font-semibold hover:text-red-700 transition-colors
                     px-3 py-1.5 rounded-md hover:bg-red-50"
        >
          Barchasini o'chirish
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className="group bg-white rounded-xl border border-ink-100 p-4 
                       hover:border-ink-200 hover:shadow-md transition-all cursor-pointer
                       animate-slide-up"
            style={{ animationDelay: `${idx * 40}ms` }}
            onClick={() => onLoad(item)}
          >
            {/* Color dots preview */}
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="font-bold text-ink-800 text-sm leading-tight">
                  {item.name || "Nomsiz"}
                </h4>
                <p className="text-xs text-ink-400 mt-0.5 truncate max-w-[180px]">
                  {item.url}
                </p>
              </div>
              <div className="flex gap-1">
                <span
                  className="w-4 h-4 rounded-full border border-ink-100 shrink-0"
                  style={{ backgroundColor: item.dotColor }}
                />
                <span
                  className="w-4 h-4 rounded-full border border-ink-100 shrink-0"
                  style={{ backgroundColor: item.bgColor }}
                />
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mb-3">
              {item.frameStyle !== "none" && (
                <span className="px-2 py-0.5 text-[10px] font-semibold rounded-md bg-accent/10 text-accent">
                  {item.frameStyle}
                </span>
              )}
              <span className="px-2 py-0.5 text-[10px] font-semibold rounded-md bg-ink-50 text-ink-500">
                EC: {item.ecLevel}
              </span>
            </div>

            {/* Date & actions */}
            <div className="flex items-center justify-between">
              <time className="text-[11px] text-ink-300">
                {formatDate(item.createdAt)}
              </time>
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onLoad(item);
                  }}
                  className="px-2.5 py-1 text-[11px] font-semibold rounded-md 
                             bg-accent/10 text-accent hover:bg-accent/20 transition-colors"
                >
                  Yuklash
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(item.id);
                  }}
                  className="px-2 py-1 text-[11px] font-semibold rounded-md 
                             bg-red-50 text-coral hover:bg-red-100 transition-colors"
                >
                  ✕
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("uz-UZ", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

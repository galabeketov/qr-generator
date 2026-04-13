"use client";

import { useState, useEffect, useCallback } from "react";
import { QRConfig, QRHistoryItem, DEFAULT_CONFIG } from "@/types/qr";
import {
  getHistory,
  saveToHistory,
  deleteFromHistory,
  clearHistory,
} from "@/lib/storage";
import { downloadQR } from "@/lib/download";
import QRPreview from "@/components/QRPreview";
import ControlPanel from "@/components/ControlPanel";
import HistoryPanel from "@/components/HistoryPanel";

type Tab = "create" | "history";

export default function Home() {
  const [config, setConfig] = useState<QRConfig>({
    ...DEFAULT_CONFIG,
    url: "",
    name: "",
  });
  const [history, setHistory] = useState<QRHistoryItem[]>([]);
  const [activeTab, setActiveTab] = useState<Tab>("create");
  const [saved, setSaved] = useState(false);

  // Load history on mount
  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const updateConfig = useCallback((updates: Partial<QRConfig>) => {
    setConfig((prev) => ({ ...prev, ...updates }));
    setSaved(false);
  }, []);

  const handleSave = useCallback(() => {
    if (!config.url) return;
    const item = saveToHistory(config);
    setHistory(getHistory());
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }, [config]);

  const handleLoad = useCallback((item: QRHistoryItem) => {
    const { id, createdAt, ...rest } = item;
    setConfig(rest);
    setActiveTab("create");
  }, []);

  const handleDelete = useCallback((id: string) => {
    deleteFromHistory(id);
    setHistory(getHistory());
  }, []);

  const handleClear = useCallback(() => {
    if (window.confirm("Barcha tarix o'chirilsinmi?")) {
      clearHistory();
      setHistory([]);
    }
  }, []);

  const handleDownload = useCallback(
    (format: "png" | "svg") => {
      const filename = config.name
        ? config.name.toLowerCase().replace(/\s+/g, "-")
        : "qr-code";
      downloadQR("qr-preview", filename, format);
    },
    [config.name],
  );

  return (
    <div className="min-h-screen">
      {/* ─── Header ─── */}
      <header className="border-b border-ink-200/60 bg-white/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-lg bg-ink-900 flex items-center justify-center
                             text-white font-extrabold text-sm tracking-tight"
              >
                QR
              </div>
              <div>
                <h1 className="text-base font-extrabold text-ink-900 tracking-tight leading-none">
                  QR Generator
                </h1>
                <p className="text-[11px] text-ink-400 font-medium">
                  Bepul · Reklama yo'q · Open Source
                </p>
              </div>
            </div>

            {/* Tabs */}
            <nav className="flex">
              <button
                onClick={() => setActiveTab("create")}
                className={`px-5 py-2 text-sm font-semibold rounded-lg transition-all ${
                  activeTab === "create"
                    ? "bg-ink-900 text-white"
                    : "text-ink-400 hover:text-ink-700 hover:bg-ink-50"
                }`}
              >
                Yaratish
              </button>
              <button
                onClick={() => setActiveTab("history")}
                className={`px-5 py-2 text-sm font-semibold rounded-lg transition-all flex items-center gap-1.5 ${
                  activeTab === "history"
                    ? "bg-ink-900 text-white"
                    : "text-ink-400 hover:text-ink-700 hover:bg-ink-50"
                }`}
              >
                Tarix
                {history.length > 0 && (
                  <span
                    className={`text-[11px] font-bold px-1.5 py-0.5 rounded-full ${
                      activeTab === "history"
                        ? "bg-white/20 text-white"
                        : "bg-ink-100 text-ink-500"
                    }`}
                  >
                    {history.length}
                  </span>
                )}
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* ─── Main Content ─── */}
      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        {activeTab === "create" ? (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 items-start">
            {/* Left: Controls */}
            <div className="animate-fade-in">
              <ControlPanel config={config} onChange={updateConfig} />
            </div>

            {/* Right: Preview (sticky) */}
            <div className="lg:sticky lg:top-24 space-y-4 animate-slide-up">
              {/* Preview card */}
              <div className="bg-white rounded-2xl border border-ink-100 p-8 flex flex-col items-center">
                <p className="text-[11px] font-semibold text-ink-300 uppercase tracking-[3px] mb-5">
                  Preview
                </p>

                <div
                  className={`transition-transform duration-300 ${
                    config.transparentBg
                      ? "bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%2210%22%20height%3D%2210%22%20fill%3D%22%23eee%22%2F%3E%3Crect%20x%3D%2210%22%20y%3D%2210%22%20width%3D%2210%22%20height%3D%2210%22%20fill%3D%22%23eee%22%2F%3E%3C%2Fsvg%3E')] rounded-xl p-2"
                      : ""
                  }`}
                >
                  <QRPreview config={config} />
                </div>

                {config.url && (
                  <p className="text-xs text-ink-400 mt-4 text-center break-all max-w-[280px] leading-relaxed">
                    {config.url}
                  </p>
                )}
              </div>

              {/* Action buttons */}
              <div className="flex gap-2.5">
                <button
                  onClick={() => handleDownload("png")}
                  disabled={!config.url}
                  className="flex-1 py-3 rounded-xl bg-ink-900 text-white text-sm font-bold
                             hover:bg-ink-800 active:scale-[0.98] transition-all
                             disabled:opacity-30 disabled:cursor-not-allowed
                             shadow-lg shadow-ink-900/20"
                >
                  ↓ PNG yuklab olish
                </button>
                <button
                  onClick={() => handleDownload("svg")}
                  disabled={!config.url}
                  className="py-3 px-5 rounded-xl border border-ink-200 text-sm font-bold
                             text-ink-600 hover:bg-ink-50 active:scale-[0.98] transition-all
                             disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  SVG
                </button>
              </div>

              {/* Save button */}
              <button
                onClick={handleSave}
                disabled={!config.url}
                className={`w-full py-3 rounded-xl text-sm font-bold transition-all
                           active:scale-[0.98] disabled:opacity-30 disabled:cursor-not-allowed ${
                             saved
                               ? "bg-emerald/10 text-emerald border border-emerald/30"
                               : "border border-ink-200 text-ink-500 hover:bg-ink-50 hover:text-ink-700"
                           }`}
              >
                {saved ? "✓ Saqlandi!" : "+ Tarixga saqlash"}
              </button>
            </div>
          </div>
        ) : (
          <div className="animate-fade-in">
            <HistoryPanel
              items={history}
              onLoad={handleLoad}
              onDelete={handleDelete}
              onClear={handleClear}
            />
          </div>
        )}
      </main>

      {/* ─── Footer ─── */}
      <footer className="border-t border-ink-100 mt-16 py-6">
        <p className="text-center text-xs text-ink-300">
          Built with Next.js, Tailwind CSS & qrcode.react
        </p>
      </footer>
    </div>
  );
}

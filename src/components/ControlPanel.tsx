"use client";

import { QRConfig, EC_LEVELS, FrameStyle } from "@/types/qr";
import ColorPicker from "./ColorPicker";

interface ControlPanelProps {
  config: QRConfig;
  onChange: (updates: Partial<QRConfig>) => void;
}

/* ───── Small reusable section wrapper ───── */
function Section({
  icon,
  title,
  children,
}: {
  icon: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-xl border border-ink-100 p-5 hover:border-ink-200 transition-colors">
      <div className="flex items-center gap-2.5 mb-4">
        <span className="text-base">{icon}</span>
        <h3 className="text-sm font-bold text-ink-800 tracking-tight">{title}</h3>
      </div>
      {children}
    </div>
  );
}

/* ───── Pill-style selector ───── */
function PillSelect<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string; sub?: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
            value === opt.value
              ? "bg-ink-900 text-white shadow-md"
              : "bg-ink-50 text-ink-500 hover:bg-ink-100 hover:text-ink-700"
          }`}
        >
          {opt.label}
          {opt.sub && (
            <span className="block text-[10px] font-normal opacity-70 mt-0.5">
              {opt.sub}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

/* ───── Main ControlPanel ───── */
export default function ControlPanel({ config, onChange }: ControlPanelProps) {
  return (
    <div className="space-y-4">
      {/* URL & Name */}
      <Section icon="🔗" title="Content">
        <div className="space-y-3">
          <div>
            <label className="block text-[11px] font-semibold text-ink-400 uppercase tracking-wider mb-1.5">
              URL
            </label>
            <input
              type="url"
              value={config.url}
              onChange={(e) => onChange({ url: e.target.value })}
              placeholder="https://example.com"
              className="w-full px-4 py-3 rounded-lg border border-ink-200 text-sm text-ink-800
                         placeholder:text-ink-300 focus:border-accent focus:ring-2 focus:ring-accent/10
                         bg-ink-50/50 font-medium"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-ink-400 uppercase tracking-wider mb-1.5">
              Name (ixtiyoriy)
            </label>
            <input
              type="text"
              value={config.name}
              onChange={(e) => onChange({ name: e.target.value })}
              placeholder="My QR Code"
              className="w-full px-4 py-2.5 rounded-lg border border-ink-200 text-sm text-ink-800
                         placeholder:text-ink-300 focus:border-accent focus:ring-2 focus:ring-accent/10"
            />
          </div>
        </div>
      </Section>

      {/* Colors */}
      <Section icon="🎨" title="Ranglar">
        <div className="flex flex-wrap gap-3">
          <ColorPicker
            value={config.dotColor}
            onChange={(dotColor) => onChange({ dotColor })}
            label="QR rangi"
          />
          <ColorPicker
            value={config.bgColor}
            onChange={(bgColor) => onChange({ bgColor })}
            label="Fon"
          />
        </div>
        <label className="flex items-center gap-2.5 mt-3 cursor-pointer group">
          <input
            type="checkbox"
            checked={config.transparentBg}
            onChange={(e) => onChange({ transparentBg: e.target.checked })}
            className="w-4 h-4 rounded border-ink-300 text-accent focus:ring-accent/30"
          />
          <span className="text-sm text-ink-500 group-hover:text-ink-700 transition-colors">
            Transparent fon
          </span>
        </label>
      </Section>

      {/* Frame */}
      <Section icon="🖼" title="Frame">
        <PillSelect<FrameStyle>
          options={[
            { value: "none", label: "Yo'q" },
            { value: "simple", label: "Oddiy" },
            { value: "rounded", label: "Yumaloq" },
            { value: "banner", label: "Banner" },
          ]}
          value={config.frameStyle}
          onChange={(frameStyle) => onChange({ frameStyle })}
        />

        {config.frameStyle !== "none" && (
          <div className="mt-4 space-y-3 animate-fade-in">
            <div>
              <label className="block text-[11px] font-semibold text-ink-400 uppercase tracking-wider mb-1.5">
                Label text
              </label>
              <input
                type="text"
                value={config.scanText}
                onChange={(e) => onChange({ scanText: e.target.value })}
                placeholder="SCAN ME"
                className="w-full px-4 py-2.5 rounded-lg border border-ink-200 text-sm text-ink-800
                           placeholder:text-ink-300 focus:border-accent focus:ring-2 focus:ring-accent/10"
              />
            </div>
            <ColorPicker
              value={config.frameColor}
              onChange={(frameColor) => onChange({ frameColor })}
              label="Frame rangi"
            />
          </div>
        )}
      </Section>

      {/* Error Correction */}
      <Section icon="🛡" title="Error Correction">
        <PillSelect
          options={EC_LEVELS.map((l) => ({
            value: l.value,
            label: l.value,
            sub: l.percent,
          }))}
          value={config.ecLevel}
          onChange={(ecLevel) => onChange({ ecLevel })}
        />
        <p className="text-xs text-ink-400 mt-2.5 leading-relaxed">
          Yuqori daraja = ko'proq xatolik tuzatish, lekin QR code murakkabroq
          bo'ladi.
        </p>
      </Section>
    </div>
  );
}

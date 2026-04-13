"use client";

import { useState, useRef, useEffect } from "react";
import { PRESET_COLORS } from "@/types/qr";

interface ColorPickerProps {
  value: string;
  onChange: (color: string) => void;
  label: string;
}

export default function ColorPicker({ value, onChange, label }: ColorPickerProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative flex-1 min-w-[140px]">
      <label className="block text-[11px] font-semibold text-ink-400 uppercase tracking-wider mb-1.5">
        {label}
      </label>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg border border-ink-200 
                   hover:border-ink-300 bg-white focus:ring-2 focus:ring-accent/20 focus:border-accent"
      >
        <span
          className="w-5 h-5 rounded-md border border-ink-200 shrink-0"
          style={{ backgroundColor: value }}
        />
        <span className="text-sm font-mono text-ink-600">{value}</span>
      </button>

      {open && (
        <div className="absolute z-50 top-full left-0 mt-2 p-3 bg-white rounded-xl shadow-xl 
                        border border-ink-100 animate-scale-in min-w-[220px]">
          <div className="grid grid-cols-6 gap-1.5 mb-3">
            {PRESET_COLORS.map((c) => (
              <button
                key={c}
                onClick={() => {
                  onChange(c);
                  setOpen(false);
                }}
                className={`w-7 h-7 rounded-md border-2 transition-transform hover:scale-110 ${
                  value === c
                    ? "border-accent shadow-md scale-110"
                    : "border-transparent"
                }`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              className="w-8 h-8 rounded-md cursor-pointer border-0 p-0"
            />
            <input
              type="text"
              value={value}
              onChange={(e) => {
                const v = e.target.value;
                if (/^#[0-9a-fA-F]{0,6}$/.test(v)) onChange(v);
              }}
              className="flex-1 px-2 py-1.5 text-sm font-mono rounded-md border border-ink-200 
                         bg-ink-50 focus:border-accent focus:ring-1 focus:ring-accent/20"
              maxLength={7}
            />
          </div>
        </div>
      )}
    </div>
  );
}

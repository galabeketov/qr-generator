export type ErrorCorrectionLevel = "L" | "M" | "Q" | "H";

export type PatternStyle = "squares" | "dots" | "rounded";

export type CornerStyle = "square" | "rounded" | "circle";

export type FrameStyle = "none" | "simple" | "rounded" | "banner";

export interface QRConfig {
  url: string;
  name: string;
  dotColor: string;
  bgColor: string;
  cornerColor: string;
  patternStyle: PatternStyle;
  cornerStyle: CornerStyle;
  frameStyle: FrameStyle;
  frameColor: string;
  scanText: string;
  ecLevel: ErrorCorrectionLevel;
  transparentBg: boolean;
  size: number;
}

export interface QRHistoryItem extends QRConfig {
  id: string;
  createdAt: string;
}

export const DEFAULT_CONFIG: QRConfig = {
  url: "",
  name: "",
  dotColor: "#18181b",
  bgColor: "#ffffff",
  cornerColor: "#18181b",
  patternStyle: "squares",
  cornerStyle: "square",
  frameStyle: "none",
  frameColor: "#18181b",
  scanText: "SCAN ME",
  ecLevel: "M",
  transparentBg: false,
  size: 256,
};

export const PRESET_COLORS = [
  "#18181b",
  "#1e3a5f",
  "#1e40af",
  "#2563eb",
  "#7c3aed",
  "#be185d",
  "#dc2626",
  "#ea580c",
  "#ca8a04",
  "#16a34a",
  "#0d9488",
  "#0891b2",
];

export const EC_LEVELS: { value: ErrorCorrectionLevel; label: string; percent: string }[] = [
  { value: "L", label: "Low", percent: "7%" },
  { value: "M", label: "Medium", percent: "15%" },
  { value: "Q", label: "Quartile", percent: "25%" },
  { value: "H", label: "High", percent: "30%" },
];

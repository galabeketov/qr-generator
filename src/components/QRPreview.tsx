"use client";

import { QRCodeSVG } from "qrcode.react";
import { QRConfig } from "@/types/qr";

interface QRPreviewProps {
  config: QRConfig;
}

export default function QRPreview({ config }: QRPreviewProps) {
  const {
    url,
    dotColor,
    bgColor,
    cornerColor,
    ecLevel,
    transparentBg,
    frameStyle,
    frameColor,
    scanText,
    size,
  } = config;

  if (!url) {
    return (
      <div className="flex items-center justify-center w-full aspect-square rounded-2xl border-2 border-dashed border-ink-200">
        <p className="text-ink-400 text-sm font-medium">URL kiriting</p>
      </div>
    );
  }

  const qrSize = frameStyle !== "none" ? size - 48 : size;
  const effectiveBg = transparentBg ? "transparent" : bgColor;

  const renderQR = () => (
    <QRCodeSVG
      value={url}
      size={qrSize}
      bgColor={effectiveBg}
      fgColor={dotColor}
      level={ecLevel}
      marginSize={2}
    />
  );

  // No frame
  if (frameStyle === "none") {
    return (
      <div
        id="qr-preview"
        className="inline-flex rounded-xl overflow-hidden shadow-lg"
        style={{ background: effectiveBg }}
      >
        {renderQR()}
      </div>
    );
  }

  // With frame
  return (
    <div id="qr-preview" className="inline-flex flex-col items-center">
      <svg
        viewBox={`0 0 ${size + 32} ${size + (frameStyle === "banner" ? 56 : 48)}`}
        width={size + 32}
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Frame background */}
        {frameStyle === "simple" && (
          <>
            <rect
              x="1"
              y="1"
              width={size + 30}
              height={size + 46}
              rx="12"
              fill={effectiveBg}
              stroke={frameColor}
              strokeWidth="2"
            />
            {/* Scan text */}
            <text
              x={(size + 32) / 2}
              y={size + 32}
              textAnchor="middle"
              fontFamily="'DM Sans', sans-serif"
              fontSize="14"
              fontWeight="700"
              fill={frameColor}
              letterSpacing="2"
            >
              {scanText}
            </text>
          </>
        )}

        {frameStyle === "rounded" && (
          <>
            <rect
              x="1"
              y="1"
              width={size + 30}
              height={size + 46}
              rx="20"
              fill={effectiveBg}
              stroke={frameColor}
              strokeWidth="2"
              strokeDasharray="6 3"
            />
            <rect
              x={(size + 32) / 2 - 52}
              y={size + 16}
              width="104"
              height="28"
              rx="14"
              fill={frameColor}
            />
            <text
              x={(size + 32) / 2}
              y={size + 35}
              textAnchor="middle"
              fontFamily="'DM Sans', sans-serif"
              fontSize="12"
              fontWeight="600"
              fill="white"
            >
              {scanText}
            </text>
          </>
        )}

        {frameStyle === "banner" && (
          <>
            <rect
              x="0"
              y="0"
              width={size + 32}
              height={size + 56}
              rx="12"
              fill={effectiveBg}
            />
            <rect
              x="0"
              y={size + 12}
              width={size + 32}
              height="44"
              rx="0"
              fill={frameColor}
            />
            {/* Bottom rounded corners */}
            <rect
              x="0"
              y={size + 24}
              width={size + 32}
              height="32"
              rx="12"
              fill={frameColor}
            />
            <text
              x={(size + 32) / 2}
              y={size + 42}
              textAnchor="middle"
              fontFamily="'DM Sans', sans-serif"
              fontSize="15"
              fontWeight="800"
              fill="white"
              letterSpacing="3"
            >
              {scanText}
            </text>
          </>
        )}

        {/* QR Code embedded as foreignObject */}
        <foreignObject
          x="16"
          y="12"
          width={qrSize + 8}
          height={qrSize + 8}
        >
          <div
            // @ts-ignore xmlns required for foreignObject
            xmlns="http://www.w3.org/1999/xhtml"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
              height: "100%",
            }}
          >
            {renderQR()}
          </div>
        </foreignObject>
      </svg>
    </div>
  );
}

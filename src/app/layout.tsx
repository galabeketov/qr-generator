import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "QR Generator — Professional QR Codes, Free",
  description:
    "Chiroyli QR code yarating, sozlang va yuklab oling. Bepul, reklama yo'q.",
  openGraph: {
    title: "QR Generator",
    description: "Professional QR codes, free & open source",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz">
      <body className="antialiased bg-ink-50 text-ink-800 min-h-screen">
        {children}
      </body>
    </html>
  );
}

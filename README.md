# QR Generator

Professional QR code generator — bepul, reklama yo'q, open source.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6)

## Features

- **QR Code yaratish** — istalgan URL uchun QR code generatsiya
- **Ranglar sozlash** — QR rangi, fon rangi, preset va custom ranglar
- **Frame tanlash** — 4 xil frame: oddiy, yumaloq, banner, yoki frame yo'q
- **Error correction** — L, M, Q, H darajalar
- **Transparent fon** — kerak bo'lsa fonsiz QR code
- **PNG / SVG yuklab olish** — 4x sifatli PNG yoki vektor SVG
- **Tarix** — barcha yaratilgan QR codelar localStorage'da saqlanadi
- **Responsive** — mobil va desktop'da ishlaydi

## Tech Stack

- **Next.js 14** — App Router
- **TypeScript** — type safety
- **Tailwind CSS 3.4** — styling
- **qrcode.react** — QR code rendering
- **localStorage** — tarix saqlash

## Ishga tushirish

```bash
# Dependencies o'rnatish
npm install

# Development server
npm run dev

# Production build
npm run build
npm start
```

## Vercel'ga deploy

```bash
# Vercel CLI orqali
npx vercel

# yoki GitHub repo'ni Vercel'ga ulang — avtomatik deploy
```

## Project tuzilishi

```
src/
├── app/
│   ├── globals.css      # Global styles + Tailwind
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Main page (app shell)
├── components/
│   ├── ColorPicker.tsx  # Color picker with presets
│   ├── ControlPanel.tsx # All QR customization controls
│   ├── HistoryPanel.tsx # Saved QR codes list
│   └── QRPreview.tsx    # QR code rendering with frame
├── lib/
│   ├── download.ts      # PNG/SVG export utility
│   └── storage.ts       # localStorage CRUD
└── types/
    └── qr.ts            # TypeScript types & constants
```

## License

MIT

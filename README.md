# 💍 دعوة زفاف — Arabic Wedding Invitation Website

A premium, romantic, fully Arabic wedding invitation website.
Built with **Next.js 14**, **TailwindCSS**, **Framer Motion**, and **TypeScript**.

---

## 📁 Project Structure

```
wedding-invitation/
├── public/
│   ├── music/
│   │   └── wedding-song.mp3   ← Your wedding song
│   ├── images/
│   │   ├── bride.jpg          ← Bride photo
│   │   ├── groom.jpg          ← Groom photo
│   │   ├── gallery-1.jpg      ← Gallery photo 1
│   │   ├── gallery-2.jpg      ← Gallery photo 2
│   │   ├── gallery-3.jpg      ← Gallery photo 3
│   │   ├── gallery-4.jpg      ← Gallery photo 4
│   │   └── background.jpg     ← Background image
│   └── qr/
│       └── wedding-qr.png     ← QR code image
├── src/
│   ├── config/
│   │   ├── weddingData.ts     ← ⭐ EDIT ALL WEDDING DETAILS HERE
│   │   └── emailjsConfig.ts   ← EmailJS keys
│   ├── components/            ← All page sections
│   ├── hooks/                 ← Notification logic
│   └── app/                   ← Next.js pages
└── README.md
```

---

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ✏️ Customization

All content lives in **`src/config/weddingData.ts`** — edit names, dates, venues, story text, and image paths there.

For the guest wishes form, fill in your EmailJS keys in **`src/config/emailjsConfig.ts`**.

Replace placeholder files in `public/` with your real assets.

import type { Metadata } from "next";
import "./globals.css";
import { weddingData } from "@/config/weddingData";

/*
 * Edit page title and description here
 */
export const metadata: Metadata = {
  title: `${weddingData.bride.name} & ${weddingData.groom.name} — دعوة زفاف`,
  description: `دعوة لحضور حفل زفاف ${weddingData.bride.name} و${weddingData.groom.name}`,
  openGraph: {
    title: `${weddingData.bride.name} & ${weddingData.groom.name} — دعوة زفاف`,
    description: `أنتم مدعوون لحضور حفل زفاف ${weddingData.bride.name} و${weddingData.groom.name}`,
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-cairo antialiased">{children}</body>
    </html>
  );
}

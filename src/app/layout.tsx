// src/app/layout.tsx
import type { Metadata } from "next";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v14-appRouter";
import Header from "@/components/Header";
import "@/app/globals.css";

const SITE_URL = "https://example.com"; 

export const metadata: Metadata = {
  title: {
    default: "CreVision | エンジニア・クリエイターコミュニティ",
    template: "%s | CreVision"
  },
  description: "自分のアイデアをサービスに。チームで本気のものづくりに挑戦し、収益化・事業化を目指すコミュニティです。",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    url: SITE_URL,
    siteName: "CreVision",
    locale: "ja_JP",
    type: "website",
    images: [{ url: "/assets/ogp.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/assets/ogp.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <AppRouterCacheProvider>
          {/* Headerコンポーネントがテーマ、リセットCSS、ナビゲーションをすべて一括管理します */}
          <Header>
            {children}
          </Header>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { Noto_Sans_JP } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ThemeRegistry from "@/theme/ThemeRegistry";
import "@/app/globals.css";

const notoSansJp = Noto_Sans_JP({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "700", "800", "900"],
});

const SITE_URL = "https://example.com";

export const metadata: Metadata = {
  title: {
    default: "CreVision | あなたの欲しいが、今そこに。",
    template: "%s | CreVision",
  },
  description:
    "CreVisionは、エンジニアを中心にアイデアを形にし、実際の事業へつなげるプロダクト開発コミュニティです。",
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
    <html lang="ja" className={notoSansJp.variable}>
      <body>
        <AppRouterCacheProvider>
          <ThemeRegistry>
            <Header />
            {children}
            <Footer />
          </ThemeRegistry>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}

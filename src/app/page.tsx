// src/app/page.tsx
import type { Metadata } from "next";
import { HomeClient } from "@/components/Pages";

// 各ページで名前とdescriptionを自由にカスタム可能
export const metadata: Metadata = {
  title: "ホーム", // layout.tsxのテンプレートと合体して「ホーム | CreVision」になります
  description: "自分のアイデアをサービスに。チームで本気のものづくりに挑戦し、収益化・事業化を目指すコミュニティ CreVision のオフィシャルサイトです。",
  openGraph: {
    title: "ホーム",
    description: "自分のアイデアをサービスに。チームで本気のものづくりに挑戦し、収益化・事業化を目指すコミュニティ CreVision のオフィシャルサイトです。",
  }
};

export default function Page() {
  return <HomeClient />;
}

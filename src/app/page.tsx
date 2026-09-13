import type { Metadata } from "next";
import { HomeClient } from "@/components/Pages";

export const metadata: Metadata = {
  title: "ホーム",
  description:
    "自分のアイデアをサービスに。チームで本気のものづくりに挑戦し、収益化・事業化を目指すコミュニティ CreVision のオフィシャルサイトです。",
};

export default function Page() {
  return <HomeClient />;
}

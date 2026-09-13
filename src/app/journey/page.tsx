import type { Metadata } from "next";
import { JourneyClient } from "@/components/Pages";

export const metadata: Metadata = {
  title: "流れ",
  description: "アイデアを考えるところから、リリース、ユーザー獲得、収益化・事業化までの流れです。",
};

export default function Page() {
  return <JourneyClient />;
}

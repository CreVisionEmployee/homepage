import type { Metadata } from "next";
import { VisionClient } from "@/components/Pages";

export const metadata: Metadata = {
  title: "ビジョン",
  description: "勉強やコーディングだけで終わらず、使ってもらえるものを作り、事業を生み出す場所です。",
};

export default function Page() {
  return <VisionClient />;
}

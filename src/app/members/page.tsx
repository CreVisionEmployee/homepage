import type { Metadata } from "next";
import { MembersClient } from "@/components/Pages";

export const metadata: Metadata = {
  title: "メンバー",
  description: "エンジニア、デザイナー、企画、マーケまで。初心者から経験者まで歓迎しています。",
};

export default function Page() {
  return <MembersClient />;
}

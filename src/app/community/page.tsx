import type { Metadata } from "next";
import { CommunityClient } from "@/components/Pages";

export const metadata: Metadata = {
  title: "コミュニティ",
  description: "本気で作る場所であり、普通のコミュニティサーバーでもあります。",
};

export default function Page() {
  return <CommunityClient />;
}

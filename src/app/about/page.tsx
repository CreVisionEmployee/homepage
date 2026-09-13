import type { Metadata } from "next";
import { AboutClient } from "@/components/Pages";

export const metadata: Metadata = {
  title: "概要",
  description: "CreVisionは、アイデアを形にし、実際の事業へつなげるプロダクト開発コミュニティです。",
};

export default function Page() {
  return <AboutClient />;
}

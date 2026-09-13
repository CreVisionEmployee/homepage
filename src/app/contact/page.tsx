import type { Metadata } from "next";
import { ContactClient } from "@/components/Pages";

export const metadata: Metadata = {
  title: "開発依頼",
  description: "メールアドレス、個人名または会社名、内容だけで開発の相談ができます。",
};

export default function Page() {
  return <ContactClient />;
}

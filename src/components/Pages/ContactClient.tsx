"use client";

import PageFrame from "@/components/ui/PageFrame";
import SectionHeading from "@/components/ui/SectionHeading";
import InquiryForm from "@/components/ui/InquiryForm";

export default function ContactClient() {
  return (
    <PageFrame>
      <SectionHeading kicker="Contact" title="開発依頼" />
      <InquiryForm />
    </PageFrame>
  );
}

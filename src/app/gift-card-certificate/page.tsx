import type { Metadata } from "next";
import { CertificateBuilder } from "@/components/sections/CertificateBuilder";

// Internal tool — kept out of Google and out of the sitemap.
export const metadata: Metadata = {
  title: "Gift Certificate Builder | Neat Touch Auto Spa",
  robots: { index: false, follow: false },
};

export default function GiftCardCertificatePage() {
  return (
    <main className="bg-gray-50 min-h-screen print:bg-white">
      <CertificateBuilder />
    </main>
  );
}

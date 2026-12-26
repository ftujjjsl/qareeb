import type { Metadata } from "next";
import { CertificateGallery } from "@/components/portfolio/CertificateGallery";

export const metadata: Metadata = {
  title: "CERTIFICATES & ACHIEVEMENTS",
  description:
    "Verified certificates and achievements archive for Adam Loulid.",
};

export default function CertificatesPage() {
  return <CertificateGallery />;
}

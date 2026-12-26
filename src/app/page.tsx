import type { Metadata } from "next";
import { HomeCover } from "@/components/portfolio/HomeCover";

export const metadata: Metadata = {
  title: "ADAM LOULID — Creative Developer & Digital Creator",
  description:
    "Experimental Mixed Media personal portfolio of Adam Loulid. Ideas into Reality.",
};

export default function HomePage() {
  return <HomeCover />;
}

import type { Metadata } from "next"
import CareersClientPage from "./CareersClientPage"

export const metadata: Metadata = {
  title: "Careers - CodeForge Solutions",
  description:
    "Join our team of talented developers, designers, and innovators. Explore open positions and build the future of software with us.",
}

export default function CareersPage() {
  return <CareersClientPage />
}

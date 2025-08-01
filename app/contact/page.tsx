import type { Metadata } from "next"
import ContactPageClient from "./ContactPageClient"

export const metadata: Metadata = {
  title: "Contact Us - CodeForge Solutions",
  description: "Get in touch with CodeForge Solutions. We'd love to discuss your next project.",
}

export default function ContactPage() {
  return <ContactPageClient />
}

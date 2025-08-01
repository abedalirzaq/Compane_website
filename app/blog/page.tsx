import type { Metadata } from "next"
import BlogClientPage from "./BlogClientPage"

export const metadata: Metadata = {
  title: "Blog - CodeForge Solutions",
  description: "Stay updated with the latest trends, best practices, and insights from our team of experts.",
}

export default function BlogPage() {
  return <BlogClientPage />
}

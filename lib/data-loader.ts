import jobsData from "@/data/jobs.json"
import articlesData from "@/data/articles.json"
import testimonialsData from "@/data/testimonials.json"

export interface Job {
  id: string
  title: string
  department: string
  location: string
  type: string
  experience: string
  postedAt: number
  description: string
  responsibilities: string[]
  requirements: string[]
  benefits: string[]
}

export interface Article {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  author: string
  authorRole: string
  authorImage: string
  publishedAt: number
  readTime: string
  category: string
  tags: string[]
  image: string
  featured: boolean
}

export interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  image: string
  content: string
  rating: number
  projectType: string
  featured: boolean
}

export function getJobs(): Job[] {
  return jobsData.jobs
}

export function getJobById(id: string): Job | undefined {
  return jobsData.jobs.find((job) => job.id === id)
}

export function getArticles(): Article[] {
  return articlesData.articles.sort((a, b) => b.publishedAt - a.publishedAt)
}

export function getFeaturedArticles(): Article[] {
  return articlesData.articles.filter((article) => article.featured)
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articlesData.articles.find((article) => article.slug === slug)
}

export function getTestimonials(): Testimonial[] {
  return testimonialsData.testimonials
}

export function getFeaturedTestimonials(): Testimonial[] {
  return testimonialsData.testimonials.filter((testimonial) => testimonial.featured)
}

"use client"

import Link from "next/link"
import { useLanguage } from "@/lib/language-context"
import { getFeaturedArticles } from "@/lib/data-loader"
import { formatRelativeTime } from "@/lib/utils"
import { ArrowRight, Clock, User } from "lucide-react"

export function BlogSection() {
  const { t } = useLanguage()
  const articles = getFeaturedArticles().slice(0, 3)

  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t("blog.title")}</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">{t("blog.subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {articles.map((article) => (
            <article
              key={article.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
            >
              <div className="relative">
                <img
                  src={article.image || "/placeholder.svg"}
                  alt={article.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-indigo-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {article.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-3">
                  <User className="h-4 w-4 mr-1" />
                  <span className="mr-4">{article.author}</span>
                  <Clock className="h-4 w-4 mr-1" />
                  <span>{formatRelativeTime(article.publishedAt)}</span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors">
                  {article.title}
                </h3>

                <p className="text-gray-600 leading-relaxed mb-4">{article.excerpt}</p>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{article.readTime}</span>
                  <Link
                    href={`/blog/${article.slug}`}
                    className="text-indigo-600 hover:text-indigo-700 font-medium inline-flex items-center transition-colors"
                  >
                    {t("blog.readMore")}
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center">
          <Link href="/blog" className="btn-primary inline-flex items-center">
            {t("blog.allArticles")}
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}

"use client"

import Link from "next/link"
import { ArrowRight, Play } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function HeroSection() {
  const { t } = useLanguage()

  return (
    <section className="bg-gradient-to-br from-indigo-50 via-white to-cyan-50 section-padding">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
              {t("hero.title")}
              <span className="text-indigo-600"> {t("hero.titleHighlight")}</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">{t("hero.subtitle")}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="btn-primary inline-flex items-center justify-center">
                {t("hero.getStarted")}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <button className="btn-secondary inline-flex items-center justify-center">
                <Play className="mr-2 h-5 w-5" />
                {t("hero.watchDemo")}
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-8 shadow-2xl">
              <img
                src="/placeholder.svg?height=400&width=600"
                alt="Software Development Workspace"
                className="w-full h-auto rounded-lg"
              />
            </div>
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 bg-white rounded-lg shadow-lg p-4">
              <div className="text-2xl font-bold text-indigo-600">99%</div>
              <div className="text-sm text-gray-600">{t("hero.clientSatisfaction")}</div>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white rounded-lg shadow-lg p-4">
              <div className="text-2xl font-bold text-purple-600">50+</div>
              <div className="text-sm text-gray-600">{t("hero.projectsDelivered")}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

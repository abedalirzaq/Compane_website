"use client"

import { Globe, Smartphone, Brain, Cloud } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function ServicesSection() {
  const { t } = useLanguage()

  const services = [
    {
      icon: Globe,
      title: t("services.webDev.title"),
      description: t("services.webDev.description"),
    },
    {
      icon: Smartphone,
      title: t("services.mobileApps.title"),
      description: t("services.mobileApps.description"),
    },
    {
      icon: Brain,
      title: t("services.aiSolutions.title"),
      description: t("services.aiSolutions.description"),
    },
    {
      icon: Cloud,
      title: t("services.cloudDevOps.title"),
      description: t("services.cloudDevOps.description"),
    },
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t("services.title")}</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">{t("services.subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-6 rounded-xl border border-gray-200 hover:border-indigo-300 hover:shadow-lg transition-all duration-300"
            >
              <div className="mb-4">
                <service.icon className="h-12 w-12 text-indigo-600 group-hover:text-indigo-700 transition-colors" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

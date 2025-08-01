"use client"

import { Users, Award, Clock, Target } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const stats = [
  { icon: Users, label: "Team Members", value: "25+" },
  { icon: Award, label: "Years Experience", value: "8+" },
  { icon: Clock, label: "Projects Completed", value: "150+" },
  { icon: Target, label: "Client Retention", value: "95%" },
]

export function AboutSection() {
  const { t } = useLanguage()

  const statsWithTranslation = [
    { icon: Users, label: t("about.teamMembers"), value: "25+" },
    { icon: Award, label: t("about.yearsExperience"), value: "8+" },
    { icon: Clock, label: t("about.projectsCompleted"), value: "150+" },
    { icon: Target, label: t("about.clientRetention"), value: "95%" },
  ]

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">{t("about.title")}</h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">{t("about.description1")}</p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">{t("about.description2")}</p>

            <div className="grid grid-cols-2 gap-6">
              {statsWithTranslation.map((stat, index) => (
                <div key={index} className="text-center">
                  <stat.icon className="h-8 w-8 text-indigo-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <img
              src="/placeholder.svg?height=500&width=600"
              alt="Our Team"
              className="w-full h-auto rounded-2xl shadow-xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-indigo-600/20 to-transparent rounded-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

"use client"

import { useLanguage } from "@/lib/language-context"
import { Users, Award, Clock, Target, Heart, Code } from "lucide-react"

export function StatsSection() {
  const { t } = useLanguage()

  const stats = [
    {
      icon: Users,
      label: t("stats.clientsServed"),
      value: "150+",
      color: "text-blue-600",
    },
    {
      icon: Clock,
      label: t("stats.projectsCompleted"),
      value: "300+",
      color: "text-green-600",
    },
    {
      icon: Award,
      label: t("stats.yearsExperience"),
      value: "8+",
      color: "text-purple-600",
    },
    {
      icon: Target,
      label: t("stats.teamMembers"),
      value: "25+",
      color: "text-indigo-600",
    },
    {
      icon: Heart,
      label: t("stats.clientSatisfaction"),
      value: "99%",
      color: "text-red-600",
    },
    {
      icon: Code,
      label: t("stats.codeCommits"),
      value: "50K+",
      color: "text-orange-600",
    },
  ]

  return (
    <section className="section-padding bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t("stats.title")}</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">{t("stats.subtitle")}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:-translate-y-2">
                <stat.icon className={`h-12 w-12 ${stat.color} mx-auto mb-4`} />
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

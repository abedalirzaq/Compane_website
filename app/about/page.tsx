"use client"

import { Users, Target, Lightbulb, Award } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export default function AboutPage() {
  const { t } = useLanguage()

  const teamMembers = [
    {
      name: t("aboutPage.team.sarah.name"),
      title: t("aboutPage.team.sarah.title"),
      image: "/placeholder.svg?height=300&width=300",
      bio: t("aboutPage.team.sarah.bio"),
    },
    {
      name: t("aboutPage.team.marcus.name"),
      title: t("aboutPage.team.marcus.title"),
      image: "/placeholder.svg?height=300&width=300",
      bio: t("aboutPage.team.marcus.bio"),
    },
    {
      name: t("aboutPage.team.emily.name"),
      title: t("aboutPage.team.emily.title"),
      image: "/placeholder.svg?height=300&width=300",
      bio: t("aboutPage.team.emily.bio"),
    },
    {
      name: t("aboutPage.team.david.name"),
      title: t("aboutPage.team.david.title"),
      image: "/placeholder.svg?height=300&width=300",
      bio: t("aboutPage.team.david.bio"),
    },
  ]

  const values = [
    {
      icon: Target,
      title: t("aboutPage.excellence.title"),
      description: t("aboutPage.excellence.description"),
    },
    {
      icon: Users,
      title: t("aboutPage.collaboration.title"),
      description: t("aboutPage.collaboration.description"),
    },
    {
      icon: Lightbulb,
      title: t("aboutPage.innovation.title"),
      description: t("aboutPage.innovation.description"),
    },
    {
      icon: Award,
      title: t("aboutPage.quality.title"),
      description: t("aboutPage.quality.description"),
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-50 via-white to-cyan-50 section-padding">
        <div className="container-max">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">{t("aboutPage.title")}</h1>
            <p className="text-xl text-gray-600 leading-relaxed">{t("aboutPage.subtitle")}</p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">{t("aboutPage.storyTitle")}</h2>
              <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                <p>{t("aboutPage.storyP1")}</p>
                <p>{t("aboutPage.storyP2")}</p>
                <p>{t("aboutPage.storyP3")}</p>
              </div>
            </div>
            <div>
              <img
                src="/placeholder.svg?height=500&width=600"
                alt="Our Office"
                className="w-full h-auto rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t("aboutPage.valuesTitle")}</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">{t("aboutPage.valuesSubtitle")}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <value.icon className="h-8 w-8 text-indigo-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t("aboutPage.teamTitle")}</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">{t("aboutPage.teamSubtitle")}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-4">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-64 object-cover rounded-xl shadow-lg group-hover:shadow-xl transition-shadow duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-indigo-600/20 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-indigo-600 font-medium mb-3">{member.title}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

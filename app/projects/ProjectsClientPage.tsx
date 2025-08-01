"use client"

import { ExternalLink, Github } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export default function ProjectsClientPage() {
  const { t } = useLanguage()

  const projects = [
    {
      title: t("projectsPage.projects.ecotrack.title"),
      description: t("projectsPage.projects.ecotrack.description"),
      image: "/placeholder.svg?height=300&width=500",
      techStack: ["React", "Node.js", "PostgreSQL", "AWS"],
      category: t("projectsPage.projects.ecotrack.category"),
      year: "2024",
    },
    {
      title: t("projectsPage.projects.mediconnect.title"),
      description: t("projectsPage.projects.mediconnect.description"),
      image: "/placeholder.svg?height=300&width=500",
      techStack: ["React Native", "Firebase", "Node.js", "MongoDB"],
      category: t("projectsPage.projects.mediconnect.category"),
      year: "2023",
    },
    {
      title: t("projectsPage.projects.smartinventory.title"),
      description: t("projectsPage.projects.smartinventory.description"),
      image: "/placeholder.svg?height=300&width=500",
      techStack: ["Python", "TensorFlow", "React", "Docker"],
      category: t("projectsPage.projects.smartinventory.category"),
      year: "2023",
    },
    {
      title: t("projectsPage.projects.cloudscale.title"),
      description: t("projectsPage.projects.cloudscale.description"),
      image: "/placeholder.svg?height=300&width=500",
      techStack: ["Kubernetes", "Terraform", "Go", "React"],
      category: t("projectsPage.projects.cloudscale.category"),
      year: "2024",
    },
    {
      title: t("projectsPage.projects.retailpro.title"),
      description: t("projectsPage.projects.retailpro.description"),
      image: "/placeholder.svg?height=300&width=500",
      techStack: ["Next.js", "Stripe", "PostgreSQL", "Redis"],
      category: t("projectsPage.projects.retailpro.category"),
      year: "2023",
    },
    {
      title: t("projectsPage.projects.learnhub.title"),
      description: t("projectsPage.projects.learnhub.description"),
      image: "/placeholder.svg?height=300&width=500",
      techStack: ["Vue.js", "Laravel", "MySQL", "WebRTC"],
      category: t("projectsPage.projects.learnhub.category"),
      year: "2022",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-50 via-white to-cyan-50 section-padding">
        <div className="container-max">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">{t("projectsPage.title")}</h1>
            <p className="text-xl text-gray-600 leading-relaxed">{t("projectsPage.subtitle")}</p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {projects.map((project, index) => (
              <div key={index} className="group">
                <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                  <div className="relative">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-indigo-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                        {project.category}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className="bg-white/90 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                        {project.year}
                      </span>
                    </div>
                  </div>

                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{project.title}</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">{project.description}</p>

                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">{t("projectsPage.techStack")}</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech, techIndex) => (
                          <span key={techIndex} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex space-x-4">
                      <button className="flex items-center text-indigo-600 hover:text-indigo-700 font-medium transition-colors">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        {t("projectsPage.viewLive")}
                      </button>
                      <button className="flex items-center text-gray-600 hover:text-gray-700 font-medium transition-colors">
                        <Github className="h-4 w-4 mr-2" />
                        {t("projectsPage.sourceCode")}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="container-max">
          <div className="text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("projectsPage.ctaTitle")}</h2>
            <p className="text-xl mb-8 opacity-90">{t("projectsPage.ctaSubtitle")}</p>
            <a
              href="/contact"
              className="bg-white text-indigo-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold transition-colors duration-200 inline-block"
            >
              {t("projectsPage.getStartedToday")}
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

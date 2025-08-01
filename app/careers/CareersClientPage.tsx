"use client"

import { useLanguage } from "@/lib/language-context"
import { getJobs } from "@/lib/data-loader"
import { formatRelativeTime } from "@/lib/utils"
import { MapPin, Clock, Briefcase, GraduationCap, Mail, Send } from "lucide-react"

export default function CareersClientPage() {
  const { t } = useLanguage()
  const jobs = getJobs()

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-50 via-white to-cyan-50 section-padding">
        <div className="container-max">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">{t("career.title")}</h1>
            <p className="text-xl text-gray-600 leading-relaxed">{t("career.subtitle")}</p>
          </div>
        </div>
      </section>

      {/* How to Apply Section */}
      <section className="section-padding bg-indigo-600">
        <div className="container-max">
          <div className="text-center text-white max-w-3xl mx-auto">
            <Mail className="h-16 w-16 mx-auto mb-6 text-indigo-200" />
            <h2 className="text-3xl font-bold mb-4">{t("career.applyTitle")}</h2>
            <p className="text-xl mb-6 text-indigo-100">{t("career.applyDescription")}</p>
            <div className="bg-white/10 rounded-2xl p-8 backdrop-blur-sm">
              <div className="flex items-center justify-center mb-4">
                <Send className="h-6 w-6 mr-3 text-indigo-200" />
                <a
                  href="mailto:careers@codeforge.dev"
                  className="text-2xl font-bold text-white hover:text-indigo-200 transition-colors"
                >
                  {t("career.applyEmail")}
                </a>
              </div>
              <p className="text-indigo-100">{t("career.applyNote")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t("career.openPositions")}</h2>
          </div>

          {jobs.length === 0 ? (
            <div className="text-center py-16">
              <Briefcase className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-xl text-gray-600">{t("career.noPositions")}</p>
            </div>
          ) : (
            <div className="space-y-8">
              {jobs.map((job) => (
                <div
                  key={job.id}
                  className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition-all duration-300"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Job Info */}
                    <div className="lg:col-span-2">
                      <div className="flex flex-wrap items-center gap-4 mb-4">
                        <h3 className="text-2xl font-bold text-gray-900">{job.title}</h3>
                        <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-medium">
                          {job.department}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-6">
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-2" />
                          <span>{job.location}</span>
                        </div>
                        <div className="flex items-center">
                          <Briefcase className="h-4 w-4 mr-2" />
                          <span>{job.type}</span>
                        </div>
                        <div className="flex items-center">
                          <GraduationCap className="h-4 w-4 mr-2" />
                          <span>{job.experience}</span>
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-2" />
                          <span>{formatRelativeTime(job.postedAt)}</span>
                        </div>
                      </div>

                      <p className="text-gray-700 leading-relaxed mb-6">{job.description}</p>

                      {/* Responsibilities */}
                      <div className="mb-6">
                        <h4 className="text-lg font-semibold text-gray-900 mb-3">
                          {t("career.jobDetails.responsibilities")}
                        </h4>
                        <ul className="space-y-2">
                          {job.responsibilities.map((responsibility, index) => (
                            <li key={index} className="flex items-start">
                              <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                              <span className="text-gray-700">{responsibility}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Requirements */}
                      <div className="mb-6">
                        <h4 className="text-lg font-semibold text-gray-900 mb-3">
                          {t("career.jobDetails.requirements")}
                        </h4>
                        <ul className="space-y-2">
                          {job.requirements.map((requirement, index) => (
                            <li key={index} className="flex items-start">
                              <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                              <span className="text-gray-700">{requirement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Benefits & Apply */}
                    <div className="lg:col-span-1">
                      <div className="bg-gray-50 rounded-xl p-6">
                        <h4 className="text-lg font-semibold text-gray-900 mb-4">{t("career.jobDetails.benefits")}</h4>
                        <ul className="space-y-3 mb-6">
                          {job.benefits.map((benefit, index) => (
                            <li key={index} className="flex items-start">
                              <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                              <span className="text-gray-700 text-sm">{benefit}</span>
                            </li>
                          ))}
                        </ul>

                        <a
                          href={`mailto:careers@codeforge.dev?subject=Application for ${job.title}`}
                          className="w-full btn-primary inline-flex items-center justify-center"
                        >
                          <Send className="mr-2 h-5 w-5" />
                          {t("career.jobDetails.applyNow")}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

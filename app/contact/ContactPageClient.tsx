"use client"

import { ContactForm } from "@/components/contact-form"
import { Mail, Phone, MapPin, Clock } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export default function ContactPageClient() {
  const { t } = useLanguage()

  const contactInfo = [
    {
      icon: Mail,
      title: t("contactPage.emailTitle"),
      details: t("footer.email"),
      description: t("contactPage.emailDescription"),
    },
    {
      icon: Phone,
      title: t("contactPage.phoneTitle"),
      details: t("footer.phone"),
      description: t("contactPage.phoneDescription"),
    },
    {
      icon: MapPin,
      title: t("contactPage.officeTitle"),
      details: t("contactPage.officeAddress"),
      description: t("contactPage.officeDescription"),
    },
    {
      icon: Clock,
      title: t("contactPage.hoursTitle"),
      details: t("contactPage.hoursDetails"),
      description: t("contactPage.hoursDescription"),
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-50 via-white to-cyan-50 section-padding">
        <div className="container-max">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">{t("contactPage.title")}</h1>
            <p className="text-xl text-gray-600 leading-relaxed">{t("contactPage.subtitle")}</p>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-xl border border-gray-200 hover:border-indigo-300 hover:shadow-lg transition-all duration-300"
              >
                <div className="bg-indigo-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <info.icon className="h-8 w-8 text-indigo-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{info.title}</h3>
                <p className="text-gray-900 font-medium mb-1">{info.details}</p>
                <p className="text-gray-600 text-sm">{info.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <ContactForm />

      {/* Map Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t("contactPage.visitTitle")}</h2>
            <p className="text-xl text-gray-600">{t("contactPage.visitSubtitle")}</p>
          </div>

          <div className="bg-gray-300 rounded-2xl h-96 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="h-16 w-16 text-gray-500 mx-auto mb-4" />
              <p className="text-gray-600 text-lg">{t("contactPage.mapPlaceholder")}</p>
              <p className="text-gray-500">{t("contactPage.officeAddress")}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

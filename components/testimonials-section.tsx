"use client"

import { useLanguage } from "@/lib/language-context"
import { getFeaturedTestimonials } from "@/lib/data-loader"
import { Star, Quote } from "lucide-react"

export function TestimonialsSection() {
  const { t } = useLanguage()
  const testimonials = getFeaturedTestimonials()

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t("testimonials.title")}</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">{t("testimonials.subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 relative"
            >
              <Quote className="h-8 w-8 text-indigo-200 absolute top-6 right-6" />

              <div className="flex items-center mb-6">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-gray-600 text-sm">{testimonial.role}</p>
                  <p className="text-indigo-600 text-sm font-medium">{testimonial.company}</p>
                </div>
              </div>

              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>

              <p className="text-gray-700 leading-relaxed mb-4">{testimonial.content}</p>

              <div className="border-t pt-4">
                <p className="text-sm text-gray-500">
                  <span className="font-medium">{t("testimonials.projectType")}:</span> {testimonial.projectType}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

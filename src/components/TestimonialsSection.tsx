"use client";

import { useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Raj Perera",
    role: "Homeowner, Colombo",
    content:
      "Wisdom Solar installed a 15kW system for our home. Our electricity bill reduced by 85%! Professional team, excellent service.",
    rating: 5,
    project: "Residential Solar Installation",
  },
  {
    name: "Sunil Fernando",
    role: "Factory Owner, Gampaha",
    content:
      "The hybrid system they installed for our factory has been running flawlessly for 2 years. Great ROI and excellent after-sales support.",
    rating: 5,
    project: "Industrial Hybrid System",
  },
  {
    name: "Nimali Silva",
    role: "Business Owner, Kandy",
    content:
      "Switching to solar was the best decision for our business. Wisdom Solar made the process seamless from consultation to installation.",
    rating: 5,
    project: "Commercial Solar Project",
  },
  {
    name: "Kamal Bandara",
    role: "Hotel Manager, Negombo",
    content:
      "Our hotel now runs on solar power 24/7. The system has paid for itself in just 3 years. Highly recommended!",
    rating: 5,
    project: "Hotel Solar System",
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  return (
    <section
      id="testimonials"
      className="py-12 sm:py-16 md:py-20 lg:py-24 bg-slate-900"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 md:mb-6"
          >
            What Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-teal-300 to-teal-400">
              Customers Say
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-300 max-w-3xl mx-auto mb-3 sm:mb-4 px-2"
          >
            Join 1000+ satisfied customers who trust Wisdom Solar for their
            energy needs
          </motion.p>
          <div className="h-1 w-16 sm:w-20 md:w-24 bg-gradient-to-r from-teal-500 to-teal-600 mx-auto"></div>
        </div>

        <div className="relative">
          <div className="overflow-hidden px-2 sm:px-4">
            <div
              className="flex transition-transform duration-300 ease-in-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full flex-shrink-0 px-2 sm:px-4">
                  <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl sm:rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-12 border border-slate-700">
                    <Quote className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-teal-500/30 mb-4 sm:mb-6 md:mb-8" />
                    <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-200 mb-4 sm:mb-6 md:mb-8 leading-relaxed italic line-clamp-3 sm:line-clamp-none">
                      "{testimonial.content}"
                    </p>
                    <div className="flex items-center mb-3 sm:mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-teal-400 fill-teal-400"
                        />
                      ))}
                    </div>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4">
                      <div>
                        <h4 className="text-lg sm:text-xl md:text-2xl font-bold text-white">
                          {testimonial.name}
                        </h4>
                        <p className="text-slate-400 text-sm sm:text-base">
                          {testimonial.role}
                        </p>
                      </div>
                      <div className="text-left sm:text-right">
                        <div className="text-xs sm:text-sm text-slate-400">
                          Project:
                        </div>
                        <div className="text-teal-400 font-semibold text-sm sm:text-base">
                          {testimonial.project}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center items-center mt-6 sm:mt-8 md:mt-12 space-x-2 sm:space-x-3 md:space-x-4">
            <button
              onClick={() =>
                setCurrent((prev) =>
                  prev === 0 ? testimonials.length - 1 : prev - 1
                )
              }
              className="p-2 sm:p-3 rounded-full bg-slate-800 text-white hover:bg-teal-600 transition-colors hover:scale-105"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
            </button>

            <div className="flex space-x-1.5 sm:space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`h-2 w-2 sm:h-3 sm:w-3 rounded-full transition-all duration-300 ${
                    current === index
                      ? "w-4 sm:w-6 md:w-8 bg-teal-500"
                      : "bg-slate-700"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() =>
                setCurrent((prev) =>
                  prev === testimonials.length - 1 ? 0 : prev + 1
                )
              }
              className="p-2 sm:p-3 rounded-full bg-slate-800 text-white hover:bg-teal-600 transition-colors hover:scale-105"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
            </button>
          </div>
        </div>

        <div className="mt-8 sm:mt-12 md:mt-16 lg:mt-20 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 md:gap-8 text-center">
          {[
            { value: "1000+", label: "Projects Completed" },
            { value: "18+", label: "Years Experience" },
            { value: "98%", label: "Customer Satisfaction" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-4 sm:p-6 md:p-8"
            >
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-teal-400 mb-1 sm:mb-2">
                {stat.value}
              </div>
              <div className="text-base sm:text-lg md:text-xl text-slate-300">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional CTA */}
        <div className="text-center mt-8 sm:mt-12 md:mt-16">
          <a
            href="#contact"
            className="inline-flex items-center gap-1 sm:gap-2 px-4 sm:px-6 md:px-8 py-2.5 sm:py-3.5 md:py-4 rounded-lg sm:rounded-xl md:rounded-2xl bg-gradient-to-r from-teal-500 to-teal-600 text-white font-semibold text-sm sm:text-base md:text-lg hover:shadow-xl hover:shadow-teal-500/30 transition-all duration-300 hover:scale-105 group/cta"
          >
            <span>Join Our Happy Customers</span>
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5 transform group-hover/cta:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </a>
          <p className="text-slate-400 mt-2 sm:mt-3 md:mt-4 text-xs sm:text-sm">
            Get started with a free consultation today
          </p>
        </div>
      </div>
    </section>
  );
}

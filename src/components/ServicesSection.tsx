"use client";

import {
  Zap,
  Battery,
  Cpu,
  Wrench,
  Settings,
  ClipboardCheck,
} from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: Zap,
    title: "On-Grid Solar Power Systems",
    description:
      "Ideal for homes & businesses connected to the main grid — save on electricity bills through net metering & net accounting.",
    features: ["Net Metering", "Cost Savings", "Grid Connected"],
  },
  {
    icon: Battery,
    title: "Off-Grid Solar Systems",
    description:
      "Battery-powered systems designed for remote locations & uninterrupted backup power.",
    features: ["Battery Backup", "Remote Locations", "No Grid Needed"],
  },
  {
    icon: Cpu,
    title: "Hybrid Solar Systems",
    description:
      "Combines grid + battery storage for maximum reliability and energy efficiency.",
    features: ["Grid + Battery", "Maximum Reliability", "Optimal Efficiency"],
  },
  {
    icon: Wrench,
    title: "Solar Installation & Commissioning",
    description:
      "Professional design, engineering, mounting and cabling with safety standards.",
    features: [
      "Professional Design",
      "Safety Standards",
      "Quality Installation",
    ],
  },
  {
    icon: Settings,
    title: "Solar System Maintenance & Repairs",
    description:
      "Panel cleaning, inspection, troubleshooting and performance optimization.",
    features: ["Panel Cleaning", "Inspection", "Performance Optimization"],
  },
  {
    icon: ClipboardCheck,
    title: "Solar Consultation & Site Assessment",
    description:
      "Energy audits, system sizing and cost-saving recommendations.",
    features: ["Energy Audits", "System Sizing", "Cost Analysis"],
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="py-12 sm:py-16 md:py-20 lg:py-24 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4"
          >
            Our Solar{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 via-teal-600 to-teal-500">
              Solutions & Services
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-2"
          >
            Comprehensive solar energy solutions tailored to your specific needs
          </motion.p>
          <div className="h-1 w-16 sm:w-20 md:w-24 bg-gradient-to-r from-teal-500 to-teal-600 mx-auto mt-4 sm:mt-6 md:mt-8"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-white rounded-lg sm:rounded-xl md:rounded-2xl p-4 sm:p-6 md:p-8 shadow-md sm:shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 sm:hover:-translate-y-2 border border-gray-100"
            >
              <div className="p-2 sm:p-3 md:p-4 bg-teal-50 rounded-lg sm:rounded-xl w-fit mb-3 sm:mb-4 md:mb-6 group-hover:bg-teal-100 transition-colors">
                <service.icon className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 text-teal-600" />
              </div>

              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-2 sm:mb-3 md:mb-4 group-hover:text-teal-700 transition-colors line-clamp-2">
                {service.title}
              </h3>

              <p className="text-gray-600 text-xs sm:text-sm md:text-base mb-3 sm:mb-4 md:mb-6 leading-relaxed line-clamp-3">
                {service.description}
              </p>

              <div className="space-y-1 sm:space-y-2">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center text-gray-700">
                    <div className="h-1.5 w-1.5 sm:h-2 sm:w-2 bg-teal-500 rounded-full mr-2 sm:mr-3"></div>
                    <span className="text-xs sm:text-sm md:text-base">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 sm:mt-6 md:mt-8 pt-3 sm:pt-4 md:pt-6 border-t border-gray-100">
                <a
                  href="#contact"
                  className="text-teal-600 font-semibold text-sm sm:text-base hover:text-teal-700 inline-flex items-center group/link"
                >
                  Learn More
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 ml-1 sm:ml-2 transform group-hover/link:translate-x-1 transition-transform"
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
              </div>

              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-teal-500/0 via-teal-500/0 to-teal-500/0 group-hover:from-teal-500/5 group-hover:via-teal-500/2 group-hover:to-teal-500/5 transition-all duration-300 -z-10"></div>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-8 sm:mt-12 md:mt-16">
          <a
            href="#contact"
            className="inline-flex items-center gap-1 sm:gap-2 px-4 sm:px-6 md:px-8 py-2.5 sm:py-3.5 md:py-4 rounded-lg sm:rounded-xl md:rounded-2xl bg-gradient-to-r from-teal-500 to-teal-600 text-white font-semibold text-sm sm:text-base md:text-lg hover:shadow-lg hover:shadow-teal-500/30 transition-all duration-300"
          >
            <span>Get Your Custom Solar Solution</span>
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5 transform group-hover:translate-x-1 transition-transform"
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
          <p className="text-gray-600 mt-2 sm:mt-3 md:mt-4 text-xs sm:text-sm">
            Free consultation & site assessment included
          </p>
        </div>
      </div>
    </section>
  );
}

"use client";

import { Award, Shield, Users, Clock, Heart } from "lucide-react";
import { motion } from "framer-motion";

const reasons = [
  {
    icon: Clock,
    title: "Trust & Experience",
    description:
      "18 years of continuous service in Sri Lanka with proven expertise",
  },
  {
    icon: Shield,
    title: "Quality & Performance",
    description:
      "Only certified and tested solar components with premium warranties",
  },
  {
    icon: Users,
    title: "Professional Engineering",
    description:
      "Expert design, installation & monitoring by certified professionals",
  },
  {
    icon: Award,
    title: "Long-Term Support",
    description: "Comprehensive warranty coverage & dedicated after-sales care",
  },
  {
    icon: Heart,
    title: "Customer Satisfaction",
    description:
      "Transparent pricing, honest guidance, and 1000+ satisfied customers",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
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
            Why Choose{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-teal-300 to-teal-400">
              Wisdom Solar?
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-300 max-w-3xl mx-auto px-2"
          >
            Experience the difference with our commitment to excellence
          </motion.p>
          <div className="h-1 w-16 sm:w-20 md:w-24 bg-gradient-to-r from-teal-500 to-teal-600 mx-auto mt-4 sm:mt-6 md:mt-8"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-slate-800/50 backdrop-blur-sm rounded-lg sm:rounded-xl md:rounded-2xl p-4 sm:p-6 md:p-8 border border-slate-700 hover:border-teal-500/50 transition-all duration-300 hover:-translate-y-1 sm:hover:-translate-y-2"
            >
              <div className="absolute top-0 left-0 right-0 h-0.5 sm:h-1 bg-gradient-to-r from-teal-500 to-teal-600 opacity-0 group-hover:opacity-100 transition-opacity rounded-t-lg sm:rounded-t-xl md:rounded-t-2xl"></div>

              <div className="p-2 sm:p-3 md:p-4 bg-teal-500/10 rounded-lg sm:rounded-xl w-fit mb-3 sm:mb-4 md:mb-6 group-hover:bg-teal-500/20 transition-colors">
                <reason.icon className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 text-teal-400" />
              </div>

              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-2 sm:mb-3 md:mb-4 group-hover:text-teal-300 transition-colors">
                {reason.title}
              </h3>

              <p className="text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed">
                {reason.description}
              </p>

              <div className="mt-3 sm:mt-4 md:mt-6">
                <span className="text-teal-400 text-xs sm:text-sm font-semibold group-hover:text-teal-300 transition-colors">
                  Learn More →
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 sm:mt-12 md:mt-16 lg:mt-20 bg-gradient-to-r from-teal-500/10 to-teal-600/10 rounded-xl sm:rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-12 border border-teal-500/20">
          <div className="grid lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 items-center">
            <div className="lg:col-span-2">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2 sm:mb-3 md:mb-4">
                Ready to Make the Switch to Solar?
              </h3>
              <p className="text-slate-300 text-sm sm:text-base md:text-lg">
                Join 1000+ satisfied customers who have already reduced their
                electricity bills and contributed to a greener Sri Lanka.
              </p>
            </div>
            <div className="text-center">
              <a
                href="#contact"
                className="inline-block w-full px-4 sm:px-6 md:px-8 py-2 sm:py-2.5 md:py-3 rounded-lg sm:rounded-xl md:rounded-2xl bg-gradient-to-r from-teal-500 to-teal-600 text-white font-semibold text-sm sm:text-base md:text-lg hover:shadow-lg hover:shadow-teal-500/30 transition-all duration-300"
              >
                Get Your Free Quote
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

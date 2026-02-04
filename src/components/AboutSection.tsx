"use client";

import {
  Sparkles,
  Target,
  Globe,
  Heart,
  Award,
  Zap,
  CheckCircle,
  Shield,
  Users,
  Home,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function AboutSection() {
  const values = [
    {
      icon: Target,
      title: "Innovation Excellence",
      description:
        "Embracing latest solar technologies to deliver cutting-edge, efficient solutions since 2006",
      color: "bg-gradient-to-br from-teal-500/20 to-teal-600/20",
    },
    {
      icon: Shield,
      title: "Quality Certified",
      description:
        "ISO 9001:2015 certified with highest industry standards for solar installations",
      color: "bg-gradient-to-br from-teal-500/20 to-teal-600/20",
    },
    {
      icon: Globe,
      title: "Sustainable Development",
      description:
        "Contributing to Sri Lanka's green energy future with every installation",
      color: "bg-gradient-to-br from-teal-500/20 to-teal-600/20",
    },
    {
      icon: Award,
      title: "Industry Leader",
      description:
        "Registered RERED vendor & SEA approved company with international recognition",
      color: "bg-gradient-to-br from-teal-500/20 to-teal-600/20",
    },
  ];

  const achievements = [
    {
      icon: Home,
      value: "15,000+",
      label: "Solar Home Systems",
      description: "Installed across Sri Lanka",
    },
    {
      icon: Zap,
      value: "4,258",
      label: "Street Lights",
      description: "Stand-alone solar systems",
    },
    {
      icon: Users,
      value: "500kW+",
      label: "Net Meter Systems",
      description: "Commercial & industrial scale",
    },
    {
      icon: Award,
      value: "2006",
      label: "Year Established",
      description: "Pioneers in solar energy",
    },
  ];

  const certifications = [
    "ISO 9001:2015 Certified",
    "RERED Project Registered (World Bank)",
    "SEA Approved Net Meter Installation",
    "Member - Solar Industry Association Sri Lanka",
    "Member - German Solar Association",
    "Bank of Ceylon & Commercial Bank Financed",
  ];

  return (
    <section
      id="about"
      className="py-12 sm:py-16 md:py-20 lg:py-24 bg-slate-900"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-gradient-to-r from-teal-500/10 to-teal-600/10 border border-teal-500/20 mb-3 sm:mb-4">
            <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-teal-400" />
            <span className="text-teal-300 font-medium text-xs sm:text-sm">
              ISO 9001:2015 Certified | Since 2006
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 px-2">
            Sri Lanka's Trusted{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-teal-300 to-teal-400 block sm:inline">
              Solar Energy Partner
            </span>
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto px-4">
            Registered RERED vendor & SEA approved company delivering premium
            solar solutions across Sri Lanka
          </p>
        </motion.div>

        {/* Main Content Area */}
        <div className="space-y-8 sm:space-y-12 lg:space-y-16">
          {/* Company Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 border border-slate-700/50"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <div className="space-y-1 sm:space-y-2">
                <div className="flex items-center gap-2">
                  <MapPin className="h-3 w-3 sm:h-4 sm:w-4 text-teal-400" />
                  <h4 className="font-bold text-white text-xs sm:text-sm">
                    Head Office
                  </h4>
                </div>
                <p className="text-slate-300 text-xs sm:text-sm leading-tight">
                  No.159/A, Pannipittya Road, Thalawathugoda
                </p>
              </div>

              <div className="space-y-1 sm:space-y-2">
                <div className="flex items-center gap-2">
                  <Phone className="h-3 w-3 sm:h-4 sm:w-4 text-teal-400" />
                  <h4 className="font-bold text-white text-xs sm:text-sm">
                    Phone
                  </h4>
                </div>
                <p className="text-slate-300 text-xs sm:text-sm leading-tight">
                  +(94) 11 2776342
                  <br className="hidden sm:block" />
                  +(94) 70 3818181
                </p>
              </div>

              <div className="space-y-1 sm:space-y-2">
                <div className="flex items-center gap-2">
                  <Mail className="h-3 w-3 sm:h-4 sm:w-4 text-teal-400" />
                  <h4 className="font-bold text-white text-xs sm:text-sm">
                    Email
                  </h4>
                </div>
                <p className="text-slate-300 text-xs sm:text-sm break-all sm:break-normal">
                  info@wisdomsolar.lk
                </p>
              </div>

              <div className="space-y-1 sm:space-y-2">
                <div className="flex items-center gap-2">
                  <Globe className="h-3 w-3 sm:h-4 sm:w-4 text-teal-400" />
                  <h4 className="font-bold text-white text-xs sm:text-sm">
                    Website
                  </h4>
                </div>
                <p className="text-slate-300 text-xs sm:text-sm">
                  www.wisdomsolar.lk
                </p>
              </div>
            </div>
          </motion.div>

          {/* Content Grid */}
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-start">
            {/* Left Column - Company Story */}
            <div className="space-y-6 sm:space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-4 sm:space-y-6"
              >
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white">
                  Our <span className="text-teal-400">Company Story</span>
                </h3>

                <div className="space-y-3 sm:space-y-4">
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    <span className="text-teal-300 font-semibold">
                      Wisdom Solar (Pvt) Ltd
                    </span>{" "}
                    commenced operations in 2006 with financial assistance from
                    Bank of Ceylon and Commercial Bank PLC. We are a registered
                    solar vendor for the Renewable Energy for Rural Economic
                    Development (RERED) project under the World Bank and
                    Government of Sri Lanka.
                  </p>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    As an ISO 9001:2015 certified company, we import and
                    assemble a wide range of solar products including Solar Home
                    Systems, Solar Lanterns, Solar Street Lights, Net Metering
                    Systems, Solar Power Plants, and customized Grid/Off-grid
                    solutions.
                  </p>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    Our team of capable technicians brings extensive experience
                    in handling any solar installation and maintenance
                    requirement, ensuring highest quality standards and customer
                    satisfaction across all our projects.
                  </p>
                </div>
              </motion.div>

              {/* Achievements Grid */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="pt-4 sm:pt-6 border-t border-slate-700/50"
              >
                <h4 className="text-lg sm:text-xl font-bold text-white mb-4 sm:mb-6">
                  Our <span className="text-teal-400">Milestones</span>
                </h4>
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {achievements.map((achievement, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="p-3 sm:p-4 rounded-lg sm:rounded-xl bg-slate-800/30 border border-slate-700/30 hover:border-teal-500/20 transition-all duration-300"
                    >
                      <div className="flex items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
                        <div className="p-1.5 sm:p-2 bg-gradient-to-br from-teal-500/20 to-teal-600/20 rounded-md sm:rounded-lg">
                          <achievement.icon className="h-3 w-3 sm:h-4 sm:w-4 text-teal-400" />
                        </div>
                        <div className="font-bold text-white text-base sm:text-lg lg:text-xl">
                          {achievement.value}
                        </div>
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-teal-300">
                        {achievement.label}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5 sm:mt-1">
                        {achievement.description}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right Column - Values & Certifications */}
            <div className="space-y-6 sm:space-y-8">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-4 sm:space-y-6"
              >
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white">
                  Our <span className="text-teal-400">Quality Policy</span>
                </h3>

                <div className="p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700/50">
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    Wisdom Solar Private Limited is committed to supplying solar
                    systems and solutions of exceptional quality, maintaining
                    the highest standards in the industry while ensuring
                    complete satisfaction of our customers. We comply with all
                    applicable statutory and regulatory requirements, focusing
                    on safety measures and maintaining highest installation
                    quality.
                  </p>
                </div>
              </motion.div>

              {/* Values Grid */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="space-y-3 sm:space-y-4"
              >
                <h4 className="text-lg sm:text-xl font-bold text-white">
                  Our <span className="text-teal-400">Core Values</span>
                </h4>
                <div className="space-y-3 sm:space-y-4">
                  {values.map((value, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.1 * index }}
                      className="p-3 sm:p-4 rounded-lg sm:rounded-xl bg-slate-800/30 border border-slate-700/30 hover:border-teal-500/20 transition-all duration-300 group"
                    >
                      <div className="flex items-start gap-3 sm:gap-4">
                        <div
                          className={`p-2 sm:p-3 rounded-lg sm:rounded-xl ${value.color} flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}
                        >
                          <value.icon className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                        </div>
                        <div>
                          <h4 className="font-bold text-white text-base sm:text-lg mb-0.5 sm:mb-1">
                            {value.title}
                          </h4>
                          <p className="text-slate-300 text-xs sm:text-sm">
                            {value.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Certifications */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="pt-4 sm:pt-6 border-t border-slate-700/50"
              >
                <h4 className="text-lg sm:text-xl font-bold text-white mb-3 sm:mb-4">
                  <span className="text-teal-400">Certifications</span> &
                  Memberships
                </h4>
                <div className="flex flex-wrap gap-2">
                  {certifications.map((cert, index) => (
                    <motion.span
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="inline-flex items-center px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full bg-teal-900/30 text-teal-300 text-xs font-medium border border-teal-700/30"
                    >
                      <CheckCircle className="h-3 w-3 mr-1 sm:mr-1.5" />
                      <span className="text-xs sm:text-sm">{cert}</span>
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

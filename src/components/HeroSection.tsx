"use client";

import {
  ArrowRight,
  Phone,
  Shield,
  Zap,
  Sparkles,
  TrendingUp,
  Users,
  CheckCircle,
} from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function HeroSection() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const stats = [
    {
      icon: TrendingUp,
      value: "Up to 90%",
      label: "Energy Savings",
      suffix: "",
      color: "from-teal-400 to-teal-600",
      iconColor: "text-teal-600",
    },
    {
      icon: Shield,
      value: "25",
      label: "Year Warranty",
      suffix: "Years",
      color: "from-teal-500 to-teal-700",
      iconColor: "text-teal-600",
    },
    {
      icon: Users,
      value: "1000",
      label: "Projects",
      suffix: "+",
      color: "from-teal-400 to-teal-600",
      iconColor: "text-teal-600",
    },
    {
      icon: CheckCircle,
      value: "98",
      label: "Satisfaction",
      suffix: "%",
      color: "from-teal-500 to-teal-700",
      iconColor: "text-teal-600",
    },
  ];

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-16 sm:pt-20 md:pt-24"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 -left-20 w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 bg-gradient-to-r from-teal-500/10 to-teal-600/10 rounded-full blur-xl sm:blur-2xl md:blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 -right-20 w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 bg-gradient-to-r from-teal-400/10 to-teal-500/10 rounded-full blur-xl sm:blur-2xl md:blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:20px_20px] sm:bg-[size:30px_30px] md:bg-[size:40px_40px] opacity-[0.03]"></div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 xl:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2.5 rounded-full bg-gradient-to-r from-teal-500/10 to-teal-600/10 border border-teal-500/20 backdrop-blur-sm mb-6 sm:mb-8 group"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-teal-500 rounded-full blur-md opacity-50 group-hover:opacity-70 transition-opacity" />
                <div className="relative p-1 sm:p-1.5 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full">
                  <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
                </div>
              </div>
              <span className="font-semibold text-gray-800 text-sm sm:text-base">
                18 Years of Trusted Solar Service
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 leading-tight"
            >
              <span className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
                Powering Sri Lanka With
              </span>
              <br />
              <span className="relative">
                <span className="bg-gradient-to-r from-teal-600 via-teal-500 to-teal-600 bg-clip-text text-transparent">
                  Smart Solar Energy
                </span>
                <motion.div
                  className="absolute -bottom-1 sm:-bottom-2 left-0 h-0.5 sm:h-1 bg-gradient-to-r from-teal-500 to-teal-600 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 0.8, duration: 1 }}
                />
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-base sm:text-lg lg:text-xl text-gray-600 mb-8 sm:mb-10 leading-relaxed"
            >
              Leading Sri Lanka's renewable energy revolution with 18+ years of
              expertise in delivering high-performance, cost-effective solar
              solutions for homes, businesses, and industries.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-10 sm:mb-14"
            >
              <a
                href="#contact"
                className="group relative px-6 py-3 sm:px-8 sm:py-4 rounded-xl sm:rounded-2xl bg-gradient-to-r from-teal-500 to-teal-600 text-white font-semibold text-base sm:text-lg flex items-center justify-center gap-2 sm:gap-3 overflow-hidden hover:shadow-lg hover:shadow-teal-500/30 transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-teal-600 to-teal-700 opacity-0 group-hover:opacity-100 rounded-xl sm:rounded-2xl transition-opacity duration-500" />
                <span className="relative text-sm sm:text-base">
                  Get Your Free Quote
                </span>
                <ArrowRight className="relative h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-2 transition-transform" />
                <div className="absolute -right-1 -top-1 sm:-right-2 sm:-top-2 h-2 w-2 sm:h-4 sm:w-4 rounded-full bg-teal-400 animate-ping opacity-75"></div>
              </a>

              <a
                href="https://wa.me/94112345678"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative px-6 py-3 sm:px-8 sm:py-4 rounded-xl sm:rounded-2xl border border-teal-500 sm:border-2 text-teal-600 font-semibold text-base sm:text-lg flex items-center justify-center gap-2 sm:gap-3 hover:bg-teal-50 transition-all duration-300 hover:shadow-sm"
              >
                <Phone className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="text-sm sm:text-base">Call / WhatsApp</span>
                <div className="absolute inset-0 border border-teal-500 sm:border-2 rounded-xl sm:rounded-2xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </a>
            </motion.div>

            {/* Stats Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  className="group relative p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-white/80 backdrop-blur-sm border border-gray-200/50 hover:border-teal-200/50 hover:shadow-lg sm:hover:shadow-xl hover:shadow-teal-500/10 transition-all duration-300"
                >
                  <div className="flex flex-col items-center text-center">
                    <div
                      className={`p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl bg-gradient-to-br ${stat.color} mb-2 sm:mb-3`}
                    >
                      <stat.icon
                        className={`h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-white`}
                      />
                    </div>
                    <div className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-0.5 sm:mb-1">
                      {stat.value}
                      <span className="text-teal-600">{stat.suffix}</span>
                    </div>
                    <div className="text-xs sm:text-sm text-gray-600">
                      {stat.label}
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-teal-500/5 to-teal-600/5 opacity-0 group-hover:opacity-100 rounded-xl sm:rounded-2xl transition-opacity duration-300"></div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Side - Solar System - MUCH LARGER ORBIT ON DESKTOP */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] xl:h-[700px] mt-8 lg:mt-0"
          >
            {/* Main Orbital System */}
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Sun - Responsive sizing */}
              <motion.div
                animate={{
                  rotate: 360,
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                  scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                }}
                className="relative w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 lg:w-44 lg:h-44 xl:w-48 xl:h-48"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 rounded-full shadow-lg sm:shadow-xl lg:shadow-2xl shadow-yellow-500/30"></div>
                <div className="absolute inset-3 sm:inset-4 md:inset-5 lg:inset-6 xl:inset-7 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-full"></div>
                <div className="absolute inset-6 sm:inset-8 md:inset-10 lg:inset-12 xl:inset-14 bg-gradient-to-br from-yellow-200 to-orange-300 rounded-full"></div>

                {/* Solar Flares - Responsive sizing */}
                {[0, 90, 180, 270].map((angle) => (
                  <div
                    key={angle}
                    className="absolute top-1/2 left-1/2 w-40 h-1 sm:w-48 sm:h-1 md:w-56 md:h-1.5 lg:w-64 lg:h-1.5 xl:w-72 xl:h-2"
                    style={{
                      transform: `translate(-50%, -50%) rotate(${angle}deg)`,
                      transformOrigin: "left center",
                    }}
                  >
                    <div className="h-full bg-gradient-to-r from-yellow-500/0 via-orange-500 to-yellow-500/0"></div>
                  </div>
                ))}
              </motion.div>

              {/* Orbiting Panels - SIGNIFICANTLY LARGER ORBIT FOR DESKTOP */}
              {[
                {
                  rotation: 0,
                  size: "w-16 h-8 sm:w-18 sm:h-9 md:w-20 md:h-10 lg:w-22 lg:h-11 xl:w-24 xl:h-12",
                },
                {
                  rotation: 120,
                  size: "w-16 h-8 sm:w-18 sm:h-9 md:w-20 md:h-10 lg:w-22 lg:h-11 xl:w-24 xl:h-12",
                },
                {
                  rotation: 240,
                  size: "w-16 h-8 sm:w-18 sm:h-9 md:w-20 md:h-10 lg:w-22 lg:h-11 xl:w-24 xl:h-12",
                },
              ].map((panel, index) => (
                <motion.div
                  key={index}
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 15 + index * 5,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{
                    width: "280px", // Mobile base
                    height: "280px",
                    left: "50%",
                    top: "50%",
                    marginLeft: "-140px",
                    marginTop: "-140px",
                    transform: `rotate(${panel.rotation}deg)`,
                  }}
                  // MUCH LARGER BREAKPOINTS FOR DESKTOP
                  className="absolute sm:w-[350px] sm:h-[350px] sm:-ml-[175px] sm:-mt-[175px] 
                           md:w-[450px] md:h-[450px] md:-ml-[225px] md:-mt-[225px] 
                           lg:w-[650px] lg:h-[650px] lg:-ml-[325px] lg:-mt-[325px] 
                           xl:w-[750px] xl:h-[750px] xl:-ml-[375px] xl:-mt-[375px]"
                >
                  <div className="absolute top-0 left-1/2 -translate-x-1/2">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 10 }}
                      className={`relative ${panel.size}`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 rounded-md sm:rounded-lg shadow-lg sm:shadow-xl lg:shadow-2xl shadow-blue-900/50"></div>
                      <div className="absolute inset-1 bg-gradient-to-r from-blue-800 to-blue-700 rounded-md sm:rounded-lg"></div>
                      <div className="absolute inset-1.5 sm:inset-2 grid grid-cols-4 gap-0.5 sm:gap-1">
                        {[...Array(8)].map((_, i) => (
                          <div
                            key={i}
                            className="bg-blue-600/70 rounded-sm"
                          ></div>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Floating Elements - Repositioned for larger orbit */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="absolute bottom-8 left-8 p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-white/90 backdrop-blur-sm shadow-lg sm:shadow-2xl border border-gray-200/50 lg:bottom-12 lg:left-12"
            >
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="p-1.5 sm:p-2 bg-teal-100 rounded-lg sm:rounded-xl">
                  <Zap className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-teal-600" />
                </div>
                <div>
                  <div className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">
                    18+
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600">
                    Years Experience
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="absolute top-8 right-8 p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-white/90 backdrop-blur-sm shadow-lg sm:shadow-2xl border border-gray-200/50 lg:top-12 lg:right-12"
            >
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="p-1.5 sm:p-2 bg-teal-100 rounded-lg sm:rounded-xl">
                  <Shield className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-teal-600" />
                </div>
                <div>
                  <div className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">
                    1000+
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600">
                    Projects Done
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute -bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 hidden lg:block"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-sm text-gray-500">Scroll to explore</span>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-6 h-10 border-2 border-gray-300 rounded-full flex justify-center"
            >
              <div className="w-1 h-2 bg-teal-500 rounded-full mt-2"></div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

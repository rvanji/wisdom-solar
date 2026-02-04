"use client";

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Building,
  Home,
  Factory,
  MapPin,
  Zap,
  TrendingUp,
  Calendar,
} from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

const projects = [
  {
    category: "Commercial",
    icon: Building,
    title: "Vision Care Optical Services",
    location: "Mount Lavinia, Sri Lanka",
    description:
      "51.0kW commercial rooftop solar installation with high-efficiency panels",
    images: [
      "/projects/visioncare-1.jpeg",
      "/projects/visioncare-2.jpeg",
      "/projects/visioncare-3.jpeg",
      "/projects/visioncare-4.jpeg",
    ],
    stats: {
      capacity: "51.0kW",
      savings: "90%",
      payback: "3.5 Years",
      panels: "127",
    },
  },
  {
    category: "Industrial",
    icon: Factory,
    title: "Finetex Factory",
    location: "Minuwangoda, Sri Lanka",
    description:
      "600.0kW industrial solar power system with grid-tie technology",
    images: [
      "/projects/finetex-1.jpeg",
      "/projects/finetex-2.jpeg",
      "/projects/finetex-3.jpeg",
      "/projects/finetex-4.jpeg",
      "/projects/finetex-5.jpeg",
    ],
    stats: {
      capacity: "600.0kW",
      savings: "85%",
      payback: "2.8 Years",
      panels: "1500",
    },
  },
  {
    category: "Residential",
    icon: Home,
    title: "W C Fonseka Residence",
    location: "Pitipana, Sri Lanka",
    description: "5.0kW residential solar system with battery backup",
    images: [
      "/projects/fonseka-1.jpeg",
      "/projects/fonseka-2.jpeg",
      "/projects/fonseka-3.jpeg",
      "/projects/fonseka-4.jpeg",
    ],
    stats: {
      capacity: "5.0kW",
      savings: "95%",
      payback: "4.2 Years",
      panels: "13",
    },
  },
];

export default function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [projectImageIndices, setProjectImageIndices] = useState(
    projects.map(() => 0)
  );

  const nextImage = (projectIndex: number) => {
    setProjectImageIndices((prev) => {
      const newIndices = [...prev];
      const project = projects[projectIndex];
      newIndices[projectIndex] =
        (newIndices[projectIndex] + 1) % project.images.length;
      return newIndices;
    });
  };

  const prevImage = (projectIndex: number) => {
    setProjectImageIndices((prev) => {
      const newIndices = [...prev];
      const project = projects[projectIndex];
      newIndices[projectIndex] =
        (newIndices[projectIndex] - 1 + project.images.length) %
        project.images.length;
      return newIndices;
    });
  };

  return (
    <section
      id="projects"
      className="py-12 sm:py-16 md:py-20 lg:py-24 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 md:mb-6"
          >
            Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 via-teal-600 to-teal-500">
              Success Stories
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto mb-2 sm:mb-3 md:mb-4 px-2"
          >
            Real solar projects delivering tangible results across Sri Lanka
          </motion.p>
          <div className="h-1 w-16 sm:w-20 md:w-24 bg-gradient-to-r from-teal-500 to-teal-600 mx-auto"></div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-10 md:mb-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white rounded-lg sm:rounded-xl md:rounded-2xl overflow-hidden shadow-lg sm:shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 sm:hover:-translate-y-2"
            >
              {/* Project Image Gallery - FIXED FOR MOBILE */}
              <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
                {/* Main Image - Fixed for mobile visibility */}
                <div className="absolute inset-0">
                  <Image
                    src={project.images[projectImageIndices[index]]}
                    alt={`${project.title} - Image ${
                      projectImageIndices[index] + 1
                    }`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw"
                    priority={index === 0}
                  />

                  {/* Gradient Overlay - Always visible on mobile for better text contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/20 to-transparent opacity-70 sm:opacity-0 sm:group-hover:opacity-70 transition-opacity duration-300" />

                  {/* Image Counter */}
                  <div className="absolute top-2 right-2 sm:top-3 sm:right-3 z-20 px-2 py-0.5 sm:px-3 sm:py-1 rounded-full bg-black/70 text-white text-xs sm:text-sm backdrop-blur-sm">
                    {projectImageIndices[index] + 1}/{project.images.length}
                  </div>
                </div>

                {/* Category Badge */}
                <div className="absolute top-2 left-2 sm:top-3 sm:left-3 z-20">
                  <span
                    className={`px-2 py-1 sm:px-3 sm:py-1.5 rounded-full text-xs sm:text-sm font-semibold backdrop-blur-sm ${
                      project.category === "Residential"
                        ? "bg-teal-500/90 text-white"
                        : project.category === "Commercial"
                        ? "bg-teal-600/90 text-white"
                        : "bg-teal-700/90 text-white"
                    }`}
                  >
                    {project.category}
                  </span>
                </div>

                {/* Project Icon Overlay */}
                <div className="absolute top-12 left-2 sm:top-14 sm:left-3 z-20 p-1.5 sm:p-2 bg-white/90 rounded-md sm:rounded-lg backdrop-blur-sm">
                  <project.icon className="h-4 w-4 sm:h-5 sm:w-5 text-teal-700" />
                </div>

                {/* Navigation Arrows - Always visible on mobile for touch */}
                {project.images.length > 1 && (
                  <>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        prevImage(index);
                      }}
                      className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 z-20 p-1.5 sm:p-2 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white transition-colors opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5 text-gray-700" />
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        nextImage(index);
                      }}
                      className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 z-20 p-1.5 sm:p-2 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white transition-colors opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                      aria-label="Next image"
                    >
                      <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 text-gray-700" />
                    </button>
                  </>
                )}
              </div>

              {/* Project Details */}
              <div className="p-4 sm:p-5 md:p-6">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-1 sm:mb-2 group-hover:text-teal-700 transition-colors line-clamp-1">
                  {project.title}
                </h3>

                {/* Location */}
                <div className="flex items-center text-gray-600 mb-2 sm:mb-3">
                  <MapPin className="h-3 w-3 sm:h-4 sm:w-4 mr-1.5 flex-shrink-0 text-teal-600" />
                  <span className="text-xs sm:text-sm">{project.location}</span>
                </div>

                <p className="text-gray-600 text-sm sm:text-base mb-3 sm:mb-4 md:mb-6 leading-relaxed line-clamp-2">
                  {project.description}
                </p>

                {/* Stats Grid - Responsive layout */}
                <div className="grid grid-cols-2 gap-2 sm:gap-3 pt-4 sm:pt-5 md:pt-6 border-t border-gray-100">
                  <div className="flex items-center space-x-2 sm:space-x-3 p-1.5 sm:p-2 rounded-lg bg-teal-50/50">
                    <div className="p-1 sm:p-1.5 bg-teal-100 rounded-md flex-shrink-0">
                      <Zap className="h-3 w-3 sm:h-4 sm:w-4 text-teal-600" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-bold text-gray-900 text-sm sm:text-base">
                        {project.stats.capacity}
                      </div>
                      <div className="text-xs text-gray-600">
                        System Capacity
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 sm:space-x-3 p-1.5 sm:p-2 rounded-lg bg-teal-50/50">
                    <div className="p-1 sm:p-1.5 bg-teal-100 rounded-md flex-shrink-0">
                      <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 text-teal-600" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-bold text-gray-900 text-sm sm:text-base">
                        {project.stats.savings}
                      </div>
                      <div className="text-xs text-gray-600">
                        Energy Savings
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 sm:space-x-3 p-1.5 sm:p-2 rounded-lg bg-teal-50/50">
                    <div className="p-1 sm:p-1.5 bg-teal-100 rounded-md flex-shrink-0">
                      <Calendar className="h-3 w-3 sm:h-4 sm:w-4 text-teal-600" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-bold text-gray-900 text-sm sm:text-base">
                        {project.stats.payback}
                      </div>
                      <div className="text-xs text-gray-600">
                        Payback Period
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 sm:space-x-3 p-1.5 sm:p-2 rounded-lg bg-teal-50/50">
                    <div className="p-1 sm:p-1.5 bg-teal-100 rounded-md flex-shrink-0">
                      <div className="h-3 w-3 sm:h-4 sm:w-4 flex items-center justify-center text-teal-600 font-bold text-xs sm:text-sm">
                        P
                      </div>
                    </div>
                    <div className="min-w-0">
                      <div className="font-bold text-gray-900 text-sm sm:text-base">
                        {project.stats.panels}
                      </div>
                      <div className="text-xs text-gray-600">Solar Panels</div>
                    </div>
                  </div>
                </div>

                {/* Image Dots Navigation - Always visible for mobile */}
                {project.images.length > 1 && (
                  <div className="flex justify-center gap-1 mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-gray-100">
                    {project.images.map((_, imgIndex) => (
                      <button
                        key={imgIndex}
                        onClick={() => {
                          setProjectImageIndices((prev) => {
                            const newIndices = [...prev];
                            newIndices[index] = imgIndex;
                            return newIndices;
                          });
                        }}
                        className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-all duration-300 ${
                          projectImageIndices[index] === imgIndex
                            ? "w-4 sm:w-6 bg-gradient-to-r from-teal-500 to-teal-600"
                            : "bg-gray-300 hover:bg-gray-400"
                        }`}
                        aria-label={`Go to image ${imgIndex + 1}`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Project Navigation - Mobile Optimized */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 mt-8 sm:mt-10 md:mt-12 pt-6 sm:pt-8 border-t border-gray-200">
          <div className="text-center sm:text-left">
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-1 sm:mb-2">
              More Projects Available
            </h3>
            <p className="text-gray-600 text-sm sm:text-base">
              Contact us to see our complete portfolio of successful
              installations
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={() =>
                setActiveIndex(
                  activeIndex === 0 ? projects.length - 1 : activeIndex - 1
                )
              }
              className="p-2 sm:p-3 rounded-full bg-gradient-to-r from-teal-500 to-teal-600 text-white hover:shadow-lg hover:shadow-teal-500/30 transition-all duration-300 hover:scale-105"
              aria-label="Previous project"
            >
              <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>

            <div className="flex items-center gap-1 sm:gap-2">
              {projects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-all duration-300 ${
                    activeIndex === index
                      ? "w-4 sm:w-8 bg-gradient-to-r from-teal-500 to-teal-600"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to project ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() =>
                setActiveIndex(
                  activeIndex === projects.length - 1 ? 0 : activeIndex + 1
                )
              }
              className="p-2 sm:p-3 rounded-full bg-gradient-to-r from-teal-500 to-teal-600 text-white hover:shadow-lg hover:shadow-teal-500/30 transition-all duration-300 hover:scale-105"
              aria-label="Next project"
            >
              <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
          </div>
        </div>

        {/* CTA - Mobile Optimized */}
        <div className="text-center mt-8 sm:mt-10 md:mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-1 sm:gap-2 px-4 sm:px-6 md:px-8 py-2.5 sm:py-3.5 md:py-4 rounded-lg sm:rounded-xl md:rounded-2xl bg-gradient-to-r from-teal-500 to-teal-600 text-white font-semibold text-sm sm:text-base md:text-lg hover:shadow-xl hover:shadow-teal-500/30 transition-all duration-300 hover:scale-105 group/cta"
          >
            <span>Start Your Solar Project</span>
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
          <p className="text-gray-600 mt-2 sm:mt-3 md:mt-4 text-xs sm:text-sm">
            Get a free quote for your residential, commercial, or industrial
            project
          </p>
        </div>
      </div>
    </section>
  );
}

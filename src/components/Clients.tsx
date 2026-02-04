"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Building2, Factory, Hotel, School, Zap } from "lucide-react";

export default function ClientsSection() {
  const clients = [
    {
      name: "Vision Care Optical Services",
      logo: "/clients/client-1.jfif",
      type: "Healthcare",
      icon: Building2,
    },
    {
      name: "Pinnawala Elephant Orphanage",
      logo: "/clients/client-2.png",
      type: "Conservation",
      icon: Zap,
    },
    {
      name: "Ridiyagama Safari Park",
      logo: "/clients/client-3.webp",
      type: "Tourism",
      icon: Hotel,
    },
    {
      name: "Milco",
      logo: "/clients/client-4.jpg",
      type: "Dairy",
      icon: Factory,
    },
    {
      name: "Oxfam",
      logo: "/clients/client-5.png",
      type: "NGO",
      icon: School,
    },
  ];

  return (
    <section
      id="clients"
      className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 md:mb-6">
              Our Valued{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 via-teal-600 to-teal-500">
                Clients & Partners
              </span>
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto mb-3 sm:mb-4 md:mb-6 px-2">
              Trusted by industry leaders across Sri Lanka for reliable solar
              energy solutions
            </p>
            <div className="h-1 w-20 sm:w-24 md:w-28 lg:w-32 bg-gradient-to-r from-teal-500 to-teal-600 mx-auto rounded-full"></div>
          </motion.div>
        </div>

        {/* Client Logos with Names - FIXED FOR MOBILE */}
        <div className="mb-8 sm:mb-12 md:mb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6 md:gap-8">
            {clients.map((client, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-white rounded-lg sm:rounded-xl md:rounded-2xl p-3 sm:p-4 md:p-6 shadow-md sm:shadow-lg hover:shadow-xl border border-gray-200 hover:border-teal-200 transition-all duration-300 flex flex-col items-center h-full">
                  {/* Logo - FIXED FOR MOBILE VISIBILITY */}
                  <div className="relative w-full h-24 sm:h-28 md:h-32 lg:h-40 mb-3 sm:mb-4 md:mb-6 flex items-center justify-center">
                    <div className="relative w-full h-full">
                      <Image
                        src={client.logo}
                        alt={`${client.name} logo`}
                        fill
                        className="object-contain p-1 sm:p-2 md:p-3 lg:p-4"
                        sizes="(max-width: 640px) 80vw, (max-width: 1024px) 40vw, 18vw"
                        priority={index < 3}
                        quality={75}
                      />
                    </div>
                  </div>

                  {/* Client Info */}
                  <div className="text-center mt-auto w-full">
                    <p className="font-semibold text-gray-900 text-sm sm:text-base mb-1 sm:mb-2 line-clamp-2">
                      {client.name}
                    </p>
                    <div className="flex items-center justify-center gap-1 sm:gap-2">
                      <client.icon className="h-3 w-3 sm:h-4 sm:w-4 text-teal-600" />
                      <span className="text-xs sm:text-sm text-gray-600">
                        {client.type}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Simple Stats */}
        <div className="py-8 sm:py-10 md:py-12 border-t border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 text-center">
            {[
              { value: "200+", label: "Corporate Clients" },
              { value: "500+", label: "Residential Clients" },
              { value: "50+", label: "Industrial Projects" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-3 sm:p-4"
              >
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-teal-600 mb-1 sm:mb-2">
                  {stat.value}
                </div>
                <div className="text-base sm:text-lg md:text-xl font-semibold text-gray-900">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Simple CTA */}
        <div className="text-center mt-8 sm:mt-10 md:mt-12 pt-8 sm:pt-10 md:pt-12 border-t border-gray-200">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2 sm:mb-3 md:mb-4">
              Ready to Join Our Clients?
            </h3>
            <p className="text-gray-600 text-sm sm:text-base mb-3 sm:mb-4 md:mb-6">
              Become part of our growing family of satisfied clients.
            </p>
            <a
              href="#contact"
              className="inline-block px-4 sm:px-6 md:px-8 py-2 sm:py-2.5 md:py-3 rounded-lg sm:rounded-xl md:rounded-2xl bg-gradient-to-r from-teal-500 to-teal-600 text-white font-semibold text-sm sm:text-base md:text-lg hover:shadow-lg hover:shadow-teal-500/30 transition-all duration-300"
            >
              Start Your Solar Journey
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

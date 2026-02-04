"use client";

import {
  Facebook,
  Instagram,
  Linkedin,
  Sun,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="py-8 sm:py-12 md:py-16 bg-gradient-to-b from-slate-900 to-gray-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8 sm:mb-12">
          {/* Company Info */}
          <div className="md:col-span-2 lg:col-span-1">
            <div className="mb-4 sm:mb-6">
              {/* Logo Container */}
              <div className="relative h-12 w-24 sm:h-16 sm:w-32 md:h-20 md:w-40 rounded-lg sm:rounded-xl overflow-hidden bg-gradient-to-br from-teal-900 to-teal-800 border border-teal-700/30 mb-3 sm:mb-4">
                <Image
                  src="/logo1.jpeg"
                  alt="Wisdom Solar Logo"
                  fill
                  className="object-contain p-2 sm:p-3"
                  sizes="(max-width: 640px) 96px, (max-width: 768px) 128px, 160px"
                  priority
                />
              </div>

              {/* Company Name */}
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
                  Wisdom <span className="text-teal-400">Solar</span>
                </h2>
                <div className="flex items-center gap-1 sm:gap-2 mt-0.5 sm:mt-1">
                  <p className="text-teal-300 text-xs sm:text-sm font-medium">
                    (Pvt) Ltd
                  </p>
                  <span className="text-xs font-semibold px-1.5 sm:px-2 py-0.5 sm:py-1 bg-teal-900/50 text-teal-300 rounded-full border border-teal-700/50">
                    Since 2005
                  </span>
                </div>
              </div>
            </div>

            <p className="text-slate-300 mb-4 sm:mb-6 text-xs sm:text-sm leading-relaxed">
              Leading Sri Lanka's solar revolution with 18+ years of expertise
              in delivering high-performance, cost-effective solar solutions.
            </p>

            {/* Social Media */}
            <div className="flex space-x-2 sm:space-x-3">
              {[
                { icon: Facebook, label: "Facebook" },
                { icon: Instagram, label: "Instagram" },
                { icon: Linkedin, label: "LinkedIn" },
                { icon: Sun, label: "Sun" },
              ].map((social, index) => (
                <a
                  key={index}
                  href="#"
                  className="p-1.5 sm:p-2.5 bg-slate-800 hover:bg-teal-600 rounded-lg transition-all duration-300 hover:scale-105 group"
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4 sm:h-5 sm:w-5 text-slate-300 group-hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white mb-3 sm:mb-6 flex items-center gap-2">
              <span className="h-1 w-4 sm:w-6 bg-teal-500 rounded-full"></span>
              Quick Links
            </h3>
            <ul className="space-y-2 sm:space-y-3">
              {[
                "Home",
                "About Us",
                "Services",
                "Projects",
                "Testimonials",
                "Contact",
              ].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(" ", "")}`}
                    className="text-slate-300 hover:text-teal-400 transition-colors duration-300 flex items-center gap-2 group text-sm sm:text-base"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-teal-600 group-hover:bg-teal-400 transition-colors"></div>
                    <span>{link}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white mb-3 sm:mb-6 flex items-center gap-2">
              <span className="h-1 w-4 sm:w-6 bg-teal-500 rounded-full"></span>
              Our Services
            </h3>
            <ul className="space-y-2 sm:space-y-3">
              {[
                "On-Grid Systems",
                "Off-Grid Systems",
                "Hybrid Systems",
                "Solar Installation",
                "Maintenance",
                "Consultation",
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-slate-300 hover:text-teal-400 transition-colors duration-300 flex items-center gap-2 group text-sm sm:text-base"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-teal-600 group-hover:bg-teal-400 transition-colors"></div>
                    <span>{service}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white mb-3 sm:mb-6 flex items-center gap-2">
              <span className="h-1 w-4 sm:w-6 bg-teal-500 rounded-full"></span>
              Contact Us
            </h3>
            <ul className="space-y-3 sm:space-y-4">
              <li className="flex items-start gap-2 sm:gap-3">
                <div className="p-1.5 sm:p-2 bg-teal-900/30 rounded-lg mt-0.5 flex-shrink-0">
                  <Phone className="h-3 w-3 sm:h-4 sm:w-4 text-teal-400" />
                </div>
                <div>
                  <div className="text-slate-400 text-xs">Call Us</div>
                  <div className="text-white font-medium text-sm sm:text-base">
                    +94 11 234 5678
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <div className="p-1.5 sm:p-2 bg-teal-900/30 rounded-lg mt-0.5 flex-shrink-0">
                  <Mail className="h-3 w-3 sm:h-4 sm:w-4 text-teal-400" />
                </div>
                <div>
                  <div className="text-slate-400 text-xs">Email Us</div>
                  <div className="text-white font-medium text-sm sm:text-base">
                    info@wisdomsolar.lk
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <div className="p-1.5 sm:p-2 bg-teal-900/30 rounded-lg mt-0.5 flex-shrink-0">
                  <MapPin className="h-3 w-3 sm:h-4 sm:w-4 text-teal-400" />
                </div>
                <div>
                  <div className="text-slate-400 text-xs">Visit Us</div>
                  <div className="text-white font-medium text-xs sm:text-sm">
                    No 159A, Battaramulla – Pannipitiya Rd, Thalawatugoda 10116
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-teal-500/30 to-transparent my-4 sm:my-6 md:my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4">
          <div className="text-center md:text-left">
            <p className="text-slate-400 text-xs sm:text-sm">
              © {new Date().getFullYear()} Wisdom Solar (Pvt) Ltd. All rights
              reserved.
            </p>
            <p className="text-slate-500 text-xs mt-0.5 sm:mt-1">
              Powering Sri Lanka with sustainable solar energy since 2005.
            </p>
          </div>
        </div>

        {/* Back to Top */}
        <div className="text-center mt-4 sm:mt-6 md:mt-8">
          <a
            href="#home"
            className="inline-flex items-center gap-1 sm:gap-2 text-teal-400 hover:text-teal-300 text-xs sm:text-sm font-medium transition-colors group"
          >
            <span>Back to Top</span>
            <svg
              className="w-3 h-3 sm:w-4 sm:h-4 transform group-hover:-translate-y-0.5 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 10l7-7m0 0l7 7m-7-7v18"
              />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}

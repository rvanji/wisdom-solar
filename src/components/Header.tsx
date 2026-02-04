"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone, ChevronDown, Mail, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const navigation = [
  {
    name: "Home",
    href: "#home",
    icon: "🏠",
  },
  {
    name: "About",
    href: "#about",
    icon: "📖",
  },
  {
    name: "Services",
    href: "#services",
    dropdown: [
      { name: "On-Grid Systems", href: "#services" },
      { name: "Off-Grid Systems", href: "#services" },
      { name: "Hybrid Systems", href: "#services" },
      { name: "Installation", href: "#services" },
      { name: "Maintenance", href: "#services" },
      { name: "Consultation", href: "#services" },
    ],
  },
  {
    name: "Projects",
    href: "#projects",
    icon: "📊",
  },
  {
    name: "Testimonials",
    href: "#testimonials",
    icon: "💬",
  },
  {
    name: "Contact",
    href: "#contact",
    icon: "📞",
  },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);

      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;
      const maxScroll = documentHeight - windowHeight;
      const progress = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;
      setScrollProgress(progress);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleDropdownEnter = (name: string) => {
    setActiveDropdown(name);
  };

  const handleDropdownLeave = () => {
    setTimeout(() => {
      setActiveDropdown(null);
    }, 200);
  };

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/98 backdrop-blur-xl shadow-lg shadow-teal-500/5 py-0 sm:py-1"
          : "bg-white/95 backdrop-blur-sm py-0 sm:py-1"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-3 sm:px-4 lg:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20 lg:h-24">
          {/* Logo - Optimized for mobile */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center group cursor-pointer flex-shrink-0"
          >
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Logo Image - Responsive sizing */}
              <div className="relative">
                <Image
                  src="/logo1.jpeg"
                  alt="Wisdom Solar Logo"
                  width={48}
                  height={48}
                  className="object-contain h-10 w-10 sm:h-12 sm:w-12 md:h-16 md:w-16 lg:h-20 lg:w-20 group-hover:scale-105 transition-transform duration-300"
                  priority
                />
              </div>

              {/* Text - Responsive typography */}
              <div className="hidden xs:block ml-1 sm:ml-2">
                <div className="flex flex-col">
                  <h1 className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-bold text-gray-900 leading-tight">
                    Wisdom <span className="text-teal-600">Solar</span>
                  </h1>
                  <div className="flex items-center gap-1 sm:gap-2 mt-0.5">
                    <p className="text-[10px] sm:text-xs md:text-sm font-medium text-gray-600 tracking-wider">
                      (Pvt) Ltd
                    </p>
                    <span className="text-[8px] xs:text-[10px] sm:text-xs font-semibold px-1.5 sm:px-2 py-0.5 bg-teal-100 text-teal-700 rounded-full whitespace-nowrap">
                      Since 2006
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Desktop Navigation - Hidden on mobile */}
          <div className="hidden lg:flex items-center space-x-0.5">
            {navigation.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() =>
                  item.dropdown && handleDropdownEnter(item.name)
                }
                onMouseLeave={handleDropdownLeave}
              >
                <a
                  href={item.href}
                  className={`flex items-center px-3 py-2 rounded-lg font-medium text-sm transition-all duration-200 group ${
                    activeDropdown === item.name
                      ? "text-teal-600 bg-teal-50"
                      : "text-gray-700 hover:text-teal-600 hover:bg-teal-50/50"
                  }`}
                >
                  {item.icon && (
                    <span className="mr-1.5 text-sm">{item.icon}</span>
                  )}
                  <span className="whitespace-nowrap">{item.name}</span>
                  {item.dropdown && (
                    <ChevronDown
                      className={`ml-1 h-3 w-3 transition-transform duration-200 ${
                        activeDropdown === item.name ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </a>

                {/* Dropdown Menu */}
                {item.dropdown && (
                  <AnimatePresence>
                    {activeDropdown === item.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-lg shadow-teal-500/10 border border-gray-100 overflow-hidden"
                      >
                        <div className="p-1">
                          {item.dropdown.map((subItem) => (
                            <a
                              key={subItem.name}
                              href={subItem.href}
                              className="flex items-center px-3 py-2 rounded-lg hover:bg-teal-50 text-gray-700 hover:text-teal-600 text-sm transition-all duration-200 group"
                            >
                              <div className="w-1.5 h-1.5 rounded-full bg-teal-400 mr-2 group-hover:scale-125 transition-transform"></div>
                              <span>{subItem.name}</span>
                            </a>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </div>

          {/* CTA Buttons - Responsive */}
          <div className="hidden lg:flex items-center space-x-2">
            <a
              href="tel:+94703818181"
              className="group relative flex items-center px-3 py-1.5 rounded-lg bg-gradient-to-r from-teal-50 to-teal-100 border border-teal-200 text-teal-700 font-semibold text-sm hover:shadow hover:shadow-teal-500/20 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-teal-600 opacity-0 group-hover:opacity-10 rounded-lg transition-opacity" />
              <Phone className="h-4 w-4 mr-1.5" />
              <span className="whitespace-nowrap">+94 70 381 8181</span>
            </a>

            <a
              href="#contact"
              className="group relative px-4 py-2 rounded-lg bg-gradient-to-r from-teal-500 to-teal-600 text-white font-semibold text-sm hover:shadow-lg hover:shadow-teal-500/30 transition-all duration-300 hover:scale-[1.02]"
            >
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 rounded-lg transition-opacity" />
              <span className="relative whitespace-nowrap">Get Quote</span>
              <div className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-teal-400 animate-ping opacity-75"></div>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="lg:hidden group relative p-2 rounded-lg bg-gradient-to-r from-teal-50 to-teal-100 border border-teal-200"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className="relative w-5 h-5">
              <Menu
                className={`absolute inset-0 w-5 h-5 text-teal-600 transition-all duration-300 ${
                  mobileMenuOpen ? "opacity-0 rotate-90" : "opacity-100"
                }`}
              />
              <X
                className={`absolute inset-0 w-5 h-5 text-teal-600 transition-all duration-300 ${
                  mobileMenuOpen
                    ? "opacity-100 rotate-0"
                    : "opacity-0 -rotate-90"
                }`}
              />
            </div>
            <div className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-teal-500"></div>
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="py-3 border-t border-gray-100">
                <div className="space-y-0.5">
                  {navigation.map((item) => (
                    <div key={item.name}>
                      <a
                        href={item.href}
                        className="flex items-center justify-between px-3 py-3 rounded-lg hover:bg-teal-50 text-gray-700 hover:text-teal-600 font-medium text-sm transition-all duration-200"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <div className="flex items-center">
                          {item.icon && (
                            <span className="mr-3 text-base">{item.icon}</span>
                          )}
                          <span className="text-sm sm:text-base">
                            {item.name}
                          </span>
                        </div>
                        <div className="w-1.5 h-1.5 rounded-full bg-teal-400"></div>
                      </a>

                      {item.dropdown && (
                        <div className="ml-5 mt-0.5 space-y-0.5">
                          {item.dropdown.map((subItem) => (
                            <a
                              key={subItem.name}
                              href={subItem.href}
                              className="flex items-center px-3 py-2 rounded-lg hover:bg-teal-50 text-gray-600 hover:text-teal-600 text-xs transition-all duration-200"
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              <div className="w-1 h-1 rounded-full bg-teal-300 mr-2"></div>
                              <span className="text-xs sm:text-sm">
                                {subItem.name}
                              </span>
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}

                  {/* Mobile Contact Info */}
                  <div className="mt-3 pt-3 border-t border-gray-100 space-y-2">
                    <a
                      href="tel:+94112776342"
                      className="flex items-center px-3 py-2 rounded-lg bg-gradient-to-r from-teal-50 to-teal-100 text-teal-700 font-semibold text-sm"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Phone className="h-4 w-4 mr-3 flex-shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs text-gray-600">Call Us</div>
                        <div className="text-sm truncate">+94 11 277 6342</div>
                      </div>
                    </a>

                    <a
                      href="mailto:info@wisdomsolar.lk"
                      className="flex items-center px-3 py-2 rounded-lg bg-gradient-to-r from-teal-50 to-teal-100 text-teal-700 font-semibold text-sm"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Mail className="h-4 w-4 mr-3 flex-shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs text-gray-600">Email Us</div>
                        <div className="text-sm truncate">
                          info@wisdomsolar.lk
                        </div>
                      </div>
                    </a>

                    <div className="flex items-center px-3 py-2 rounded-lg bg-gradient-to-r from-teal-50 to-teal-100 text-teal-700">
                      <MapPin className="h-4 w-4 mr-3 flex-shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs text-gray-600">Visit Us</div>
                        <div className="text-sm leading-tight">
                          No 159A, Battaramulla Rd
                        </div>
                      </div>
                    </div>

                    <a
                      href="#contact"
                      className="block w-full text-center px-4 py-3 rounded-lg bg-gradient-to-r from-teal-500 to-teal-600 text-white font-semibold text-sm hover:shadow hover:shadow-teal-500/30 transition-all duration-300 mt-2"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Get Free Quote
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Progress Indicator */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-teal-400 via-teal-500 to-teal-600 opacity-20">
        <motion.div
          className="h-full bg-gradient-to-r from-teal-400 to-teal-500"
          animate={{ width: `${scrollProgress}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>
    </header>
  );
}

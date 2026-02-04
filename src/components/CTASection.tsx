"use client";

import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section id="contact" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl sm:rounded-2xl md:rounded-3xl overflow-hidden shadow-lg sm:shadow-xl md:shadow-2xl">
          <div className="grid lg:grid-cols-2">
            {/* Contact Form */}
            <div className="bg-gradient-to-br from-teal-500 to-teal-600 p-4 sm:p-6 md:p-8 lg:p-12">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4 md:mb-6"
              >
                Start Saving With Solar Today
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-teal-100 text-sm sm:text-base md:text-lg mb-4 sm:mb-6 md:mb-8"
              >
                Contact Wisdom Solar (Pvt) Ltd for a free site visit and
                quotation. Our team will analyze your electricity usage and
                recommend the most suitable solar solution.
              </motion.p>

              <form className="space-y-3 sm:space-y-4 md:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
                  <div>
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="w-full px-4 sm:px-6 py-3 sm:py-4 rounded-lg sm:rounded-xl bg-white/20 backdrop-blur-sm text-white placeholder-teal-100 border border-white/30 focus:outline-none focus:border-white focus:ring-2 focus:ring-teal-200 text-sm sm:text-base"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Email Address"
                      className="w-full px-4 sm:px-6 py-3 sm:py-4 rounded-lg sm:rounded-xl bg-white/20 backdrop-blur-sm text-white placeholder-teal-100 border border-white/30 focus:outline-none focus:border-white focus:ring-2 focus:ring-teal-200 text-sm sm:text-base"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
                  <div>
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      className="w-full px-4 sm:px-6 py-3 sm:py-4 rounded-lg sm:rounded-xl bg-white/20 backdrop-blur-sm text-white placeholder-teal-100 border border-white/30 focus:outline-none focus:border-white focus:ring-2 focus:ring-teal-200 text-sm sm:text-base"
                    />
                  </div>
                  <div>
                    <select className="w-full px-4 sm:px-6 py-3 sm:py-4 rounded-lg sm:rounded-xl bg-white/20 backdrop-blur-sm text-white border border-white/30 focus:outline-none focus:border-white focus:ring-2 focus:ring-teal-200 text-sm sm:text-base appearance-none">
                      <option value="" className="bg-teal-600 text-white">
                        Select Service
                      </option>
                      <option
                        value="on-grid"
                        className="bg-teal-600 text-white"
                      >
                        On-Grid System
                      </option>
                      <option
                        value="off-grid"
                        className="bg-teal-600 text-white"
                      >
                        Off-Grid System
                      </option>
                      <option value="hybrid" className="bg-teal-600 text-white">
                        Hybrid System
                      </option>
                      <option
                        value="consultation"
                        className="bg-teal-600 text-white"
                      >
                        Consultation
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <textarea
                    placeholder="Tell us about your requirements..."
                    rows={3}
                    className="w-full px-4 sm:px-6 py-3 sm:py-4 rounded-lg sm:rounded-xl bg-white/20 backdrop-blur-sm text-white placeholder-teal-100 border border-white/30 focus:outline-none focus:border-white focus:ring-2 focus:ring-teal-200 text-sm sm:text-base"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-white text-teal-700 font-bold text-sm sm:text-base md:text-lg py-3 sm:py-4 rounded-lg sm:rounded-xl border-2 border-teal-200 hover:bg-teal-50 hover:border-teal-300 hover:text-teal-800 hover:shadow-lg hover:shadow-teal-500/20 transition-all duration-300"
                >
                  Request a Free Quote
                </button>
              </form>
            </div>

            {/* Contact Info & Map */}
            <div className="bg-white p-4 sm:p-6 md:p-8 lg:p-12">
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-4 sm:mb-6 md:mb-8"
              >
                Contact Information
              </motion.h3>

              <div className="space-y-4 sm:space-y-6 md:space-y-8">
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="p-2 sm:p-3 bg-teal-100 rounded-lg flex-shrink-0">
                    <Phone className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-teal-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm sm:text-base md:text-lg mb-1">
                      Phone / WhatsApp
                    </h4>
                    <a
                      href="tel:+94112776342"
                      className="text-gray-600 hover:text-teal-600 transition-colors text-sm sm:text-base"
                    >
                      +94 11 277 6342
                    </a>
                    <br />
                    <a
                      href="tel:+94703818181"
                      className="text-gray-600 hover:text-teal-600 transition-colors text-sm sm:text-base"
                    >
                      +94 70 381 8181
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="p-2 sm:p-3 bg-teal-100 rounded-lg flex-shrink-0">
                    <Mail className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-teal-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm sm:text-base md:text-lg mb-1">
                      Email
                    </h4>
                    <a
                      href="mailto:info@wisdomsolar.lk"
                      className="text-gray-600 hover:text-teal-600 transition-colors text-sm sm:text-base"
                    >
                      info@wisdomsolar.lk
                    </a>
                    <br />
                    <a
                      href="mailto:sales@wisdomsolar.lk"
                      className="text-gray-600 hover:text-teal-600 transition-colors text-sm sm:text-base"
                    >
                      sales@wisdomsolar.lk
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="p-2 sm:p-3 bg-teal-100 rounded-lg flex-shrink-0">
                    <MapPin className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-teal-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm sm:text-base md:text-lg mb-1">
                      Address
                    </h4>
                    <p className="text-gray-600 text-sm sm:text-base">
                      Wisdom Solar (Pvt) Ltd
                      <br />
                      No 159A, Battaramulla – Pannipitiya Rd,
                      <br />
                      Thalawatugoda 10116, Sri Lanka
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="p-2 sm:p-3 bg-teal-100 rounded-lg flex-shrink-0">
                    <Clock className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-teal-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm sm:text-base md:text-lg mb-1">
                      Business Hours
                    </h4>
                    <p className="text-gray-600 text-sm sm:text-base">
                      Monday - Friday: 8:30 AM - 5:30 PM
                      <br />
                      Saturday: 9:00 AM - 1:00 PM
                      <br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="mt-4 sm:mt-6 md:mt-8 rounded-lg sm:rounded-xl overflow-hidden border border-gray-200">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.1672863291037!2d79.93777407499603!3d6.870549193128148!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae25092dd444689%3A0x9a6eb355bc1e081b!2sWisdom%20Solar%20Pvt%20Ltd!5e0!3m2!1sen!2slk!4v1767552919862!5m2!1sen!2slk"
                  width="100%"
                  height="200"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Wisdom Solar Location"
                  className="w-full"
                ></iframe>
                <div className="p-2 sm:p-3 md:p-4 bg-gray-50">
                  <p className="text-xs sm:text-sm text-gray-600 text-center">
                    Visit our office in Thalawatugoda, Sri Lanka
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 sm:mt-6 md:mt-8 pt-4 sm:pt-6 md:pt-8 border-t border-gray-100">
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 md:gap-4">
                  <a
                    href="tel:+94703818181"
                    className="flex-1 px-4 py-2.5 sm:py-3.5 md:py-4 rounded-lg sm:rounded-xl bg-gradient-to-r from-teal-500 to-teal-600 text-white font-semibold text-center hover:from-teal-600 hover:to-teal-700 hover:shadow-lg hover:shadow-teal-500/30 transition-all duration-300 text-sm sm:text-base"
                  >
                    Call Now
                  </a>
                  <a
                    href="https://wa.me/+94703818181"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-4 py-2.5 sm:py-3.5 md:py-4 rounded-lg sm:rounded-xl bg-white border-2 border-teal-200 text-teal-600 font-semibold text-center hover:bg-teal-50 hover:border-teal-300 transition-all duration-300 text-sm sm:text-base"
                  >
                    WhatsApp
                  </a>
                </div>
                <p className="text-center text-gray-500 text-xs sm:text-sm mt-2 sm:mt-3 md:mt-4">
                  We respond within 30 minutes during business hours
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

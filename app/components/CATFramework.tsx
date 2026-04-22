"use client";

import { motion } from "framer-motion";
import { CAT_STEPS } from "../lib/constants";

export default function CATFramework() {
  return (
    <section id="cat" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-widest mb-3">
            Our Methodology
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            The CAT Framework
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            A proven 3-step methodology ensuring learning translates into real-world performance.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-0">
          {CAT_STEPS.map((step, i) => (
            <div key={step.id} className="flex lg:flex-col items-center flex-1 w-full">
              {/* Step card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                whileHover={{ y: -6, boxShadow: "0 24px 48px rgba(59,130,246,0.2)" }}
                className="flex-1 lg:flex-none lg:w-full"
              >
                <div className="bg-white border-2 border-gray-100 rounded-2xl p-8 shadow-sm hover:border-blue-200 transition-all duration-300 text-center">
                  <div
                    className={`w-20 h-20 ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg`}
                  >
                    <span className="text-white font-black text-4xl">{step.id}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>

              {/* Arrow connector (between steps) */}
              {i < CAT_STEPS.length - 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.15 + 0.3 }}
                  className="flex items-center justify-center px-4 py-2 lg:py-6"
                >
                  <div className="text-blue-400 font-bold text-2xl lg:rotate-0 rotate-90">
                    →
                  </div>
                </motion.div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-blue-50 border border-blue-100 rounded-2xl px-8 py-4">
            <span className="text-2xl">💡</span>
            <p className="text-blue-700 font-semibold">
              CAT = Concept → Application → Tools — the Accredian learning edge
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

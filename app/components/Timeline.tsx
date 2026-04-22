"use client";

import { motion } from "framer-motion";
import { TIMELINE_STEPS } from "../lib/constants";

export default function Timeline() {
  return (
    <section id="edge" className="py-16 bg-gradient-to-br from-blue-600 to-indigo-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-blue-200 font-semibold text-sm uppercase tracking-widest mb-3">
            Why Choose Us
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            The Accredian Edge
          </h2>
          <p className="text-blue-100 max-w-xl mx-auto">
            A proven end-to-end approach that transforms enterprise learning into lasting impact.
          </p>
        </motion.div>

        {/* Desktop horizontal timeline */}
        <div className="hidden lg:block relative">
          {/* Connecting line */}
          <div className="absolute top-8 left-0 right-0 h-0.5 bg-blue-400/40" />

          <div className="relative grid grid-cols-7 gap-4">
            {TIMELINE_STEPS.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                {/* Step circle */}
                <motion.div
                  whileHover={{ scale: 1.15 }}
                  className="w-16 h-16 rounded-full bg-white text-blue-700 font-bold text-lg flex items-center justify-center shadow-lg mb-4 border-4 border-blue-400 z-10 relative"
                >
                  {step.step}
                </motion.div>
                <h3 className="text-white font-semibold text-sm mb-2">{step.title}</h3>
                <p className="text-blue-200 text-xs leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile vertical timeline */}
        <div className="lg:hidden space-y-6">
          {TIMELINE_STEPS.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex gap-4"
            >
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-white text-blue-700 font-bold text-sm flex items-center justify-center shadow-md border-2 border-blue-300 flex-shrink-0">
                  {step.step}
                </div>
                {i < TIMELINE_STEPS.length - 1 && (
                  <div className="w-0.5 bg-blue-400/40 flex-1 mt-2" />
                )}
              </div>
              <div className="pb-6">
                <h3 className="text-white font-semibold text-base mb-1">{step.title}</h3>
                <p className="text-blue-200 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

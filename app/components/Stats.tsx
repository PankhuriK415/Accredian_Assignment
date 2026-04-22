"use client";

import { motion } from "framer-motion";
import { STATS } from "../lib/constants";

export default function Stats() {
  return (
    <section id="stats" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Our Impact in Numbers
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Driving measurable outcomes for enterprises across industries.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4, boxShadow: "0 20px 40px rgba(59,130,246,0.15)" }}
              className="relative bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-8 text-white text-center overflow-hidden"
            >
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-2 right-4 text-8xl opacity-30">{stat.icon}</div>
              </div>
              <div className="relative z-10">
                <div className="text-5xl mb-2">{stat.icon}</div>
                <div className="text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-blue-100 font-medium">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

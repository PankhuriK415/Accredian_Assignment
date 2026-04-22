"use client";

import { motion } from "framer-motion";
import { PARTNERS } from "../lib/constants";

const PARTNER_COLORS: Record<string, string> = {
  Reliance: "from-blue-500 to-blue-700",
  HCL: "from-cyan-500 to-cyan-700",
  IBM: "from-blue-700 to-blue-900",
  CRF: "from-green-500 to-green-700",
  ADP: "from-red-500 to-red-700",
  Bayer: "from-green-600 to-emerald-800",
};

export default function Partnerships() {
  return (
    <section id="partnerships" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-widest mb-3">
            Trusted By
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Our Enterprise Partners
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Partnering with leading global organizations to deliver world-class learning.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {PARTNERS.map((partner, i) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ scale: 1.06, y: -2 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col items-center justify-center gap-2 cursor-pointer hover:shadow-md transition-all"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${PARTNER_COLORS[partner.name] ?? "from-gray-500 to-gray-700"} flex items-center justify-center`}
              >
                <span className="text-white font-bold text-sm">
                  {partner.abbr.slice(0, 2)}
                </span>
              </div>
              <span className="font-semibold text-gray-700 text-sm">{partner.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

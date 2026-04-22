"use client";

import { motion } from "framer-motion";
import { AUDIENCE } from "../lib/constants";

export default function Audience() {
  return (
    <section id="audience" className="py-16 bg-blue-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-blue-200 font-semibold text-sm uppercase tracking-widest mb-3">
            Built For
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Who Should Join
          </h2>
          <p className="text-blue-100 max-w-xl mx-auto">
            Our programs are designed to serve the full spectrum of your enterprise workforce.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {AUDIENCE.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4, backgroundColor: "rgba(255,255,255,0.15)" }}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-7 text-white text-center transition-all duration-300 cursor-pointer"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="font-bold text-xl mb-3">{item.title}</h3>
              <p className="text-blue-100 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

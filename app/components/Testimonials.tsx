"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TESTIMONIALS } from "../lib/constants";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = (index: number) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  const prev = () => goTo((current - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => goTo((current + 1) % TESTIMONIALS.length);

  const t = TESTIMONIALS[current];

  return (
    <section id="testimonials" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-widest mb-3">
            Success Stories
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Testimonials from Our Partners
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Hear what enterprise leaders say about their Accredian experience.
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative max-w-3xl mx-auto">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -direction * 60 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <div className="bg-gray-50 border border-gray-100 rounded-3xl p-8 sm:p-10 shadow-sm">
                {/* Quote mark */}
                <div className="text-6xl text-blue-200 font-serif leading-none mb-4">&ldquo;</div>

                <p className="text-gray-700 text-lg leading-relaxed mb-8 italic">
                  {t.quote}
                </p>

                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${t.color} flex items-center justify-center`}
                    >
                      <span className="text-white font-bold text-sm">
                        {t.logo.slice(0, 2)}
                      </span>
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{t.author}</p>
                      <p className="text-gray-500 text-sm">{t.role}</p>
                    </div>
                  </div>

                  <div
                    className={`bg-gradient-to-br ${t.color} text-white px-4 py-1.5 rounded-full text-sm font-semibold`}
                  >
                    {t.company}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border-2 border-blue-200 text-blue-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all flex items-center justify-center font-bold"
            >
              ←
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`transition-all duration-300 rounded-full ${
                    i === current
                      ? "w-6 h-3 bg-blue-600"
                      : "w-3 h-3 bg-gray-200 hover:bg-blue-300"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full border-2 border-blue-200 text-blue-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all flex items-center justify-center font-bold"
            >
              →
            </button>
          </div>
        </div>

        {/* All logos below */}
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          {TESTIMONIALS.map((t, i) => (
            <motion.button
              key={t.company}
              onClick={() => goTo(i)}
              whileHover={{ scale: 1.05 }}
              className={`flex items-center gap-3 px-5 py-3 rounded-xl border-2 transition-all ${
                i === current
                  ? "border-blue-600 bg-blue-50 shadow-md"
                  : "border-gray-200 bg-white hover:border-blue-200"
              }`}
            >
              <div
                className={`w-8 h-8 rounded-lg bg-gradient-to-br ${t.color} flex items-center justify-center`}
              >
                <span className="text-white font-bold text-xs">{t.logo.slice(0, 2)}</span>
              </div>
              <span className="font-semibold text-gray-700 text-sm">{t.company}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}

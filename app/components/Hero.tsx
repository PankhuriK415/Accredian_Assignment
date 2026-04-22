"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const FEATURES = [
  { icon: "✅", text: "Tailored Solutions" },
  { icon: "✅", text: "Industry Insights" },
  { icon: "✅", text: "Expert Guidance" },
];

interface LeadForm {
  name: string;
  email: string;
  phone: string;
}

export default function Hero() {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<LeadForm>({ name: "", email: "", phone: "" });
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error"; msg: string } | null>(null);
  const [errors, setErrors] = useState<Partial<LeadForm>>({});

  const validate = () => {
    const e: Partial<LeadForm> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Valid email required";
    if (!form.phone.match(/^\+?[\d\s\-()]{7,15}$/)) e.phone = "Valid phone required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setToast({ type: "success", msg: "Thanks! Our team will reach out shortly." });
        setShowForm(false);
        setForm({ name: "", email: "", phone: "" });
      } else {
        setToast({ type: "error", msg: "Something went wrong. Please try again." });
      }
    } catch {
      setToast({ type: "error", msg: "Network error. Please try again." });
    } finally {
      setSubmitting(false);
      setTimeout(() => setToast(null), 4000);
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-16 bg-gradient-to-br from-blue-50 via-white to-indigo-50 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-100 rounded-full opacity-50 blur-3xl" />
        <div className="absolute top-1/2 -left-20 w-72 h-72 bg-indigo-100 rounded-full opacity-40 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12 py-16 lg:py-24 min-h-[calc(100vh-64px)]">
        {/* Left Content */}
        <motion.div
          className="flex-1 text-center lg:text-left"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
            Trusted by 10,000+ Professionals
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
            Next-Gen Expertise{" "}
            <span className="text-blue-600">For Your Enterprise</span>
          </h1>

          <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0">
            Upskill your workforce with industry-aligned programs from IIT/IIM faculty.
            Drive measurable outcomes across teams, roles, and domains.
          </p>

          {/* Features */}
          <ul className="flex flex-col sm:flex-row gap-3 mb-10 justify-center lg:justify-start">
            {FEATURES.map((f) => (
              <li
                key={f.text}
                className="flex items-center gap-2 text-gray-700 font-medium"
              >
                <span className="text-green-500 text-lg">{f.icon}</span>
                {f.text}
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setShowForm(true)}
              className="px-8 py-3.5 bg-blue-600 text-white font-semibold rounded-xl shadow-lg hover:bg-blue-700 transition-colors text-base"
            >
              Enquire Now
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                const el = document.getElementById("how-it-works");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-8 py-3.5 border-2 border-blue-600 text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-colors text-base"
            >
              Learn More
            </motion.button>
          </div>
        </motion.div>

        {/* Right Illustration */}
        <motion.div
          className="flex-1 flex justify-center lg:justify-end"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
        >
          <div className="relative w-full max-w-lg">
            {/* Main card */}
            <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-3xl">
                  🎓
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-lg">Enterprise Learning</p>
                  <p className="text-gray-500 text-sm">Powered by IIT & IIM Faculty</p>
                </div>
              </div>

              {/* Professionals illustration */}
              <div className="flex gap-4 mb-6">
                {["💼", "👩‍💻", "📊", "🚀"].map((emoji, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl p-4 text-center"
                  >
                    <span className="text-2xl">{emoji}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                {[
                  { label: "Programs Delivered", value: "200+", color: "bg-blue-500" },
                  { label: "Satisfaction Rate", value: "96%", color: "bg-green-500" },
                  { label: "Enterprise Partners", value: "50+", color: "bg-purple-500" },
                ].map((stat) => (
                  <div key={stat.label} className="flex items-center justify-between">
                    <span className="text-gray-600 text-sm">{stat.label}</span>
                    <span
                      className={`${stat.color} text-white text-sm font-bold px-3 py-1 rounded-full`}
                    >
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 border border-gray-100 flex items-center gap-3"
            >
              <span className="text-2xl">⭐</span>
              <div>
                <p className="font-bold text-gray-900 text-sm">4.9/5 Rating</p>
                <p className="text-gray-500 text-xs">From 10K+ Learners</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Enquire Now Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md relative"
          >
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl"
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Get In Touch</h2>
            <p className="text-gray-500 text-sm mb-6">
              Fill in your details and we'll reach out within 24 hours.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="Full Name *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.name ? "border-red-400" : "border-gray-200"
                  }`}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Work Email *"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.email ? "border-red-400" : "border-gray-200"
                  }`}
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>
              <div>
                <input
                  type="tel"
                  placeholder="Phone Number *"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.phone ? "border-red-400" : "border-gray-200"
                  }`}
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-60"
              >
                {submitting ? "Submitting..." : "Submit Enquiry"}
              </button>
            </form>
          </motion.div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className={`fixed bottom-6 right-6 z-50 px-6 py-4 rounded-xl shadow-xl text-white font-medium text-sm ${
            toast.type === "success" ? "bg-green-600" : "bg-red-600"
          }`}
        >
          {toast.msg}
        </motion.div>
      )}
    </section>
  );
}

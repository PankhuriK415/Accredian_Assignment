"use client";

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    href: "#",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    ),
  },
  {
    name: "Twitter",
    href: "#",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "#",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-2.75 12.64 12.64 0 00-8.64 0 4.83 4.83 0 01-3.77 2.75A48.65 48.65 0 003 12a48.65 48.65 0 001.41 5.31 4.83 4.83 0 003.77 2.75 12.64 12.64 0 008.64 0 4.83 4.83 0 003.77-2.75A48.65 48.65 0 0021 12a48.65 48.65 0 00-1.41-5.31zM9.75 15.02V8.98L15.5 12z" />
      </svg>
    ),
  },
];

const FOOTER_LINKS = [
  { label: "About Us", href: "#" },
  { label: "Blog", href: "#" },
  { label: "Why Accredian", href: "#" },
  { label: "Careers", href: "#" },
  { label: "Privacy Policy", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <span className="font-bold text-white text-lg">
                Accredian{" "}
                <span className="text-blue-400 font-semibold text-sm">Enterprise</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Empowering enterprises with next-generation learning solutions backed by IIT &
              IIM expertise.
            </p>
            <div className="flex gap-3">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-blue-600 text-gray-400 hover:text-white flex items-center justify-center transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-blue-400 text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-white font-semibold mb-4">Programs</h3>
            <ul className="space-y-2.5">
              {[
                "Gen-AI Mastery",
                "Product Management",
                "Data Science",
                "Leadership",
                "Fintech",
              ].map((p) => (
                <li key={p}>
                  <a
                    href="#how-it-works"
                    className="text-gray-400 hover:text-blue-400 text-sm transition-colors"
                  >
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-gray-400">
                <span className="mt-0.5">📧</span>
                <a
                  href="mailto:enterprise@accredian.com"
                  className="hover:text-blue-400 transition-colors"
                >
                  enterprise@accredian.com
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-gray-400">
                <span className="mt-0.5">📍</span>
                <span>
                  Accredian, 3rd Floor, Tower B,
                  <br />
                  Unitech Cyber Park, Sector 39,
                  <br />
                  Gurugram, Haryana 122003
                </span>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-gray-400">
                <span className="mt-0.5">📞</span>
                <a href="tel:+919818048222" className="hover:text-blue-400 transition-colors">
                  +91 98180 48222
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Accredian Enterprise. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-gray-500 text-xs">
            <span>Built with</span>
            <span className="text-red-400">♥</span>
            <span>by Accredian Team</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

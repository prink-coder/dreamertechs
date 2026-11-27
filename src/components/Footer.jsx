import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer = ({ setActivePage }) => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-200">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-linear-to-br from-blue-600 to-sky-400 flex items-center justify-center text-white font-extrabold text-lg">
                D
              </div>
              <div className="leading-tight">
                <span className="block font-bold text-slate-800 text-base">
                  Dreamer
                </span>
                <span className="block text-xs text-slate-500 -mt-0.5">
                  Technologies
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed mb-5">
              Innovative software solutions, cloud tools, and custom web & mobile
              applications engineered for seamless business growth.
            </p>
            <div className="flex items-center gap-3">
              {['f', 'in', 't', 'yt'].map((social) => (
                <a
                  key={social}
                  href="#social"
                  className="w-8 h-8 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center hover:bg-blue-700 transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              {['home', 'about', 'products', 'services', 'blog', 'contact'].map(
                (page) => (
                  <li key={page}>
                    <button
                      onClick={() => setActivePage(page)}
                      className="capitalize hover:text-blue-600 transition-colors"
                    >
                      {page}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Our Services</h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>CRM Solutions</li>
              <li>IP Telephony</li>
              <li>Web Development</li>
              <li>Mobile Apps</li>
              <li>Linux & Cloud</li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-blue-600 shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-600 shrink-0" />
                <span>info@dreamertechs.com</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span>Vapi, Gujarat, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Tagline */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Dreamer Technologies. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#privacy" className="hover:text-blue-600">Privacy Policy</a>
            <span>|</span>
            <a href="#terms" className="hover:text-blue-600">Terms & Conditions</a>
          </div>
        </div>

        <p className="text-center italic font-serif text-2xl sm:text-3xl text-slate-700 mt-10">
          Dream Bigger. Grow Faster.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
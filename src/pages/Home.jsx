import React from 'react';
import Reveal from '../components/Reveal';
import {
  Users,
  PhoneCall,
  Globe,
  Smartphone,
  Code2,
  Star,
  Award,
  CheckCircle2,
  Send,
} from 'lucide-react';

const Home = ({ setActivePage }) => {
  const products = ['SuiteCRM', 'Vicidial', 'FreePBX', 'Tally.ERP', 'SugarCRM'];

  const services = [
    { icon: Users, title: 'CRM Solutions & Customization' },
    { icon: PhoneCall, title: 'IP Telephony & Call Center' },
    { icon: Globe, title: 'Web & E-Commerce Development' },
    { icon: Smartphone, title: 'Mobile App Development' },
    { icon: Code2, title: 'PHP & API Integration' },
  ];

  const stats = [
    { icon: Star, value: '500+', label: 'Happy Clients', color: 'text-amber-500' },
    { icon: CheckCircle2, value: '1000+', label: 'Projects Delivered', color: 'text-blue-600' },
    { icon: Award, value: '25+', label: 'Expert Engineers', color: 'text-indigo-600' },
    { icon: Users, value: '99%', label: 'Client Retention', color: 'text-emerald-600' },
  ];

  const testimonials = [
    {
      name: 'Rakesh Mehta',
      role: 'CEO, FinEdge India',
      quote:
        'Dreamer Technologies streamlined our entire sales pipeline with a tailored SuiteCRM deployment.',
    },
    {
      name: 'Priya Sharma',
      role: 'Director, CloudServe',
      quote:
        'Professional, reliable, and responsive. Their IP telephony setup scaled effortlessly with our team.',
    },
    {
      name: 'Amit Verma',
      role: 'CTO, TechHaven',
      quote:
        'Excellent technical support and clean architecture across our web and mobile platforms.',
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-linear-to-br from-sky-50 via-white to-blue-50 py-16 lg:py-24">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -right-24 w-80 h-80 bg-sky-200/30 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <span className="inline-block px-3.5 py-1 rounded-full bg-blue-100/80 text-blue-700 text-xs font-semibold tracking-wide mb-4">
              Next-Gen Enterprise Software
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight mb-5">
              Smart Technology. <br />
              Seamless Business <br />
              <span className="bg-linear-to-r from-blue-600 to-sky-500 bg-clip-text text-transparent">
                Growth.
              </span>
            </h1>
            <p className="text-slate-600 text-lg leading-relaxed mb-8 max-w-xl">
              Powerful CRM, IP Telephony, and custom software solutions built to
              accelerate your operations and take your business to the next level.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => setActivePage('services')}
                className="group bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3.5 rounded-full shadow-md hover:shadow-lg hover:shadow-blue-600/25 transition-all duration-300 active:scale-95 flex items-center gap-2"
              >
                <span>Explore Our Services</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  &rarr;
                </span>
              </button>
              <button
                onClick={() => setActivePage('contact')}
                className="bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 hover:border-blue-300 font-medium px-6 py-3.5 rounded-full shadow-sm transition-all duration-300 active:scale-95"
              >
                Talk to an Expert
              </button>
            </div>
          </Reveal>

          {/* Floating Dashboard UI Mockup Card */}
          <Reveal delay={200}>
            <div className="animate-float bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl shadow-blue-900/10 border border-slate-100 p-6">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-100">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-400" />
                  <span className="w-3 h-3 rounded-full bg-amber-400" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400" />
                </div>
                <span className="text-xs font-medium text-slate-400">
                  Enterprise Analytics Overview
                </span>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-sky-50 p-4 rounded-xl transition-transform duration-300 hover:scale-105">
                  <p className="text-xs text-slate-500">Active Leads</p>
                  <p className="text-xl font-bold text-slate-900 mt-1">12,540</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-xl transition-transform duration-300 hover:scale-105">
                  <p className="text-xs text-slate-500">Calls Routed</p>
                  <p className="text-xl font-bold text-blue-600 mt-1">3,230</p>
                </div>
                <div className="bg-indigo-50 p-4 rounded-xl transition-transform duration-300 hover:scale-105">
                  <p className="text-xs text-slate-500">Revenue</p>
                  <p className="text-xl font-bold text-indigo-600 mt-1">$125K</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 items-center">
                <div className="col-span-2 bg-slate-50 p-4 rounded-xl h-28 flex items-end gap-2">
                  {[40, 65, 50, 85, 70, 95].map((height, idx) => (
                    <div
                      key={idx}
                      style={{ height: `${height}%` }}
                      className="flex-1 bg-linear-to-t from-blue-600 to-sky-400 rounded-t-md transition-all duration-300 hover:opacity-80"
                    />
                  ))}
                </div>
                <div className="bg-slate-50 p-4 rounded-xl h-28 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full border-8 border-blue-600 border-t-sky-300 animate-spin [animation-duration:12s]" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Trusted Products Strip */}
      <section className="py-10 bg-white border-b border-slate-100">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-6">
            Our Trusted Products & Technologies
          </p>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {products.map((item) => (
              <div
                key={item}
                className="px-6 py-3 rounded-xl bg-slate-50 border border-slate-100 text-slate-700 font-semibold text-sm hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 hover:-translate-y-0.5 transition-all duration-300 cursor-default"
              >
                {item}
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* End-to-End Solutions */}
      <section className="py-16 bg-slate-50/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Our Services
            </span>
            <h2 className="text-3xl font-bold text-slate-900 mt-1">
              End-to-End Technology Solutions
            </h2>
            <div className="w-24 h-1 bg-linear-to-r from-blue-600 to-sky-400 rounded-full mx-auto mt-3" />
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {services.map((srv, idx) => {
              const Icon = srv.icon;
              return (
                <Reveal key={srv.title} delay={idx * 90}>
                  <div
                    onClick={() => setActivePage('services')}
                    className="group h-full bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-blue-900/5 hover:-translate-y-1.5 hover:border-blue-200 transition-all duration-300 cursor-pointer text-center"
                  >
                    <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white group-hover:scale-110 transition-all duration-300 flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold text-slate-800 group-hover:text-blue-600 transition-colors text-sm leading-snug">
                      {srv.title}
                    </h3>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Stats Strip with Blue Underline Accent */}
          <div className="mt-12 bg-white rounded-2xl border border-slate-100 shadow-sm px-6 py-7">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
              {stats.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <Reveal key={stat.label} delay={idx * 100}>
                    <div className="flex flex-col items-center text-center pt-4 lg:pt-0 first:pt-0">
                      <div className="flex items-center gap-2.5">
                        <Icon className={`w-6 h-6 ${stat.color} shrink-0`} />
                        <p className="text-2xl font-bold text-slate-900">
                          {stat.value}
                        </p>
                      </div>
                      <p className="text-xs font-medium text-slate-500 mt-1">
                        {stat.label}
                      </p>
                      <span className="block w-12 h-0.5 bg-blue-500 rounded-full mt-2.5" />
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-2xl sm:text-3xl font-bold text-center text-slate-900 mb-10">
              What Our Clients Say
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <Reveal key={t.name} delay={idx * 120}>
                <div className="h-full p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-lg hover:border-blue-100 hover:-translate-y-1 transition-all duration-300">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-11 h-11 rounded-full bg-linear-to-br from-blue-600 to-sky-400 text-white font-bold flex items-center justify-center shadow-sm">
                      {t.name[0]}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{t.name}</h4>
                      <p className="text-xs text-slate-500">{t.role}</p>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 italic mb-4">"{t.quote}"</p>
                  <div className="text-amber-400 text-sm">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-7xl mx-auto bg-linear-to-r from-sky-100 via-blue-50 to-indigo-100 rounded-3xl p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-6 border border-blue-100/80 shadow-sm">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
                Let's build something great together!
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Get in touch today for a tailored consultation and project roadmap.
              </p>
            </div>
            <button
              onClick={() => setActivePage('contact')}
              className="group bg-blue-600 hover:bg-blue-700 text-white font-medium px-7 py-3.5 rounded-full shadow-md hover:shadow-lg hover:shadow-blue-600/25 flex items-center gap-2 transition-all duration-300 active:scale-95 shrink-0"
            >
              <span>Start a Project</span>
              <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </Reveal>
      </section>
    </div>
  );
};

export default Home;
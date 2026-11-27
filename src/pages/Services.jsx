import React from 'react';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import {
  Users,
  PhoneCall,
  Globe,
  Smartphone,
  Code2,
  Cpu,
  CloudLightning,
  Send,
} from 'lucide-react';
import servicesLaptopImg from '../assets/servicesLaptopImg.jpeg'; // Make sure the asset exists

const Services = ({ setActivePage }) => {
  const services = [
    {
      icon: Users,
      title: 'CRM Solutions & Customization',
      desc: 'Tailored SuiteCRM and SugarCRM workflows to manage leads, sales pipelines, and customer records effortlessly.',
      accent: 'border-blue-100 bg-blue-50/50',
    },
    {
      icon: PhoneCall,
      title: 'IP Telephony & Call Center',
      desc: 'Enterprise VoIP, Vicidial, and FreePBX call center setups with automated routing, recording, and analytics.',
      accent: 'border-indigo-100 bg-indigo-50/50',
    },
    {
      icon: Globe,
      title: 'Web & E-Commerce Development',
      desc: 'Responsive, high-speed websites and online stores built with React, PHP, and modern framework architecture.',
      accent: 'border-sky-100 bg-sky-50/50',
    },
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      desc: 'Cross-platform Android and iOS mobile apps designed for intuitive user experiences and daily operations.',
      accent: 'border-teal-100 bg-teal-50/50',
    },
    {
      icon: Code2,
      title: 'PHP & API Integration',
      desc: 'Secure backend architecture, custom REST APIs, and third-party payment or ERP integrations.',
      accent: 'border-amber-100 bg-amber-50/50',
    },
    {
      icon: Cpu,
      title: 'Linux & Cloud Solutions',
      desc: 'Server hardening, cloud migration, automated backups, and 24/7 infrastructure monitoring.',
      accent: 'border-rose-100 bg-rose-50/50',
    },
  ];

  const headerVisual = (
    <div className="hidden lg:block relative w-113 h-63 shrink-0 self-center">
      <img
        src={servicesLaptopImg}
        alt="Technical analytics illustration"
        className="w-full h-full object-contain"
      />
    </div>
  );

  return (
    <div className="overflow-hidden bg-white">
      <PageHeader
        title="Our Services"
        subtitle="Comprehensive Solutions for Your Business"
        breadcrumb="Services"
        onHomeClick={() => setActivePage('home')}
        rightVisual={headerVisual}
      />

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-slate-900 leading-tight">
            End-to-End Technology Services
          </h2>
          <div className="w-24 h-1 bg-linear-to-r from-blue-600 to-sky-400 rounded-full mx-auto mt-4" />
        </Reveal>

        {/* Structured 3x2 Grid for Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <Reveal key={srv.title} delay={idx * 80}>
                <div className="group h-full bg-white p-8 rounded-3xl border border-slate-200 hover:border-blue-200 shadow-sm hover:shadow-xl hover:shadow-blue-900/5 hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center text-center">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 shadow-inner ${srv.accent}`}>
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-3 leading-snug group-hover:text-blue-600 transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {srv.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Custom Solution Call to Action Section */}
        <Reveal>
          <div className="bg-linear-to-r from-sky-100 via-blue-50 to-indigo-100 rounded-3xl p-8 sm:p-10 border border-blue-100/85 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm max-w-5xl mx-auto">
            <div className="text-center sm:text-left">
              <h3 className="text-2xl font-extrabold text-slate-900 mb-2">
                Need a Custom Solution?
              </h3>
              <p className="text-slate-600 text-sm sm:text-base">
                Tell us about your requirements and our architects will build a custom plan for you.
              </p>
            </div>
            <button
              onClick={() => setActivePage('contact')}
              className="group bg-blue-600 hover:bg-blue-700 text-white font-medium px-7 py-3.5 rounded-full shadow-md hover:shadow-lg hover:shadow-blue-600/25 flex items-center gap-2 transition-all duration-300 active:scale-95 shrink-0"
            >
              <span>Contact Us</span>
              <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </Reveal>
      </section>
    </div>
  );
};

export default Services;

import React from 'react';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { Target, Eye, CheckCircle2 } from 'lucide-react';
import { DEFAULT_SITE_CONTENT } from '../data/siteContent';

const About = ({ setActivePage, siteContent }) => {
  const about = siteContent?.about || DEFAULT_SITE_CONTENT.about;

  const bannerVisual = (
    <div className="hidden lg:block relative w-113 h-63 rounded-2xl overflow-hidden border border-blue-100/80 shadow-xs shrink-0">
      <img
        src={about.bannerImage}
        alt="Dreamer Technologies modern office building"
        className="w-full h-full object-cover object-right"
      />
      <div className="absolute top-3 right-4 text-right pointer-events-none">
        <span className="block text-xs font-extrabold text-slate-900 leading-tight">
          {siteContent?.brand?.shortName || 'Dreamer'}
        </span>
        <span className="block text-[11px] font-bold text-blue-600 leading-tight">
          {siteContent?.brand?.subName || 'Technologies'}
        </span>
      </div>
    </div>
  );

  return (
    <div className="overflow-hidden bg-white">
      <PageHeader
        title={about.title}
        subtitle={about.subtitle}
        breadcrumb="About Us"
        onHomeClick={() => setActivePage('home')}
        rightVisual={bannerVisual}
      />

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <Reveal className="lg:col-span-7">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-6">{about.whoWeAreHeading}</h2>
            <p className="text-slate-600 leading-relaxed mb-4 text-base">{about.whoWeAreP1}</p>
            <p className="text-slate-600 leading-relaxed mb-8 text-base">{about.whoWeAreP2}</p>
            <button
              onClick={() => setActivePage('services')}
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-6 py-3 rounded-full hover:shadow-md hover:shadow-blue-600/20 active:scale-95 transition-all"
            >
              Our Services &rarr;
            </button>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-5">
            <div className="relative group rounded-3xl overflow-hidden shadow-lg border border-slate-200">
              <img
                src={about.teamImage}
                alt="Software engineering team collaborating around a laptop"
                className="w-full h-80 object-cover group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-linear-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />
            </div>
          </Reveal>
        </div>

        <Reveal className="text-center mb-10">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">{about.missionHeading}</h2>
          <div className="w-16 h-0.5 bg-blue-600 rounded-full mx-auto mt-2" />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <Reveal delay={50}>
            <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-xs hover:shadow-md hover:border-blue-200 transition-all flex flex-col sm:flex-row items-center sm:items-start gap-5">
              <div className="w-14 h-14 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100 shadow-inner">
                <Target className="w-6 h-6" />
              </div>
              <div className="text-center sm:text-left">
                <h3 className="font-bold text-slate-950 text-lg mb-2">{about.missionTitle}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{about.missionText}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-xs hover:shadow-md hover:border-blue-200 transition-all flex flex-col sm:flex-row items-center sm:items-start gap-5">
              <div className="w-14 h-14 rounded-full bg-sky-50 text-sky-600 flex items-center justify-center shrink-0 border border-sky-100 shadow-inner">
                <Eye className="w-6 h-6" />
              </div>
              <div className="text-center sm:text-left">
                <h3 className="font-bold text-slate-950 text-lg mb-2">{about.visionTitle}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{about.visionText}</p>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="bg-slate-50/70 rounded-3xl p-8 sm:p-10 border border-slate-200 max-w-3xl mx-auto shadow-xs">
            <h3 className="text-xl font-bold text-slate-950 text-center mb-1 flex items-center justify-center gap-2">
              {about.highlightsHeading}
            </h3>
            <div className="w-12 h-0.5 bg-blue-600 rounded-full mx-auto mb-8" />
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {about.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-3.5 text-slate-700 text-sm font-medium hover:text-blue-600 transition-colors"
                >
                  <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>
    </div>
  );
};

export default About;
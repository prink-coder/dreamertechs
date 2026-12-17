import React from 'react';
import PageHeader from '../components/PageHeader';
import { Award, Lightbulb, Headphones, BadgeDollarSign } from 'lucide-react';
import { DEFAULT_SITE_CONTENT } from '../data/siteContent';

const WhyChooseUs = ({ setActivePage, siteContent }) => {
  const data = siteContent?.whyChooseUs || DEFAULT_SITE_CONTENT.whyChooseUs;
  const icons = [Award, Lightbulb, Headphones, BadgeDollarSign];

  return (
    <div>
      <PageHeader
        title={data.title}
        subtitle={data.subtitle}
        breadcrumb="Why Choose Us"
        onHomeClick={() => setActivePage('home')}
      />

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="bg-linear-to-br from-sky-100 to-blue-50 rounded-3xl p-10 border border-blue-100 text-center">
            <div className="w-20 h-20 mx-auto rounded-2xl bg-blue-600 text-white font-extrabold text-3xl flex items-center justify-center mb-6 shadow-lg">
              {data.badgeStat}
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">{data.badgeHeading}</h3>
            <p className="text-slate-600 text-sm max-w-md mx-auto">{data.badgeText}</p>
          </div>

          <div className="space-y-5">
            {data.reasons.map((item, idx) => {
              const Icon = icons[idx % icons.length];
              return (
                <div
                  key={idx}
                  className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base mb-1">{item.title}</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhyChooseUs;

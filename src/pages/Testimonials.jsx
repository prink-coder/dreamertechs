import React from 'react';
import PageHeader from '../components/PageHeader';
import { DEFAULT_SITE_CONTENT } from '../data/siteContent';

const Testimonials = ({ setActivePage, siteContent }) => {
  const data = siteContent?.testimonials || DEFAULT_SITE_CONTENT.testimonials;

  return (
    <div>
      <PageHeader
        title={data.title}
        subtitle={data.subtitle}
        breadcrumb="Testimonials"
        onHomeClick={() => setActivePage('home')}
      />

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.items.map((rev, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-linear-to-br from-blue-600 to-sky-400 text-white font-bold text-xl flex items-center justify-center shadow">
                {(rev.name || 'C')[0]}
              </div>
              <h3 className="font-bold text-slate-900 text-lg">{rev.name}</h3>
              <p className="text-xs font-medium text-blue-600 mb-4">{rev.role}</p>
              <p className="text-sm text-slate-600 italic leading-relaxed mb-5">"{rev.quote}"</p>
              <div className="text-amber-400 text-base">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
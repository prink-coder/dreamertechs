import React from 'react';
import PageHeader from '../components/PageHeader';
import { Database, Phone, MapPin, Calculator, Layers, ShieldCheck } from 'lucide-react';
import { DEFAULT_SITE_CONTENT } from '../data/siteContent';

const Products = ({ setActivePage, siteContent }) => {
  const productsData = siteContent?.products || DEFAULT_SITE_CONTENT.products;
  const icons = [Database, Phone, MapPin, Calculator, Layers, ShieldCheck];
  const accents = [
    'bg-blue-50 text-blue-600',
    'bg-sky-50 text-sky-600',
    'bg-indigo-50 text-indigo-600',
    'bg-emerald-50 text-emerald-600',
    'bg-amber-50 text-amber-600',
    'bg-purple-50 text-purple-600',
  ];

  return (
    <div>
      <PageHeader
        title={productsData.title}
        subtitle={productsData.subtitle}
        breadcrumb="Products"
        onHomeClick={() => setActivePage('home')}
      />

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {productsData.items.map((prod, idx) => {
            const Icon = icons[idx % icons.length];
            const accent = accents[idx % accents.length];
            return (
              <div
                key={idx}
                className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className={`w-12 h-12 rounded-xl ${accent} flex items-center justify-center shrink-0`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-slate-900 text-lg">{prod.name}</h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">{prod.desc}</p>
                </div>

                <button
                  onClick={() => setActivePage('contact')}
                  className="text-sm font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
                >
                  Learn More &rarr;
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Products;
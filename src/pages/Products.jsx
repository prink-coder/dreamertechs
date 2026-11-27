import React from 'react';
import PageHeader from '../components/PageHeader';
import { Database, Phone, MapPin, Calculator, Layers, ShieldCheck } from 'lucide-react';

const Products = ({ setActivePage }) => {
  const products = [
    {
      icon: Database,
      name: 'DreamCRM',
      desc: 'All-in-one customer relationship platform to track leads, deals, and support tickets.',
      accent: 'bg-blue-50 text-blue-600',
    },
    {
      icon: Phone,
      name: 'DreamPBX',
      desc: 'Cloud-ready IP telephony suite with IVR, call recording, and live agent monitoring.',
      accent: 'bg-sky-50 text-sky-600',
    },
    {
      icon: MapPin,
      name: 'DreamFieldTech',
      desc: 'Real-time field force tracking, attendance, and on-site service management app.',
      accent: 'bg-indigo-50 text-indigo-600',
    },
    {
      icon: Calculator,
      name: 'Tally on Cloud',
      desc: 'Access your Tally accounting data securely anywhere with automated daily backups.',
      accent: 'bg-emerald-50 text-emerald-600',
    },
    {
      icon: Layers,
      name: 'SugarCRM',
      desc: 'Enterprise-grade CRM customization, module development, and third-party integration.',
      accent: 'bg-amber-50 text-amber-600',
    },
    {
      icon: ShieldCheck,
      name: 'SuiteCRM',
      desc: 'Open-source CRM deployment, performance tuning, and custom workflow automation.',
      accent: 'bg-purple-50 text-purple-600',
    },
  ];

  return (
    <div>
      <PageHeader
        title="Our Products"
        subtitle="Powerful Products for Business Growth"
        breadcrumb="Products"
        onHomeClick={() => setActivePage('home')}
      />

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((prod) => {
            const Icon = prod.icon;
            return (
              <div
                key={prod.name}
                className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3.5 mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl ${prod.accent} flex items-center justify-center shrink-0`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-slate-900 text-lg">
                      {prod.name}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {prod.desc}
                  </p>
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
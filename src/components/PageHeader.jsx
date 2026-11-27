import React from 'react';

const PageHeader = ({ title, subtitle, breadcrumb, onHomeClick, rightVisual }) => {
  return (
    <section className="bg-linear-to-r from-sky-50 via-blue-50/70 to-indigo-50/60 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-2">
            {title}
          </h1>
          <p className="text-slate-600 text-base sm:text-lg mb-4">{subtitle}</p>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <button
              onClick={onHomeClick}
              className="hover:text-blue-600 transition-colors"
            >
              Home
            </button>
            <span>&rsaquo;</span>
            <span className="text-blue-600 font-medium">{breadcrumb}</span>
          </div>
        </div>
        {rightVisual && <div className="w-full md:w-auto">{rightVisual}</div>}
      </div>
    </section>
  );
};

export default PageHeader;
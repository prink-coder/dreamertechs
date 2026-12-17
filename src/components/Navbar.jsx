import React, { useState } from 'react';
import { Menu, X, Settings } from 'lucide-react';

const Navbar = ({ activePage, setActivePage, siteContent }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const brand = siteContent?.brand || {
    shortName: 'Dreamer',
    subName: 'Technologies',
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About' },
    { id: 'why-us', label: 'Why Us' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNav = (id) => {
    setActivePage(id);
    setMobileOpen(false);
  };

  return (
    <header
      className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200"
      style={{
        backgroundColor: siteContent?.theme?.navbar || '#FFFFFF',
        color: siteContent?.theme?.navbarText || '#0F172A',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <button
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 text-left shrink-0"
        >
          <div className="navbar-logo w-10 h-10 rounded-lg flex items-center justify-center text-white font-extrabold text-xl shadow-sm">
            {(brand.shortName || 'D')[0]}
          </div>
          <div className="leading-tight">
            <span className="block font-bold text-slate-800 text-lg tracking-tight">
              {brand.shortName}
            </span>
            <span className="block text-xs font-medium text-slate-500 -mt-1">
              {brand.subName}
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-5">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`navbar-link text-sm font-medium transition-colors ${activePage === item.id ? 'navbar-link-active font-semibold' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* CTA + Admin Buttons */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <button
            onClick={() => handleNav('admin')}
            className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-full border transition-all ${
              activePage === 'admin'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
            }`}
          >
            <Settings className="w-3.5 h-3.5" />
            <span>Admin</span>
          </button>

          <button
            onClick={() => handleNav('contact')}
            className="navbar-cta text-sm font-medium px-5 py-2.5 rounded-full shadow-sm transition-all hover:brightness-95"
          >
            Get a Quote &rarr;
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-5 space-y-1.5">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`navbar-link block w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${activePage === item.id ? 'navbar-link-active bg-blue-50 font-semibold' : 'hover:bg-slate-50'}`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => handleNav('admin')}
            className={`flex items-center gap-2 w-full text-left px-3 py-2 rounded-lg text-sm font-semibold ${
              activePage === 'admin'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-800'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Admin Panel</span>
          </button>
        </div>
      )}
    </header>
  );
};

export default Navbar;
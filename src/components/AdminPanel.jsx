import React, { useState } from 'react';
import {
  Save,
  Upload,
  RotateCcw,
  GitBranch,
  CheckCircle2,
  AlertCircle,
  Plus,
  Trash2,
  Lock,
} from 'lucide-react';
import { commitContentToGitHub, uploadImageToGitHub } from '../utils/githubSync';

const TOKEN_STORAGE_KEY = 'dreamertechs_gh_token';
const BRANCH_STORAGE_KEY = 'dreamertechs_gh_branch';
const ADMIN_PASSCODE = 'dreamer2026'; // Change this to your client's password
const UNLOCK_KEY = 'dreamertechs_admin_unlocked';

const TABS = [
  { id: 'theme', label: 'Theme Colors' },
  { id: 'brand', label: 'Brand & Contact' },
  { id: 'home', label: 'Home' },
  { id: 'products', label: 'Products' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'whyChooseUs', label: 'Why Us' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact Page' },
];

const AdminPanel = ({ content, onSaveContent, onResetContent, onBackToSite }) => {
  const [draft, setDraft] = useState(() => JSON.parse(JSON.stringify(content || {})));
  const [activeTab, setActiveTab] = useState('brand');
  const [ghToken, setGhToken] = useState(() => localStorage.getItem(TOKEN_STORAGE_KEY) || '');
  const [branch, setBranch] = useState(() => localStorage.getItem(BRANCH_STORAGE_KEY) || 'main');
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState(null);

  // 1. Password state
  const [unlocked, setUnlocked] = useState(
    () => sessionStorage.getItem(UNLOCK_KEY) === 'true'
  );
  const [passInput, setPassInput] = useState('');
  const [passError, setPassError] = useState('');

  // 2. Password unlock handler
  const handleUnlock = (e) => {
    e.preventDefault();
    if (passInput === ADMIN_PASSCODE) {
      sessionStorage.setItem(UNLOCK_KEY, 'true');
      setUnlocked(true);
      setPassError('');
    } else {
      setPassError('Incorrect password. Please try again.');
    }
  };

  // 3. Show password screen before rendering the editor
  if (!unlocked) {
    return (
      <section className="py-20 bg-slate-50 min-h-[70vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-5">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6" />
          </div>
          <div className="text-center">
            <h1 className="text-xl font-bold text-slate-900">Admin Access</h1>
            <p className="text-sm text-slate-600 mt-1">
              Enter the admin password to edit website content.
            </p>
          </div>

          {passError && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium text-center">
              {passError}
            </div>
          )}

          <form onSubmit={handleUnlock} className="space-y-4">
            <input
              type="password"
              required
              value={passInput}
              onChange={(e) => setPassInput(e.target.value)}
              placeholder="Enter admin password"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-500"
            />
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={onBackToSite}
                className="w-1/2 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="w-1/2 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold"
              >
                Unlock
              </button>
            </div>
          </form>
        </div>
      </section>
    );
  }

  // Keep your existing updateField, handleImageUpload, handleSave, and main return(...) below here!

  const updateField = (section, key, value) => {
    setDraft((prev) => ({
      ...prev,
      [section]: {
        ...(prev[section] || {}),
        [key]: value,
      },
    }));
  };

  const DEFAULT_THEME = {
    primary: '#2563EB',
    secondary: '#0F172A',
    accent: '#06B6D4',
    background: '#FFFFFF',
    surface: '#F8FAFC',
    heading: '#0F172A',
    text: '#475569',
    navbar: '#FFFFFF',
    navbarText: '#0F172A',
    footer: '#F8FAFC',
    footerText: '#475569',
  };

  const updateTheme = (key, value) => {
    setDraft((prev) => ({
      ...prev,
      theme: {
        ...DEFAULT_THEME,
        ...(prev.theme || {}),
        [key]: value,
      },
    }));
  };

  const resetTheme = () => {
    setDraft((prev) => ({
      ...prev,
      theme: { ...DEFAULT_THEME },
    }));
  };

  const updateArrayItem = (section, arrayKey, index, field, value) => {
    setDraft((prev) => {
      const list = [...(prev[section]?.[arrayKey] || [])];
      list[index] = typeof list[index] === 'string' ? value : { ...list[index], [field]: value };
      return {
        ...prev,
        [section]: {
          ...prev[section],
          [arrayKey]: list,
        },
      };
    });
  };

  const addArrayItem = (section, arrayKey, newItem) => {
    setDraft((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [arrayKey]: [...(prev[section]?.[arrayKey] || []), newItem],
      },
    }));
  };

  const removeArrayItem = (section, arrayKey, index) => {
    setDraft((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [arrayKey]: (prev[section]?.[arrayKey] || []).filter((_, i) => i !== index),
      },
    }));
  };

  const handleImageUpload = async (file, onSuccessUrl) => {
    if (!file) return;
    setStatus(null);

    if (ghToken.trim()) {
      try {
        setSaving(true);
        const uploadedPath = await uploadImageToGitHub(file, ghToken.trim(), branch.trim() || 'main');
        onSuccessUrl(uploadedPath);
        setStatus({
          type: 'success',
          message: `Uploaded ${file.name} to GitHub (${uploadedPath}). Click "Save & Commit to GitHub" below to publish.`,
        });
      } catch (err) {
        setStatus({ type: 'error', message: err.message });
      } finally {
        setSaving(false);
      }
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      onSuccessUrl(String(reader.result || ''));
      setStatus({
        type: 'success',
        message: 'Image updated in preview. Click "Save Locally" or add a GitHub token to commit to your repo.',
      });
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async (syncGitHub) => {
    setStatus(null);
    onSaveContent(draft);

    if (!syncGitHub) {
      setStatus({ type: 'success', message: 'All changes saved locally in browser!' });
      return;
    }

    if (!ghToken.trim()) {
      setStatus({
        type: 'error',
        message: 'Saved locally, but enter your GitHub Personal Access Token first to commit to GitHub.',
      });
      return;
    }

    try {
      setSaving(true);
      localStorage.setItem(TOKEN_STORAGE_KEY, ghToken.trim());
      localStorage.setItem(BRANCH_STORAGE_KEY, branch.trim() || 'main');
      await commitContentToGitHub(draft, ghToken.trim(), branch.trim() || 'main');
      setStatus({
        type: 'success',
        message: 'All website edits committed to GitHub (prink-coder/dreamertechs)!',
      });
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    } finally {
      setSaving(false);
    }
  };

  const inputCls =
    'w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-500';
  const labelCls = 'block text-xs font-semibold text-slate-700 mb-1';

  return (
    <section className="py-10 bg-slate-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Full Website Content Editor</h1>
            <p className="text-sm text-slate-600">
              Select any page tab below to edit headings, paragraphs, cards, and images.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={onBackToSite}
              className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              View Live Site
            </button>
            <button
              type="button"
              onClick={() => {
                onResetContent();
                setStatus({ type: 'success', message: 'Reset all pages to default content.' });
              }}
              className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              Reset Default
            </button>
          </div>
        </div>

        {/* Status Banner */}
        {status && (
          <div
            className={`p-4 rounded-xl border text-sm font-medium flex items-center gap-2.5 ${
              status.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-rose-50 border-rose-200 text-rose-800'
            }`}
          >
            {status.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{status.message}</span>
          </div>
        )}

        {/* GitHub Sync Box */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="md:col-span-3">
              <label className={labelCls}>
                GitHub Personal Access Token (optional — required only for pushing to GitHub)
              </label>
              <input
                type="password"
                value={ghToken}
                onChange={(e) => setGhToken(e.target.value)}
                placeholder="github_pat_..."
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Branch</label>
              <input
                type="text"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                placeholder="main"
                className={inputCls}
              />
            </div>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="flex flex-wrap gap-2 bg-white p-3 rounded-2xl border border-slate-200 shadow-sm">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* THEME COLORS TAB */}
        {activeTab === 'theme' && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Website Theme Colors</h2>
              <p className="text-sm text-slate-500 mt-1">
                Choose any colour. Save your changes to apply them throughout the website.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { key: 'primary', label: 'Primary colour', hint: 'Main buttons and links' },
                { key: 'secondary', label: 'Secondary colour', hint: 'Dark accents and emphasis' },
                { key: 'accent', label: 'Accent colour', hint: 'Gradients and highlights' },
                { key: 'background', label: 'Page background', hint: 'Main website background' },
                { key: 'surface', label: 'Section / card background', hint: 'Cards and light sections' },
                { key: 'heading', label: 'Heading colour', hint: 'Main headings' },
                { key: 'text', label: 'Paragraph colour', hint: 'Body text and descriptions' },
                { key: 'navbar', label: 'Navbar background', hint: 'Top navigation background' },
                { key: 'navbarText', label: 'Navbar text', hint: 'Navigation and logo text' },
                { key: 'footer', label: 'Footer background', hint: 'Footer background' },
                { key: 'footerText', label: 'Footer text', hint: 'Footer headings and links' },
              ].map((item) => {
                const value = draft.theme?.[item.key] || DEFAULT_THEME[item.key];
                return (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-4 p-4 rounded-xl border border-slate-200"
                  >
                    <div className="min-w-0">
                      <label htmlFor={`theme-${item.key}`} className="block text-sm font-semibold text-slate-800">
                        {item.label}
                      </label>
                      <p className="text-xs text-slate-500 mt-1">{item.hint}</p>
                      <span className="text-xs font-mono text-slate-400">{value.toUpperCase()}</span>
                    </div>
                    <input
                      id={`theme-${item.key}`}
                      type="color"
                      value={value}
                      onChange={(e) => updateTheme(item.key, e.target.value)}
                      aria-label={item.label}
                      className="w-12 h-11 shrink-0 cursor-pointer rounded-lg border border-slate-200 bg-white p-1"
                    />
                  </div>
                );
              })}
            </div>

            <div
              className="rounded-2xl border border-slate-200 p-5 space-y-3"
              style={{
                backgroundColor: draft.theme?.background || DEFAULT_THEME.background,
                color: draft.theme?.text || DEFAULT_THEME.text,
              }}
            >
              <p className="text-xs font-semibold uppercase tracking-wider opacity-70">Colour preview</p>
              <h3
                className="text-2xl font-bold"
                style={{ color: draft.theme?.heading || DEFAULT_THEME.heading }}
              >
                Smart Technology. Business Growth.
              </h3>
              <p className="text-sm">
                This preview shows how your selected heading, text and button colours work together.
              </p>
              <div className="flex flex-wrap gap-2">
                <span
                  className="inline-flex rounded-full px-4 py-2 text-sm font-semibold text-white"
                  style={{ backgroundColor: draft.theme?.primary || DEFAULT_THEME.primary }}
                >
                  Primary Button
                </span>
                <span
                  className="inline-flex rounded-full px-4 py-2 text-sm font-semibold text-white"
                  style={{ backgroundColor: draft.theme?.secondary || DEFAULT_THEME.secondary }}
                >
                  Secondary Button
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={resetTheme}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Reset Theme Colours
              </button>
              <p className="self-center text-xs text-slate-500">
                Use “Save Locally” or “Save & Commit to GitHub” below to apply the theme.
              </p>
            </div>
          </div>
        )}

        {/* TAB 1: BRAND & CONTACT */}
        {activeTab === 'brand' && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-slate-900">Brand, Header & Footer Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={labelCls}>Company First Name</label>
                <input
                  type="text"
                  value={draft.brand?.shortName || ''}
                  onChange={(e) => updateField('brand', 'shortName', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Company Second Name</label>
                <input
                  type="text"
                  value={draft.brand?.subName || ''}
                  onChange={(e) => updateField('brand', 'subName', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Top CTA Button Text</label>
                <input
                  type="text"
                  value={draft.brand?.ctaNavText || ''}
                  onChange={(e) => updateField('brand', 'ctaNavText', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Phone Number</label>
                <input
                  type="text"
                  value={draft.brand?.phone || ''}
                  onChange={(e) => updateField('brand', 'phone', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Email Address</label>
                <input
                  type="email"
                  value={draft.brand?.email || ''}
                  onChange={(e) => updateField('brand', 'email', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Office Address</label>
                <input
                  type="text"
                  value={draft.brand?.address || ''}
                  onChange={(e) => updateField('brand', 'address', e.target.value)}
                  className={inputCls}
                />
              </div>
            </div>
            <div>
              <label className={labelCls}>Footer About Description</label>
              <textarea
                rows="2"
                value={draft.brand?.footerDescription || ''}
                onChange={(e) => updateField('brand', 'footerDescription', e.target.value)}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Footer Bottom Tagline</label>
              <input
                type="text"
                value={draft.brand?.tagline || ''}
                onChange={(e) => updateField('brand', 'tagline', e.target.value)}
                className={inputCls}
              />
            </div>
          </div>
        )}

        {/* TAB 2: HOME */}
        {activeTab === 'home' && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-lg font-bold text-slate-900">Home Page Content</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Top Badge</label>
                <input
                  type="text"
                  value={draft.home?.badge || ''}
                  onChange={(e) => updateField('home', 'badge', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Dashboard Mockup Header</label>
                <input
                  type="text"
                  value={draft.home?.dashboardLabel || ''}
                  onChange={(e) => updateField('home', 'dashboardLabel', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Hero Line 1</label>
                <input
                  type="text"
                  value={draft.home?.heroTitleLine1 || ''}
                  onChange={(e) => updateField('home', 'heroTitleLine1', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Hero Line 2</label>
                <input
                  type="text"
                  value={draft.home?.heroTitleLine2 || ''}
                  onChange={(e) => updateField('home', 'heroTitleLine2', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Hero Highlighted Word</label>
                <input
                  type="text"
                  value={draft.home?.heroTitleHighlight || ''}
                  onChange={(e) => updateField('home', 'heroTitleHighlight', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className={labelCls}>Primary Button</label>
                  <input
                    type="text"
                    value={draft.home?.primaryCta || ''}
                    onChange={(e) => updateField('home', 'primaryCta', e.target.value)}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Secondary Button</label>
                  <input
                    type="text"
                    value={draft.home?.secondaryCta || ''}
                    onChange={(e) => updateField('home', 'secondaryCta', e.target.value)}
                    className={inputCls}
                  />
                </div>
              </div>
            </div>

            <div>
              <label className={labelCls}>Hero Subtitle</label>
              <textarea
                rows="2"
                value={draft.home?.heroSubtitle || ''}
                onChange={(e) => updateField('home', 'heroSubtitle', e.target.value)}
                className={inputCls}
              />
            </div>

            {/* Dashboard KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[1, 2, 3].map((n) => (
                <div key={n} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <input
                    type="text"
                    value={draft.home?.[`kpi${n}Label`] || ''}
                    onChange={(e) => updateField('home', `kpi${n}Label`, e.target.value)}
                    className={inputCls}
                    placeholder={`KPI ${n} Label`}
                  />
                  <input
                    type="text"
                    value={draft.home?.[`kpi${n}Value`] || ''}
                    onChange={(e) => updateField('home', `kpi${n}Value`, e.target.value)}
                    className={inputCls}
                    placeholder={`KPI ${n} Value`}
                  />
                </div>
              ))}
            </div>

            {/* Stats */}
            <div>
              <label className={labelCls}>Company Stats</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {(draft.home?.stats || []).map((st, idx) => (
                  <div key={idx} className="p-3 rounded-xl border border-slate-200 space-y-2">
                    <input
                      type="text"
                      value={st.value}
                      onChange={(e) => updateArrayItem('home', 'stats', idx, 'value', e.target.value)}
                      className={inputCls}
                    />
                    <input
                      type="text"
                      value={st.label}
                      onChange={(e) => updateArrayItem('home', 'stats', idx, 'label', e.target.value)}
                      className={inputCls}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={labelCls}>Bottom Banner Heading</label>
                <input
                  type="text"
                  value={draft.home?.ctaTitle || ''}
                  onChange={(e) => updateField('home', 'ctaTitle', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Bottom Banner Subtitle</label>
                <input
                  type="text"
                  value={draft.home?.ctaSubtitle || ''}
                  onChange={(e) => updateField('home', 'ctaSubtitle', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Bottom Banner Button</label>
                <input
                  type="text"
                  value={draft.home?.ctaButton || ''}
                  onChange={(e) => updateField('home', 'ctaButton', e.target.value)}
                  className={inputCls}
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: PRODUCTS */}
        {activeTab === 'products' && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Products Page</h2>
              <button
                type="button"
                onClick={() =>
                  addArrayItem('products', 'items', {
                    name: 'New Product',
                    desc: 'Describe your new product here.',
                  })
                }
                className="px-3.5 py-2 rounded-xl bg-blue-50 text-blue-600 text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-blue-100"
              >
                <Plus className="w-4 h-4" />
                Add Product
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Page Title</label>
                <input
                  type="text"
                  value={draft.products?.title || ''}
                  onChange={(e) => updateField('products', 'title', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Page Subtitle</label>
                <input
                  type="text"
                  value={draft.products?.subtitle || ''}
                  onChange={(e) => updateField('products', 'subtitle', e.target.value)}
                  className={inputCls}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(draft.products?.items || []).map((prod, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-slate-200 space-y-2 relative">
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                   value={prod.name}
                      onChange={(e) => updateArrayItem('products', 'items', idx, 'name', e.target.value)}
                      className={inputCls}
                    />
                    <button
                      type="button"
                      onClick={() => removeArrayItem('products', 'items', idx)}
                      className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg"
                      title="Delete Product"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <textarea
                    rows="2"
                    value={prod.desc}
                    onChange={(e) => updateArrayItem('products', 'items', idx, 'desc', e.target.value)}
                    className={inputCls}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: SERVICES */}
        {activeTab === 'services' && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Services Page</h2>
              <button
                type="button"
                onClick={() =>
                  addArrayItem('services', 'items', {
                    title: 'New Service',
                    desc: 'Describe your service here.',
                  })
                }
                className="px-3.5 py-2 rounded-xl bg-blue-50 text-blue-600 text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-blue-100"
              >
                <Plus className="w-4 h-4" />
                Add Service
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={labelCls}>Page Title</label>
                <input
                  type="text"
                  value={draft.services?.title || ''}
                  onChange={(e) => updateField('services', 'title', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Page Subtitle</label>
                <input
                  type="text"
                  value={draft.services?.subtitle || ''}
                  onChange={(e) => updateField('services', 'subtitle', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Section Heading</label>
                <input
                  type="text"
                  value={draft.services?.sectionHeading || ''}
                  onChange={(e) => updateField('services', 'sectionHeading', e.target.value)}
                  className={inputCls}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
              <img
                src={draft.services?.headerImage}
                alt="Services Banner"
                className="w-32 h-20 object-cover rounded-lg border border-slate-200"
              />
              <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-xs font-semibold text-slate-700 cursor-pointer">
                <Upload className="w-4 h-4" />
                <span>Replace Services Header Image</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    handleImageUpload(e.target.files?.[0], (url) =>
                      updateField('services', 'headerImage', url)
                    )
                  }
                />
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(draft.services?.items || []).map((srv, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={srv.title}
                      onChange={(e) => updateArrayItem('services', 'items', idx, 'title', e.target.value)}
                      className={inputCls}
                    />
                    <button
                      type="button"
                      onClick={() => removeArrayItem('services', 'items', idx)}
                      className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg"
                      title="Delete Service"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <textarea
                    rows="2"
                    value={srv.desc}
                    onChange={(e) => updateArrayItem('services', 'items', idx, 'desc', e.target.value)}
                    className={inputCls}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: ABOUT */}
        {activeTab === 'about' && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
            <h2 className="text-lg font-bold text-slate-900">About Us Page</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={labelCls}>Page Title</label>
                <input
                  type="text"
                  value={draft.about?.title || ''}
                  onChange={(e) => updateField('about', 'title', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Page Subtitle</label>
                <input
                  type="text"
                  value={draft.about?.subtitle || ''}
                  onChange={(e) => updateField('about', 'subtitle', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Section Heading</label>
                <input
                  type="text"
                  value={draft.about?.whoWeAreHeading || ''}
                  onChange={(e) => updateField('about', 'whoWeAreHeading', e.target.value)}
                  className={inputCls}
                />
              </div>
            </div>

            <div>
              <label className={labelCls}>Paragraph 1</label>
              <textarea
                rows="3"
                value={draft.about?.whoWeAreP1 || ''}
                onChange={(e) => updateField('about', 'whoWeAreP1', e.target.value)}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Paragraph 2</label>
              <textarea
                rows="3"
                value={draft.about?.whoWeAreP2 || ''}
                onChange={(e) => updateField('about', 'whoWeAreP2', e.target.value)}
                className={inputCls}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <label className={labelCls}>Header Building Image</label>
                <img
                  src={draft.about?.bannerImage}
                  alt="About Banner"
                  className="w-full h-32 object-cover rounded-lg border border-slate-200"
                />
                <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Replace Building Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleImageUpload(e.target.files?.[0], (url) =>
                        updateField('about', 'bannerImage', url)
                      )
                    }
                  />
                </label>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <label className={labelCls}>Team Collaboration Photo</label>
                <img
                  src={draft.about?.teamImage}
                  alt="About Team"
                  className="w-full h-32 object-cover rounded-lg border border-slate-200"
                />
                <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Replace Team Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleImageUpload(e.target.files?.[0], (url) =>
                        updateField('about', 'teamImage', url)
                      )
                    }
                  />
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className={labelCls}>Mission Title & Text</label>
                <input
                  type="text"
                  value={draft.about?.missionTitle || ''}
                  onChange={(e) => updateField('about', 'missionTitle', e.target.value)}
                  className={inputCls}
                />
                <textarea
                  rows="2"
                  value={draft.about?.missionText || ''}
                  onChange={(e) => updateField('about', 'missionText', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div className="space-y-2">
                <label className={labelCls}>Vision Title & Text</label>
                <input
                  type="text"
                  value={draft.about?.visionTitle || ''}
                  onChange={(e) => updateField('about', 'visionTitle', e.target.value)}
                  className={inputCls}
                />
                <textarea
                  rows="2"
                  value={draft.about?.visionText || ''}
                  onChange={(e) => updateField('about', 'visionText', e.target.value)}
                  className={inputCls}
                />
              </div>
            </div>
          </div>
        )}
       	{/* TAB 6: WHY CHOOSE US */}
        {activeTab === 'whyChooseUs' && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
            <h2 className="text-lg font-bold text-slate-900">Why Choose Us Page</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Page Title</label>
                <input
                  type="text"
                  value={draft.whyChooseUs?.title || ''}
                  onChange={(e) => updateField('whyChooseUs', 'title', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Page Subtitle</label>
                <input
                  type="text"
                  value={draft.whyChooseUs?.subtitle || ''}
                  onChange={(e) => updateField('whyChooseUs', 'subtitle', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Highlight Stat (e.g. 99%)</label>
                <input
                  type="text"
                  value={draft.whyChooseUs?.badgeStat || ''}
                  onChange={(e) => updateField('whyChooseUs', 'badgeStat', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Highlight Card Heading</label>
                <input
                  type="text"
                  value={draft.whyChooseUs?.badgeHeading || ''}
                  onChange={(e) => updateField('whyChooseUs', 'badgeHeading', e.target.value)}
                  className={inputCls}
                />
              </div>
            </div>
            <div>
              <label className={labelCls}>Highlight Card Description</label>
              <textarea
                rows="2"
                value={draft.whyChooseUs?.badgeText || ''}
                onChange={(e) => updateField('whyChooseUs', 'badgeText', e.target.value)}
                className={inputCls}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(draft.whyChooseUs?.reasons || []).map((r, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-slate-200 space-y-2">
                  <input
                    type="text"
                    value={r.title}
                    onChange={(e) => updateArrayItem('whyChooseUs', 'reasons', idx, 'title', e.target.value)}
                    className={inputCls}
                  />
                  <textarea
                    rows="2"
                    value={r.desc}
                    onChange={(e) => updateArrayItem('whyChooseUs', 'reasons', idx, 'desc', e.target.value)}
                    className={inputCls}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: TESTIMONIALS */}
        {activeTab === 'testimonials' && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Testimonials Page</h2>
              <button
                type="button"
                onClick={() =>
                  addArrayItem('testimonials', 'items', {
                    name: 'Client Name',
                    role: 'Position, Company',
                    quote: 'Write client feedback here.',
                  })
                }
                className="px-3.5 py-2 rounded-xl bg-blue-50 text-blue-600 text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-blue-100"
              >
                <Plus className="w-4 h-4" />
                Add Testimonial
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Page Title</label>
                <input
                  type="text"
                  value={draft.testimonials?.title || ''}
                  onChange={(e) => updateField('testimonials', 'title', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Page Subtitle</label>
                <input
                  type="text"
                  value={draft.testimonials?.subtitle || ''}
                  onChange={(e) => updateField('testimonials', 'subtitle', e.target.value)}
                  className={inputCls}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {(draft.testimonials?.items || []).map((rev, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={rev.name}
                      onChange={(e) => updateArrayItem('testimonials', 'items', idx, 'name', e.target.value)}
                      className={inputCls}
                    />
                    <button
                      type="button"
                      onClick={() => removeArrayItem('testimonials', 'items', idx)}
                      className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={rev.role}
                    onChange={(e) => updateArrayItem('testimonials', 'items', idx, 'role', e.target.value)}
                    className={inputCls}
                  />
                  <textarea
                    rows="3"
                    value={rev.quote}
                    onChange={(e) => updateArrayItem('testimonials', 'items', idx, 'quote', e.target.value)}
                    className={inputCls}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 8: BLOG */}
        {activeTab === 'blog' && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Blog Page</h2>
              <button
                type="button"
                onClick={() =>
                  addArrayItem('blog', 'posts', {
                    title: 'New Blog Post',
                    date: 'December 05, 2026',
                    excerpt: 'Write a short summary for this article.',
                    image: draft.blog?.posts?.[0]?.image || '',
                    alt: 'Blog thumbnail',
                  })
                }
                className="px-3.5 py-2 rounded-xl bg-blue-50 text-blue-600 text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-blue-100"
              >
                <Plus className="w-4 h-4" />
                Add Blog Post
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Page Title</label>
                <input
                  type="text"
                  value={draft.blog?.title || ''}
                  onChange={(e) => updateField('blog', 'title', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Page Subtitle</label>
                <input
                  type="text"
                  value={draft.blog?.subtitle || ''}
                  onChange={(e) => updateField('blog', 'subtitle', e.target.value)}
                  className={inputCls}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {(draft.blog?.posts || []).map((post, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-slate-200 space-y-2.5">
                  {post.image && (
                    <img
                      src={post.image}
                      alt={post.alt || post.title}
                      className="w-full h-28 object-cover rounded-lg border border-slate-200"
                    />
                  )}
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Change Post Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleImageUpload(e.target.files?.[0], (url) =>
                          updateArrayItem('blog', 'posts', idx, 'image', url)
                        )
                      }
                    />
                  </label>
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={post.title}
                      onChange={(e) => updateArrayItem('blog', 'posts', idx, 'title', e.target.value)}
                      className={inputCls}
                    />
                    <button
                      type="button"
                      onClick={() => removeArrayItem('blog', 'posts', idx)}
                      className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={post.date}
                    onChange={(e) => updateArrayItem('blog', 'posts', idx, 'date', e.target.value)}
                    className={inputCls}
                  />
                  <textarea
                    rows="3"
                    value={post.excerpt}
                    onChange={(e) => updateArrayItem('blog', 'posts', idx, 'excerpt', e.target.value)}
                    className={inputCls}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 9: CONTACT PAGE */}
        {activeTab === 'contact' && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-slate-900">Contact Page Headings</h2>
            <p className="text-xs text-slate-500">
              Note: Phone, Email, and Address on the Contact page automatically sync from the &ldquo;Brand &amp; Contact&rdquo; tab.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={labelCls}>Page Title</label>
                <input
                  type="text"
                  value={draft.contact?.title || ''}
                  onChange={(e) => updateField('contact', 'title', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Page Subtitle</label>
                <input
                  type="text"
                  value={draft.contact?.subtitle || ''}
                  onChange={(e) => updateField('contact', 'subtitle', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Form Heading</label>
                <input
                  type="text"
                  value={draft.contact?.formHeading || ''}
                  onChange={(e) => updateField('contact', 'formHeading', e.target.value)}
                  className={inputCls}
                />
              </div>
            </div>
          </div>
        )}

        {/* Save Bar */}
        <div className="flex flex-wrap justify-end gap-3 pt-2">
          <button
            type="button"
            disabled={saving}
            onClick={() => handleSave(false)}
            className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-sm font-semibold inline-flex items-center gap-2 disabled:opacity-60"
          >
            <Save className="w-4 h-4" />
            <span>Save Locally</span>
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => handleSave(true)}
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold inline-flex items-center gap-2 disabled:opacity-60"
          >
            <GitBranch className="w-4 h-4" />
            <span>{saving ? 'Committing to GitHub...' : 'Save & Commit to GitHub'}</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default AdminPanel;
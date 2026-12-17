
import React from 'react';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { Calendar } from 'lucide-react';
import { DEFAULT_SITE_CONTENT } from '../data/siteContent';

const Blog = ({ setActivePage, siteContent }) => {
  const blogData = siteContent?.blog || DEFAULT_SITE_CONTENT.blog;

  return (
    <div>
      <PageHeader
        title={blogData.title}
        subtitle={blogData.subtitle}
        breadcrumb="Blog"
        onHomeClick={() => setActivePage('home')}
      />

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogData.posts.map((post, idx) => (
            <Reveal key={idx} delay={idx * 100}>
              <article className="group h-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-blue-900/5 hover:-translate-y-1.5 hover:border-blue-200 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="relative h-44 overflow-hidden bg-slate-100">
                    <img
                      src={post.image}
                      alt={post.alt || post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute bottom-3 left-4 bg-white/95 text-slate-800 text-xs font-semibold px-3 py-1 rounded-full shadow-xs">
                      Tech Insights
                    </span>
                  </div>
                  <div className="p-6 pb-4">
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-2">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{post.date}</span>
                    </div>
                    <h3 className="font-bold text-slate-900 text-lg mb-2 leading-snug group-hover:text-blue-600 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{post.excerpt}</p>
                    <div className="w-16 h-0.5 bg-blue-600 rounded-full mt-4" />
                  </div>
                </div>

                <div className="px-6 pb-6 pt-1">
                  <button
                    onClick={() => setActivePage('contact')}
                    className="group/btn text-sm font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
                  >
                    <span>Read More</span>
                    <span className="transition-transform duration-300 group-hover/btn:translate-x-1">
                      &rarr;
                    </span>
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Blog;
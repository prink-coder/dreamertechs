import React from 'react';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { Calendar } from 'lucide-react';
import crmTeamImg from '../assets/crmTeamImg.jpeg';
import voipDeskImg from '../assets/voipDeskImg.jpeg';
import cloudTechImg from '../assets/cloudTechImg.jpeg';

const Blog = ({ setActivePage }) => {
  const posts = [
    {
      title: 'Top 10 CRM Features to Boost Your Business',
      date: 'November 12, 2026',
      excerpt:
        'Discover the essential automation, lead scoring, and reporting tools every modern sales team needs.',
      image: crmTeamImg,
      alt: 'CRM team collaborating on software',
    },
    {
      title: 'How IP Telephony Improves Business Systems',
      date: 'November 04, 2026',
      excerpt:
        'Learn how cloud PBX and VoIP reduce telecom costs while improving customer call routing.',
      image: voipDeskImg,
      alt: 'IP telephony communication setup',
    },
    {
      title: 'The Future of Cloud Software in 2026',
      date: 'October 25, 2026',
      excerpt:
        'Why migrating legacy ERP and accounting tools like Tally to the cloud ensures security and agility.',
      image: cloudTechImg,
      alt: 'Cloud computing software architecture',
    },
  ];

  return (
    <div>
      <PageHeader
        title="Our Blog"
        subtitle="Powerful Tips & Latest Updates"
        breadcrumb="Blog"
        onHomeClick={() => setActivePage('home')}
      />

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <Reveal key={post.title} delay={idx * 100}>
              <article className="group h-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-blue-900/5 hover:-translate-y-1.5 hover:border-blue-200 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="relative h-44 overflow-hidden bg-slate-100">
                    <img
                      src={post.image}
                      alt={post.alt}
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
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {post.excerpt}
                    </p>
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
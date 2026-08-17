import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCalendarAlt, FaSearch, FaTimes, FaNewspaper, FaChevronRight } from 'react-icons/fa';
import SEO from '../components/common/SEO';
import Container from '../components/Container';
import adminService from '../services/adminService';

const DEFAULT_FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80';

export const News = () => {
  const [newsList, setNewsList] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedArticle, setSelectedArticle] = useState(null);

  const categories = ['All', 'Achievement', 'Facility', 'Sports', 'Academics', 'Events', 'General'];

  useEffect(() => {
    const loadData = () => {
      const all = adminService.getNews();
      const published = all.filter((item) => !item.status || item.status === 'Published');
      setNewsList(published);
    };

    loadData();

    window.addEventListener('storage', loadData);
    window.addEventListener('ox_news_updated', loadData);
    return () => {
      window.removeEventListener('storage', loadData);
      window.removeEventListener('ox_news_updated', loadData);
    };
  }, []);

  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = DEFAULT_FALLBACK_IMAGE;
  };

  const filteredNews = newsList.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <SEO
        title="Latest News & Highlights | Oxford Institutions, Narasaraopet"
        description="Stay updated with news, student achievements, campus developments, academic events, and Olympiad results at Oxford Narasaraopet."
      />

      <section className="relative py-12 md:py-16 bg-[#0B2545] text-white overflow-hidden border-b border-slate-700">
        <Container className="relative z-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center space-x-2 bg-white/10 border border-white/20 text-emerald-300 px-3 py-1 rounded text-xs font-bold uppercase tracking-wider mb-3">
              <FaNewspaper className="text-xs" />
              <span>Campus News & Events</span>
            </span>
            <h1 className="text-2xl sm:text-4xl font-black font-heading text-white tracking-tight mb-2 leading-tight">
              News & Campus Circulars
            </h1>
            <p className="text-slate-300 font-body text-base md:text-lg leading-relaxed">
              Explore student accomplishments, academic celebrations, IIT/NEET mock results, and key milestones at Oxford Educational Institutions, Narasaraopet.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-16 bg-surface-secondary min-h-[60vh]">
        <Container>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
            <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-extrabold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-primary text-gold shadow-md scale-105'
                      : 'bg-white text-text-secondary hover:text-primary hover:bg-slate-100 border border-slate-200/80'
                  }`}
                >
                  {cat === 'All' ? 'All Stories' : cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72 shrink-0">
              <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs" />
              <input
                type="text"
                placeholder="Search news & headlines..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-accent/50 shadow-xs"
              />
            </div>
          </div>

          {filteredNews.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm max-w-lg mx-auto my-8">
              <div className="w-16 h-16 bg-red-50 text-accent rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                <FaNewspaper />
              </div>
              <h3 className="text-xl font-bold font-heading text-primary mb-2">No News Found</h3>
              <p className="text-text-secondary text-xs font-body mb-6">
                We couldn't find any articles matching your search or category filter.
              </p>
              <button
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                }}
                className="bg-primary text-white font-bold px-5 py-2.5 rounded-xl text-xs hover:bg-primary-dark transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredNews.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  whileHover={{ y: -6 }}
                  onClick={() => setSelectedArticle(item)}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl border border-slate-100/90 flex flex-col group transition-all duration-300 cursor-pointer"
                >
                  <div className="relative h-56 overflow-hidden bg-slate-900">
                    <img
                      src={item.image || DEFAULT_FALLBACK_IMAGE}
                      alt={item.title}
                      loading="lazy"
                      onError={handleImageError}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 bg-primary/95 text-gold px-3 py-1 rounded-full text-xs font-extrabold shadow-md border border-gold/20">
                      {item.category || 'General'}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center space-x-2 text-xs text-text-secondary font-medium mb-3">
                        <FaCalendarAlt className="text-accent text-xs" />
                        <span>{item.date}</span>
                      </div>

                      <h3 className="font-heading font-extrabold text-primary text-lg mb-3 line-clamp-2 group-hover:text-accent transition-colors">
                        {item.title}
                      </h3>

                      <p className="text-text-secondary text-sm font-body leading-relaxed line-clamp-3 mb-4">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs font-bold text-primary group-hover:text-accent transition-colors flex items-center space-x-1">
                        <span>Read Full Story</span>
                      </span>
                      <div className="w-8 h-8 rounded-full bg-slate-100 text-primary flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-colors">
                        <FaChevronRight className="text-xs" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </Container>
      </section>

      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative border border-slate-100 max-h-[90vh] flex flex-col"
            >
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-slate-950/60 text-white hover:bg-slate-950 flex items-center justify-center transition-all cursor-pointer"
              >
                <FaTimes className="text-sm" />
              </button>

              <div className="relative h-64 sm:h-72 shrink-0 bg-slate-950">
                <img
                  src={selectedArticle.image || DEFAULT_FALLBACK_IMAGE}
                  alt={selectedArticle.title}
                  onError={handleImageError}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between">
                  <span className="bg-accent text-white font-black text-xs px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                    {selectedArticle.category || 'General'}
                  </span>
                  <div className="flex items-center space-x-1.5 text-xs text-white/90 font-medium">
                    <FaCalendarAlt className="text-gold" />
                    <span>{selectedArticle.date}</span>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8 overflow-y-auto space-y-4 flex-1">
                <h2 className="text-2xl sm:text-3xl font-black font-heading text-primary leading-tight">
                  {selectedArticle.title}
                </h2>
                <div className="w-12 h-1 bg-accent rounded-full mb-4" />
                <p className="text-slate-700 font-body text-base leading-relaxed whitespace-pre-line">
                  {selectedArticle.description}
                </p>
              </div>

              <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end shrink-0">
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="bg-primary hover:bg-primary-dark text-white font-extrabold text-xs px-6 py-2.5 rounded-xl transition-colors cursor-pointer"
                >
                  Close Story
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default News;

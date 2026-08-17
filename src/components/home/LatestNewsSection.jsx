import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaChevronRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Container from '../Container';
import SectionTitle from '../SectionTitle';
import adminService from '../../services/adminService';
import { ROUTE_PATHS } from '../../routes/routePaths';

export const LatestNewsSection = () => {
  const [news, setNews] = useState([]);

  useEffect(() => {
    const loadNews = () => {
      const all = adminService.getNews();
      setNews(all.filter((n) => !n.status || n.status === 'Published').slice(0, 3));
    };
    loadNews();

    window.addEventListener('ox_news_updated', loadNews);
    return () => window.removeEventListener('ox_news_updated', loadNews);
  }, []);

  if (news.length === 0) return null;

  return (
    <section className="py-16 sm:py-20 bg-surface-secondary">
      <Container>
        <SectionTitle
          badge="Latest Updates"
          title="Campus News & Highlights"
          subtitle="Stay updated with student achievements, workshops, and school events."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {news.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-100 flex flex-col group cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden bg-slate-900">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-4 left-4 bg-primary text-gold px-3 py-1 rounded-full text-xs font-extrabold shadow-md">
                  {item.category || 'General'}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center space-x-2 text-xs text-text-secondary font-medium mb-2">
                    <FaCalendarAlt className="text-accent text-xs" />
                    <span>{item.date}</span>
                  </div>
                  <h3 className="font-heading font-extrabold text-primary text-lg line-clamp-2 group-hover:text-accent transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-text-secondary text-xs font-body leading-relaxed line-clamp-3 mt-2">
                    {item.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <Link to={ROUTE_PATHS.NEWS} className="text-xs font-bold text-primary group-hover:text-accent transition-colors flex items-center space-x-1">
                    <span>Read More</span>
                    <FaChevronRight className="text-[10px]" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default LatestNewsSection;

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaBullhorn, FaCalendarAlt, FaChevronRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Container from '../Container';
import adminService from '../../services/adminService';
import { ROUTE_PATHS } from '../../routes/routePaths';

export const AnnouncementsSection = () => {
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    const loadAnnouncements = () => {
      const all = adminService.getAnnouncements();
      setAnnouncements(all.filter(a => a.status === 'Active'));
    };
    loadAnnouncements();

    window.addEventListener('ox_announcements_updated', loadAnnouncements);
    return () => window.removeEventListener('ox_announcements_updated', loadAnnouncements);
  }, []);

  if (announcements.length === 0) return null;

  return (
    <section className="py-8 bg-surface-secondary border-b border-slate-200/60">
      <Container>
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center space-x-3 text-accent font-bold text-sm shrink-0">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-accent flex items-center justify-center text-lg animate-pulse">
              <FaBullhorn />
            </div>
            <span className="uppercase tracking-wider font-heading">Notice Board</span>
          </div>

          <div className="flex-1 overflow-hidden">
            <div className="space-y-1">
              {announcements.slice(0, 2).map((item) => (
                <div key={item.id} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 text-xs sm:text-sm">
                  <span className="font-bold text-primary truncate">{item.title}</span>
                  <span className="text-text-secondary hidden sm:inline">•</span>
                  <span className="text-text-secondary text-xs truncate">{item.description}</span>
                </div>
              ))}
            </div>
          </div>

          <Link to={ROUTE_PATHS.NEWS} className="shrink-0">
            <button className="text-xs font-bold text-accent hover:text-accent-dark flex items-center space-x-1">
              <span>View All</span>
              <FaChevronRight className="text-[10px]" />
            </button>
          </Link>
        </div>
      </Container>
    </section>
  );
};

export default AnnouncementsSection;

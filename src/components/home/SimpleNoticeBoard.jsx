import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiCalendar, FiBell, FiArrowRight, FiFileText } from 'react-icons/fi';
import Container from '../Container';
import { ROUTE_PATHS } from '../../routes/routePaths';
import { ANNOUNCEMENTS_DATA } from '../../data/homeData';
import adminService from '../../services/adminService';

export const SimpleNoticeBoard = () => {
  const [announcements, setAnnouncements] = useState(ANNOUNCEMENTS_DATA);

  useEffect(() => {
    const list = adminService.getAnnouncements();
    if (list && list.length > 0) {
      setAnnouncements(list.slice(0, 3));
    }
  }, []);

  return (
    <section className="py-12 sm:py-16 bg-[#F8FAFC] border-b border-slate-200 font-body">
      <Container>
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-block px-3 py-1 bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider rounded mb-2">
              Official Updates
            </span>
            <h2 className="text-2xl sm:text-3xl font-black font-heading text-slate-900">
              Notice Board & Announcements
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Stay updated with academic schedules, admissions, and campus circulars.
            </p>
          </div>

          <Link
            to={ROUTE_PATHS.NEWS}
            className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#0F2C59] hover:text-emerald-600 transition-colors whitespace-nowrap"
          >
            <span>View all news & events</span>
            <FiArrowRight />
          </Link>
        </div>

        {/* 3 Notice Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {announcements.map((item) => (
            <div
              key={item.id}
              className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-4 hover:border-slate-300 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 uppercase">
                    {item.category || 'Circular'}
                  </span>
                  <span className="text-[11px] text-slate-500 flex items-center space-x-1">
                    <FiCalendar className="text-slate-400" />
                    <span>{item.date}</span>
                  </span>
                </div>

                <h3 className="font-heading font-extrabold text-sm text-slate-900 line-clamp-2">
                  {item.title}
                </h3>

                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">Oxford Admin Desk</span>
                <Link
                  to={ROUTE_PATHS.NEWS}
                  className="font-bold text-[#0F2C59] hover:text-emerald-700"
                >
                  Read details →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default SimpleNoticeBoard;

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCalendar, FiClock, FiMapPin, FiBell, FiDownload, FiFileText, FiShield } from 'react-icons/fi';
import { FaBus, FaBookOpen, FaAward, FaCreditCard } from 'react-icons/fa';
import { NOTICE_BOARD_EVENTS, SCHOOL_INFO } from '../../data/homeData';
import Container from '../Container';

export const ParentPortalHub = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'Admissions', 'Science & Tech', 'Pre-Primary', 'Academic'];

  const filteredEvents = activeFilter === 'All'
    ? NOTICE_BOARD_EVENTS
    : NOTICE_BOARD_EVENTS.filter((e) => e.category === activeFilter);

  return (
    <section className="py-16 sm:py-24 bg-slate-50 relative overflow-hidden font-body">
      <Container>
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 font-extrabold text-xs uppercase tracking-wider">
            <FiBell className="text-indigo-600" />
            <span>Real-time Parent & Student Hub</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading tracking-tight text-slate-900">
            Notice Board & Digital Portal
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Stay updated with upcoming academic examinations, science exhibitions, parent-teacher meetings, and student portal resources.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left Column: Live Notice Board & Calendar */}
          <div className="lg:col-span-8 space-y-6">
            {/* Filter Tabs */}
            <div className="flex items-center overflow-x-auto gap-2 pb-2 no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    activeFilter === cat
                      ? 'bg-slate-900 text-white shadow-md'
                      : 'bg-white hover:bg-slate-200 text-slate-700 border border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Events List */}
            <div className="space-y-4">
              {filteredEvents.map((ev) => (
                <motion.div
                  key={ev.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start space-x-4">
                    {/* Date Block */}
                    <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-800 border border-emerald-200 flex flex-col items-center justify-center shrink-0">
                      <span className="text-xs uppercase font-extrabold text-emerald-600">
                        {ev.date.split(' ')[0]}
                      </span>
                      <span className="text-xl font-black font-heading leading-tight">
                        {ev.date.split(' ')[1].replace(',', '')}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                          {ev.category}
                        </span>
                        {ev.urgent && (
                          <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-red-100 text-red-700 animate-pulse">
                            Priority Notice
                          </span>
                        )}
                      </div>
                      <h4 className="font-heading font-extrabold text-slate-900 text-base sm:text-lg">
                        {ev.title}
                      </h4>
                      <p className="text-xs text-slate-600 font-body leading-relaxed max-w-xl">
                        {ev.desc}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] text-slate-500 font-semibold">
                        <span className="flex items-center space-x-1">
                          <FiClock />
                          <span>{ev.time}</span>
                        </span>
                        <span>•</span>
                        <span className="flex items-center space-x-1">
                          <FiMapPin />
                          <span>{ev.venue}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Quick Student & Parent Tools */}
          <div className="lg:col-span-4 space-y-5">
            {/* GPS Bus Live Tracking Teaser */}
            <div className="bg-gradient-to-br from-slate-900 to-[#0A192F] text-white p-6 rounded-3xl shadow-xl border border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center text-base font-bold">
                    <FaBus />
                  </div>
                  <h4 className="font-heading font-bold text-white text-base">GPS Bus Live Status</h4>
                </div>
                <span className="flex items-center space-x-1 text-[10px] uppercase font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-500/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  <span>Fleet Online</span>
                </span>
              </div>

              <div className="bg-white/5 p-3.5 rounded-xl border border-white/10 space-y-2 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>Route 04: Prakash Nagar - Kota Bazar</span>
                  <span className="text-emerald-400 font-bold">On Schedule</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-emerald-400 h-full w-3/4 rounded-full animate-pulse" />
                </div>
                <span className="text-[10px] text-slate-400 block">
                  Speed Governor: Active &lt; 40 km/h • CCTV Enabled
                </span>
              </div>
            </div>

            {/* Quick Digital Service Tiles */}
            <div className="bg-white p-6 rounded-3xl shadow-md border border-slate-200 space-y-4">
              <h4 className="font-heading font-extrabold text-slate-900 text-base">
                Parent Digital Services
              </h4>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 transition-colors text-center cursor-pointer">
                  <FaBookOpen className="text-emerald-600 text-xl mx-auto mb-1.5" />
                  <span className="text-xs font-bold text-slate-800 block">Homework & Diary</span>
                  <span className="text-[10px] text-slate-500">Daily Updates</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 hover:bg-blue-50 border border-slate-200 transition-colors text-center cursor-pointer">
                  <FaCreditCard className="text-blue-600 text-xl mx-auto mb-1.5" />
                  <span className="text-xs font-bold text-slate-800 block">Fee Receipts</span>
                  <span className="text-[10px] text-slate-500">Online Portals</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 hover:bg-amber-50 border border-slate-200 transition-colors text-center cursor-pointer">
                  <FaAward className="text-amber-600 text-xl mx-auto mb-1.5" />
                  <span className="text-xs font-bold text-slate-800 block">Rank Cards</span>
                  <span className="text-[10px] text-slate-500">Term 1 Results</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 hover:bg-purple-50 border border-slate-200 transition-colors text-center cursor-pointer">
                  <FiDownload className="text-purple-600 text-xl mx-auto mb-1.5" />
                  <span className="text-xs font-bold text-slate-800 block">Syllabus PDF</span>
                  <span className="text-[10px] text-slate-500">State / CBSE / IIT</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ParentPortalHub;

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiChevronRight, FiCheckCircle, FiPlay, FiMapPin } from 'react-icons/fi';
import { FaGraduationCap, FaAward, FaBuilding, FaWhatsapp, FaShieldAlt, FaStar, FaDownload } from 'react-icons/fa';
import { ROUTE_PATHS } from '../../routes/routePaths';
import { SCHOOL_INFO, SCHOOL_BRANCHES, SCHOOL_WINGS_DATA } from '../../data/homeData';
import Container from '../Container';

export const HeroNext = ({ onOpenProspectus }) => {
  const [activeCampusIndex, setActiveCampusIndex] = useState(0);

  // Auto rotate highlighted campus badge
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveCampusIndex((prev) => (prev + 1) % SCHOOL_BRANCHES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const currentBranch = SCHOOL_BRANCHES[activeCampusIndex];

  return (
    <section className="relative w-full bg-[#0A192F] text-white pt-8 pb-14 sm:pb-20 overflow-hidden border-b border-slate-800 font-body">
      <Container className="relative z-10">
        {/* Top Active Campus Notification Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8 text-center">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-lg bg-emerald-950/80 border border-emerald-500/40 text-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="font-extrabold text-emerald-300">Admissions Open 2026-27:</span>
            <span className="text-slate-200">All 5 Campuses Across Palnadu</span>
          </div>

          <div className="hidden md:inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg bg-amber-950/80 border border-amber-500/40 text-amber-300 text-xs font-bold">
            <FaAward className="text-amber-400" />
            <span>Rank 1 Foundation School in Narasaraopet</span>
          </div>
        </div>

        {/* Hero Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-14">
          {/* Left Column: Heading & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-emerald-400 font-bold text-xs uppercase tracking-wider">
              <FaStar className="text-amber-400 text-xs" />
              <span>Oxford Education Triangle</span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-200">Academics + IIT/NEET + English Fluency</span>
            </div>

            <h1 className="text-3xl sm:text-5xl xl:text-6xl font-black font-heading tracking-tight leading-[1.1] text-white">
              NURTURING MINDS, <br />
              <span className="text-emerald-400">
                BUILDING STATE RANKERS.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-200 font-body leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Welcome to <strong>Oxford Educational Institutions, Narasaraopet</strong>. Delivering 18+ years of academic excellence across 5 regional campuses. Blending State & CBSE board mastery with IIT-JEE/NEET Olympiad coaching and confident English communication.
            </p>

            {/* Quick Action CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link to={ROUTE_PATHS.ADMISSIONS} className="w-full sm:w-auto">
                <button
                  className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-8 py-3.5 rounded-xl shadow-xs transition-colors flex items-center justify-center space-x-2 text-base cursor-pointer"
                >
                  <span>Apply for Admission 2026-27</span>
                  <FiChevronRight className="text-xl stroke-[3]" />
                </button>
              </Link>

              <button
                onClick={onOpenProspectus}
                className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold px-7 py-3.5 rounded-xl transition-colors flex items-center justify-center space-x-2 text-sm cursor-pointer shadow-xs"
              >
                <FaDownload className="text-emerald-400 text-sm" />
                <span>Download Prospectus</span>
              </button>
            </div>

            {/* Helpline Fast Connect */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-slate-300">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                <span>Helpline: <strong className="text-white">{SCHOOL_INFO.primaryPhone}</strong></span>
              </div>
              <span className="text-slate-600 hidden sm:inline">•</span>
              <a
                href={`https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=Hi%20Oxford%20Narasaraopet%2C%20I%20want%20to%20enquire%20about%20Admissions.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1.5 text-emerald-400 hover:underline font-semibold"
              >
                <FaWhatsapp className="text-sm" />
                <span>WhatsApp Admission Desk</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Flat Campus Showcase Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-md border border-slate-800 bg-slate-900">
              {/* Dynamic Campus Preview Image */}
              <div className="relative h-[340px] sm:h-[380px] overflow-hidden">
                <img
                  src={currentBranch.image}
                  alt={currentBranch.name}
                  className="w-full h-full object-cover object-center"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white font-extrabold text-[11px] uppercase tracking-wider shadow-xs">
                    {currentBranch.badge}
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-slate-900 text-slate-200 text-[11px] font-semibold border border-slate-700">
                    Campus {activeCampusIndex + 1} of 5
                  </span>
                </div>

                {/* Ranker Achievement Badge */}
                <div
                  className="absolute top-16 right-4 bg-white text-slate-900 p-3 rounded-xl border border-slate-200 shadow-md max-w-[200px]"
                >
                  <div className="flex items-center space-x-1.5 mb-1">
                    <FaAward className="text-amber-500 text-xs" />
                    <span className="text-[10px] font-black text-amber-700 uppercase">Top 10 State Ranks</span>
                  </div>
                  <p className="text-[11px] font-bold text-slate-800 leading-tight">
                    10.0 / 10.0 GPA District 1st in SSC Exams
                  </p>
                </div>
              </div>

              {/* Bottom Branch Details Box */}
              <div className="p-5 bg-slate-900 border-t border-slate-800 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-heading font-extrabold text-white text-lg sm:text-xl">
                      {currentBranch.name}
                    </h3>
                    <p className="text-xs text-emerald-400 font-semibold mt-0.5">
                      {currentBranch.grades}
                    </p>
                  </div>
                  <a
                    href={`https://maps.google.com/?q=${currentBranch.mapQuery}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-emerald-600 text-white flex items-center justify-center transition-colors text-sm shrink-0 border border-slate-700"
                    title="View on Google Maps"
                  >
                    <FiMapPin />
                  </a>
                </div>

                <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                  {currentBranch.address}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs">
                  <span className="text-slate-400 font-medium">Head: {currentBranch.head.split(',')[0]}</span>
                  <a href={`tel:${currentBranch.phone}`} className="text-amber-400 font-bold hover:underline">
                    {currentBranch.phone}
                  </a>
                </div>

                {/* Campus pagination dots */}
                <div className="flex items-center justify-center space-x-2 pt-1">
                  {SCHOOL_BRANCHES.map((b, i) => (
                    <button
                      key={b.id}
                      onClick={() => setActiveCampusIndex(i)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        activeCampusIndex === i ? 'w-8 bg-emerald-400' : 'w-2 bg-slate-700 hover:bg-slate-500'
                      }`}
                      aria-label={`View ${b.name}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom 4 Key Stats Counters */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 pt-4 border-t border-slate-800">
          {SCHOOL_INFO.stats.slice(0, 4).map((st, i) => (
            <div
              key={st.label}
              className="bg-slate-900/90 p-4 sm:p-5 rounded-xl border border-slate-800 text-center sm:text-left"
            >
              <div className="text-2xl sm:text-3xl lg:text-4xl font-black font-heading text-emerald-400 mb-1">
                {st.value}
              </div>
              <h4 className="text-xs sm:text-sm font-bold text-white mb-0.5">{st.label}</h4>
              <p className="text-[11px] text-slate-400 line-clamp-1">{st.desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default HeroNext;

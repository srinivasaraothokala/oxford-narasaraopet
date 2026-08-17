import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiChevronRight } from 'react-icons/fi';
import { FaGraduationCap, FaChild, FaLaptopCode, FaCheckCircle, FaStar, FaBuilding } from 'react-icons/fa';
import { ROUTE_PATHS } from '../../routes/routePaths';
import { SCHOOL_WINGS_DATA } from '../../data/homeData';
import { SCHOOL_BRANCHES } from '../../data/navigationData';
import Container from '../Container';

export const Hero = () => {
  return (
    <section className="relative w-full bg-[#F8FAFC] pt-8 pb-14 overflow-hidden border-b border-slate-200">
      <Container className="relative z-10">
        {/* Top Campus Badge Marquee */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8 text-center">
          <span className="px-3 py-1 rounded-full bg-primary text-white text-xs font-bold uppercase tracking-wider flex items-center space-x-1">
            <FaBuilding className="text-amber mr-1 text-xs" />
            <span>5 Campuses in Palnadu:</span>
          </span>
          {SCHOOL_BRANCHES.map(b => (
            <span key={b.id} className="px-3 py-1 rounded-full bg-white text-primary border border-slate-200 text-xs font-semibold shadow-xs">
              {b.name.split('(')[0].trim()}
            </span>
          ))}
        </div>

        {/* Hero Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-accent font-extrabold text-xs uppercase tracking-wider">
              <FaStar className="text-amber text-xs" />
              <span>Oxford’s Education Triangle</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-5xl xl:text-6xl font-black font-heading tracking-tight leading-[1.1] text-primary">
              NURTURING MINDS, <br />
              <span className="text-accent">BUILDING RANK HOLDERS.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-700 font-body leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Welcome to Oxford Educational Institutions, Narasaraopet. Integrating State & CBSE Board academics with early IIT/NEET foundation training and English communication fluency across 5 regional campuses.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link to={ROUTE_PATHS.ADMISSIONS}>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="bg-accent hover:bg-accent-dark text-white font-extrabold px-8 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center space-x-2 text-base cursor-pointer"
                >
                  <span>Apply for Admission</span>
                  <FiChevronRight className="text-xl stroke-[3]" />
                </motion.button>
              </Link>

              <Link to={ROUTE_PATHS.ABOUT}>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="bg-white border-2 border-primary text-primary hover:bg-primary hover:text-white font-extrabold px-7 py-3.5 rounded-full transition-all duration-200 flex items-center space-x-2 text-base cursor-pointer shadow-xs"
                >
                  <span>Explore 3 Wings</span>
                  <FaGraduationCap className="text-lg" />
                </motion.button>
              </Link>
            </div>
          </motion.div>

          {/* Right Hero Feature Graphic */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80"
                alt="Oxford Campus Students"
                onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80'; }}
                className="w-full h-[380px] sm:h-[440px] object-cover object-center opacity-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 bg-white p-4 rounded-xl border border-slate-200 shadow-md flex items-center space-x-3">
                <div className="w-12 h-12 rounded-xl bg-primary text-amber flex items-center justify-center text-2xl shadow-md shrink-0">
                  <FaCheckCircle />
                </div>
                <div>
                  <h4 className="font-heading font-extrabold text-primary text-base">Prakash Nagar Main Campus</h4>
                  <p className="text-xs text-text-secondary font-medium">Narasaraopet, Palnadu District, AP</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 3 Wings Highlight Cards */}
        <div className="space-y-4">
          <div className="text-center space-y-1 mb-6">
            <span className="text-xs font-bold text-accent uppercase tracking-wider bg-white px-3 py-1 rounded-full border border-emerald-200 inline-block">
              Oxford Specialized Wings
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-primary">
              Tailored Education for Every Age Group
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SCHOOL_WINGS_DATA.map((wing, idx) => (
              <motion.div
                key={wing.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 * idx }}
                whileHover={{ y: -6 }}
                className={`bg-white rounded-3xl p-6 shadow-xl border-2 ${wing.color} flex flex-col justify-between group transition-all`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full text-xs font-extrabold uppercase bg-white border border-slate-200 shadow-xs">
                      {wing.badge}
                    </span>
                    <div className={`w-10 h-10 rounded-full ${wing.iconColor} flex items-center justify-center text-lg shadow-md`}>
                      {idx === 0 ? <FaChild /> : idx === 1 ? <FaGraduationCap /> : <FaLaptopCode />}
                    </div>
                  </div>

                  <h3 className="font-heading font-extrabold text-primary text-xl mb-1">{wing.name}</h3>
                  <p className="text-xs font-bold text-accent uppercase tracking-wide mb-3">{wing.subtitle}</p>
                  <p className="text-xs sm:text-sm text-text-secondary font-body leading-relaxed">{wing.desc}</p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100">
                  <Link to={ROUTE_PATHS.INFRASTRUCTURE} className="text-xs font-bold text-primary hover:text-accent flex items-center justify-between">
                    <span>Explore Wing Details</span>
                    <FiChevronRight className="text-base" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;

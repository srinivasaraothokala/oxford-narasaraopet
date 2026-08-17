import React from 'react';
import { Link } from 'react-router-dom';
import { FiChevronRight, FiDownload, FiPhone, FiCheckCircle } from 'react-icons/fi';
import { FaAward, FaBuilding, FaWhatsapp } from 'react-icons/fa';
import Container from '../Container';
import { ROUTE_PATHS } from '../../routes/routePaths';
import { SCHOOL_INFO, SCHOOL_BRANCHES } from '../../data/homeData';

export const SimpleHero = ({ onOpenProspectus }) => {
  return (
    <section className="bg-[#0F2C59] text-white py-12 sm:py-16 border-b border-slate-700 font-body">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: School Title & Overview */}
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-md bg-white/10 border border-white/20 text-xs font-bold text-emerald-300">
              <FaAward className="text-amber-400" />
              <span>Admissions Open 2026-27 • All 5 Campuses</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight leading-tight text-white">
              Oxford Educational Institutions, <span className="text-amber-400">Narasaraopet</span>
            </h1>

            {/* Tagline / Subtitle */}
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Building State Rankers for over <strong>18+ years</strong> across Palnadu District. Blending comprehensive <strong>State & CBSE board academics</strong> with <strong>IIT-JEE / NEET foundation coaching</strong> and confident <strong>English communication</strong>.
            </p>

            {/* Bullet Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs sm:text-sm text-slate-200">
              <div className="flex items-center space-x-2">
                <FiCheckCircle className="text-emerald-400 shrink-0 text-base" />
                <span>Class 1 to 10 + IIT/NEET Super 30 Wing</span>
              </div>
              <div className="flex items-center space-x-2">
                <FiCheckCircle className="text-emerald-400 shrink-0 text-base" />
                <span>Oxford Kids Play School & KG Campus</span>
              </div>
              <div className="flex items-center space-x-2">
                <FiCheckCircle className="text-emerald-400 shrink-0 text-base" />
                <span>4K Smart Digital Classrooms & Labs</span>
              </div>
              <div className="flex items-center space-x-2">
                <FiCheckCircle className="text-emerald-400 shrink-0 text-base" />
                <span>GPS-Tracked Safe Bus Fleet (25+ Routes)</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-3">
              <Link to={ROUTE_PATHS.ADMISSIONS}>
                <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3 rounded-lg transition-colors flex items-center space-x-2 text-sm shadow-xs cursor-pointer">
                  <span>Apply for Admission</span>
                  <FiChevronRight className="text-base" />
                </button>
              </Link>

              <button
                onClick={onOpenProspectus}
                className="bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-5 py-3 rounded-lg transition-colors flex items-center space-x-2 text-sm cursor-pointer shadow-xs"
              >
                <FiDownload className="text-emerald-400" />
                <span>Download Prospectus</span>
              </button>

              <a
                href={`tel:${SCHOOL_INFO.primaryPhone}`}
                className="bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-semibold px-4 py-3 rounded-lg transition-colors flex items-center space-x-2 text-sm cursor-pointer shadow-xs"
              >
                <FiPhone className="text-amber-400" />
                <span>{SCHOOL_INFO.primaryPhone}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Clean Campus Card */}
          <div className="lg:col-span-5">
            <div className="bg-white text-slate-900 rounded-xl overflow-hidden shadow-md border border-slate-200">
              <div className="relative h-56 sm:h-64 overflow-hidden bg-slate-900">
                <img
                  src="https://content3.jdmagicbox.com/comp/guntur/m7/9999p8647.8647.120207122247.a4m7/catalogue/oxford-school-narasaraopet-bazar-guntur-schools-m3ufejo.jpg"
                  alt="Oxford IIT School Main Campus Narasaraopet"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80';
                  }}
                />
                <div className="absolute top-3 left-3 bg-[#0F2C59] text-white px-3 py-1 rounded-md text-xs font-bold shadow-xs">
                  Main Campus • Prakash Nagar
                </div>
                <div className="absolute bottom-3 right-3 bg-amber-500 text-slate-950 px-2.5 py-1 rounded-md text-xs font-black shadow-xs">
                  10.0 GPA District 1st
                </div>
              </div>

              <div className="p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading font-extrabold text-lg text-slate-900">
                    Prakash Nagar Main Campus
                  </h3>
                  <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">
                    Class 1 - 10 + IIT
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Station Road, Near Riksha Centre, Opposite Mee Seva Centre, Prakash Nagar, Narasaraopet.
                </p>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium">Head Office Helpline:</span>
                  <a href={`tel:${SCHOOL_INFO.primaryPhone}`} className="text-emerald-700 font-bold hover:underline">
                    {SCHOOL_INFO.primaryPhone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Key Stats Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10 pt-8 border-t border-white/15">
          <div className="bg-white/5 p-4 rounded-lg border border-white/10 text-center">
            <div className="text-2xl sm:text-3xl font-black font-heading text-amber-400">18+ Years</div>
            <div className="text-xs font-semibold text-slate-200 mt-0.5">Academic Leadership</div>
          </div>
          <div className="bg-white/5 p-4 rounded-lg border border-white/10 text-center">
            <div className="text-2xl sm:text-3xl font-black font-heading text-emerald-400">5 Campuses</div>
            <div className="text-xs font-semibold text-slate-200 mt-0.5">Across Palnadu Region</div>
          </div>
          <div className="bg-white/5 p-4 rounded-lg border border-white/10 text-center">
            <div className="text-2xl sm:text-3xl font-black font-heading text-amber-400">100%</div>
            <div className="text-xs font-semibold text-slate-200 mt-0.5">SSC Board Pass Rate</div>
          </div>
          <div className="bg-white/5 p-4 rounded-lg border border-white/10 text-center">
            <div className="text-2xl sm:text-3xl font-black font-heading text-emerald-400">1,200+</div>
            <div className="text-xs font-semibold text-slate-200 mt-0.5">IIT/NEET & Olympiad Ranks</div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default SimpleHero;

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaChevronRight, FaPhoneAlt, FaWhatsapp, FaStar } from 'react-icons/fa';
import Container from '../Container';
import { ROUTE_PATHS } from '../../routes/routePaths';
import { SCHOOL_INFO } from '../../data/homeData';

export const AdmissionsCtaSection = () => {
  return (
    <section className="py-16 sm:py-20 bg-[#0A192F] text-white text-center relative overflow-hidden font-body border-t border-slate-800">
      <Container className="relative z-10">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-lg bg-emerald-950/80 text-emerald-300 font-bold text-xs uppercase tracking-wider border border-emerald-500/40">
            <FaStar className="text-amber-400" />
            <span>Academic Year 2026-27 Enrollments</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading leading-tight text-white">
            Give Your Child the Oxford Advantage
          </h2>

          <p className="text-slate-200 text-base sm:text-lg font-body leading-relaxed">
            Admissions open across all 5 regional campuses for <strong>Oxford Kids</strong> (Play School to UKG), <strong>Oxford Concept School</strong> (Class 1 to 10), and <strong>IIT & NEET Foundation Academy</strong>.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-3">
            <Link to={ROUTE_PATHS.ADMISSIONS} className="w-full sm:w-auto">
              <button
                className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-8 py-3.5 rounded-xl shadow-xs transition-colors flex items-center justify-center space-x-2 text-base cursor-pointer"
              >
                <span>Apply for Admission 2026-27</span>
                <FaChevronRight />
              </button>
            </Link>

            <a
              href={`https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=Hello%20Oxford%20Narasaraopet%2C%20I%20want%20to%20enquire%20about%20Admissions%202026-27.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <button
                className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold px-8 py-3.5 rounded-xl transition-colors flex items-center justify-center space-x-2 text-base cursor-pointer shadow-xs"
              >
                <FaWhatsapp className="text-emerald-400 text-lg" />
                <span>WhatsApp Admission Desk</span>
              </button>
            </a>
          </div>

          <div className="pt-2 text-xs text-slate-300">
            Admissions Helpline: <strong className="text-white">{SCHOOL_INFO.primaryPhone}</strong> / {SCHOOL_INFO.secondaryPhone}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default AdmissionsCtaSection;

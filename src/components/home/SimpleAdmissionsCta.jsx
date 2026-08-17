import React from 'react';
import { Link } from 'react-router-dom';
import { FiChevronRight, FiPhoneCall } from 'react-icons/fi';
import { FaWhatsapp, FaAward } from 'react-icons/fa';
import Container from '../Container';
import { ROUTE_PATHS } from '../../routes/routePaths';
import { SCHOOL_INFO } from '../../data/homeData';

export const SimpleAdmissionsCta = () => {
  return (
    <section className="py-12 sm:py-16 bg-[#0F2C59] text-white text-center font-body border-t border-slate-800">
      <Container>
        <div className="max-w-3xl mx-auto space-y-5">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded bg-white/10 text-amber-300 font-bold text-xs uppercase tracking-wider border border-white/20">
            <FaAward className="text-amber-400" />
            <span>Admissions Open for Academic Year 2026-27</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black font-heading leading-tight text-white">
            Give Your Child the Oxford Advantage
          </h2>

          <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
            Admissions open across all 5 regional campuses for <strong>Oxford Kids</strong> (Play School to UKG), <strong>Oxford Concept School</strong> (Class 1 to 10), and <strong>IIT & NEET Foundation Academy</strong>.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link to={ROUTE_PATHS.ADMISSIONS} className="w-full sm:w-auto">
              <button className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-7 py-3 rounded-lg transition-colors flex items-center justify-center space-x-2 text-sm cursor-pointer shadow-xs">
                <span>Apply for Admission Online</span>
                <FiChevronRight className="text-base" />
              </button>
            </Link>

            <a
              href={`https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=Hello%20Oxford%20Narasaraopet%2C%20I%20want%20to%20enquire%20about%20Admissions%202026-27.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-6 py-3 rounded-lg transition-colors flex items-center justify-center space-x-2 text-sm cursor-pointer shadow-xs">
                <FaWhatsapp className="text-emerald-400 text-base" />
                <span>WhatsApp Admission Desk</span>
              </button>
            </a>
          </div>

          <div className="pt-3 text-xs text-slate-300">
            Helpline: <strong className="text-white">{SCHOOL_INFO.primaryPhone}</strong> / {SCHOOL_INFO.secondaryPhone} • Prakash Nagar, Narasaraopet
          </div>
        </div>
      </Container>
    </section>
  );
};

export default SimpleAdmissionsCta;

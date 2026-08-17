import React from 'react';
import { Link } from 'react-router-dom';
import { FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';
import Container from '../Container';
import { ROUTE_PATHS } from '../../routes/routePaths';
import { SCHOOL_INFO } from '../../data/homeData';

export const EditorialAdmissionsCta = () => {
  return (
    <section className="bg-[#082A63] text-white py-16 sm:py-20 font-body relative overflow-hidden">
      <Container className="relative z-10 text-center max-w-3xl mx-auto space-y-6">
        <span className="inline-block px-3.5 py-1 text-xs font-bold text-white uppercase tracking-wider bg-white/10 rounded-full border border-white/20">
          Admissions Open 2026-27
        </span>

        <h2 className="font-editorial text-3xl sm:text-5xl text-white tracking-tight leading-tight">
          Give Your Child a Strong Start for a Bright Future.
        </h2>

        <p className="text-sm sm:text-base text-white/80 max-w-xl mx-auto leading-relaxed">
          Admissions are open across Nursery, Primary, High School and IIT/NEET Foundation wings for all 5 regional campuses.
        </p>

        {/* Buttons */}
        <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
          <Link to={ROUTE_PATHS.ADMISSIONS}>
            <button className="bg-white hover:bg-slate-100 text-[#082A63] font-bold px-7 py-3.5 rounded-lg transition-all flex items-center space-x-2 text-sm sm:text-base cursor-pointer shadow-md hover:shadow-lg">
              <span>Apply Now</span>
              <FiArrowRight className="text-sm" />
            </button>
          </Link>

          <Link to={ROUTE_PATHS.CONTACT}>
            <button className="bg-transparent hover:bg-white/10 text-white border border-white/30 font-bold px-6 py-3.5 rounded-lg transition-all flex items-center space-x-2 text-sm sm:text-base cursor-pointer">
              <span>Contact Us</span>
            </button>
          </Link>
        </div>

        {/* Quick Contact Helplines */}
        <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-white/70">
          <div className="flex items-center space-x-2">
            <FaPhoneAlt className="text-white/80" />
            <span>Admissions Helpline: {SCHOOL_INFO.primaryPhone}</span>
          </div>
          <span className="hidden sm:inline text-white/30">•</span>
          <div className="flex items-center space-x-2">
            <FaEnvelope className="text-white/80" />
            <span>info@oxfordschoolenarasaropet.in</span>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default EditorialAdmissionsCta;

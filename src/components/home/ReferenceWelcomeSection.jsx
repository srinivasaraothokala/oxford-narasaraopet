import React from 'react';
import { Link } from 'react-router-dom';
import { FaUsers, FaChalkboardTeacher, FaGraduationCap, FaCheckCircle, FaArrowRight } from 'react-icons/fa';
import Container from '../Container';
import { ROUTE_PATHS } from '../../routes/routePaths';

export const ReferenceWelcomeSection = () => {
  return (
    <section className="relative py-14 sm:py-20 bg-white overflow-hidden font-body border-t border-slate-100">
      {/* Decorative Oxford Blue Wave Curve on Left/Top (as in reference image) */}
      <div className="absolute top-0 left-0 w-48 sm:w-80 h-48 sm:h-80 pointer-events-none opacity-90 -z-0">
        <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path
            d="M0 0 C150 0 350 150 300 350 C280 400 150 380 0 280 Z"
            fill="#0B2545"
          />
        </svg>
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Classroom Photo */}
          <div className="lg:col-span-5 relative">
            <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-slate-100 max-w-md mx-auto lg:mx-0">
              <img
                src="/images/welcome-classroom.jpg"
                alt="Oxford Schoole Narasaraopet Classroom Learning"
                className="w-full h-[280px] sm:h-[340px] object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80';
                }}
              />
            </div>
          </div>

          {/* Right Column: Welcome Message & Bullet Points */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-4xl font-black font-heading text-[#0B2545] tracking-tight leading-snug">
                Welcome to <br className="hidden sm:inline" />
                Oxford Schoole, Narasaropet
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium mt-3">
                A place where young minds are inspired to learn, innovate and lead. We believe in holistic development and preparing students for a brighter tomorrow.
              </p>
            </div>

            {/* 3 Reference Feature Items */}
            <div className="space-y-3.5 pt-2">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-[#0B2545] text-white flex items-center justify-center text-xs shrink-0 shadow-xs">
                  <FaUsers />
                </div>
                <span className="font-heading font-extrabold text-sm sm:text-[15px] text-[#0B2545]">
                  Safe & Supportive Learning Environment
                </span>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-[#0B2545] text-white flex items-center justify-center text-xs shrink-0 shadow-xs">
                  <FaChalkboardTeacher />
                </div>
                <span className="font-heading font-extrabold text-sm sm:text-[15px] text-[#0B2545]">
                  Experienced & Dedicated Faculty
                </span>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-[#0B2545] text-white flex items-center justify-center text-xs shrink-0 shadow-xs">
                  <FaGraduationCap />
                </div>
                <span className="font-heading font-extrabold text-sm sm:text-[15px] text-[#0B2545]">
                  Value-Based Education
                </span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to={ROUTE_PATHS.ADMISSIONS}
                className="inline-flex items-center space-x-2 text-sm font-bold text-[#0B2545] hover:text-emerald-700 transition-colors"
              >
                <span>Learn about admissions process</span>
                <FaArrowRight className="text-xs" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ReferenceWelcomeSection;

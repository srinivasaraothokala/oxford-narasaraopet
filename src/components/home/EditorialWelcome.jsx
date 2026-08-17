import React from 'react';
import { Link } from 'react-router-dom';
import { FaUsers, FaChalkboardTeacher, FaGraduationCap, FaArrowRight } from 'react-icons/fa';
import Container from '../Container';
import { ROUTE_PATHS } from '../../routes/routePaths';

export const EditorialWelcome = () => {
  return (
    <section className="relative py-16 sm:py-24 bg-white overflow-hidden font-body">
      {/* Subtle Oxford Blue Wave Graphic on Top-Left */}
      <div className="absolute top-0 left-0 w-64 sm:w-96 h-64 sm:h-96 pointer-events-none opacity-90 -z-0">
        <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path
            d="M0 0 C160 0 360 140 310 360 C290 400 160 380 0 290 Z"
            fill="#082A63"
          />
        </svg>
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Large Student / Classroom Image */}
          <div className="lg:col-span-5 relative">
            <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-slate-100 max-w-md mx-auto lg:mx-0">
              <img
                src="/images/welcome-classroom.jpg"
                alt="Oxford Schoole Narasaraopet Classroom Learning"
                className="w-full h-[300px] sm:h-[380px] object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80';
                }}
              />
            </div>
          </div>

          {/* Right: Editorial Story & Feature Points */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-[11px] sm:text-xs font-black tracking-widest uppercase text-[#0B4EA2]">
                Welcome to Oxford School
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#082A63] tracking-tight leading-[1.18]">
                Where Learning Inspires, Values Guide, and Futures Begin.
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#5D6B82] leading-relaxed font-normal">
              Oxford School, Narasaraopet is committed to creating a nurturing learning environment where students develop academically, socially, creatively and physically. Guided by experienced educators and holistic methodologies, we prepare students for excellence in board exams, competitive olympiads, and life.
            </p>

            {/* 3 Reference Feature Items */}
            <div className="space-y-3.5 pt-2">
              <div className="flex items-center space-x-3.5">
                <div className="w-8 h-8 rounded-full bg-[#082A63] text-white flex items-center justify-center text-xs shrink-0 shadow-xs">
                  <FaUsers />
                </div>
                <span className="font-heading font-extrabold text-sm sm:text-[15px] text-[#082A63]">
                  Safe & Supportive Learning Environment
                </span>
              </div>

              <div className="flex items-center space-x-3.5">
                <div className="w-8 h-8 rounded-full bg-[#082A63] text-white flex items-center justify-center text-xs shrink-0 shadow-xs">
                  <FaChalkboardTeacher />
                </div>
                <span className="font-heading font-extrabold text-sm sm:text-[15px] text-[#082A63]">
                  Experienced & Dedicated Faculty
                </span>
              </div>

              <div className="flex items-center space-x-3.5">
                <div className="w-8 h-8 rounded-full bg-[#082A63] text-white flex items-center justify-center text-xs shrink-0 shadow-xs">
                  <FaGraduationCap />
                </div>
                <span className="font-heading font-extrabold text-sm sm:text-[15px] text-[#082A63]">
                  Value-Based Education
                </span>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-3">
              <Link to={ROUTE_PATHS.ABOUT}>
                <button className="bg-[#082A63] hover:bg-[#051C42] text-white font-bold px-6 py-3 rounded-lg transition-all flex items-center space-x-2 text-xs sm:text-sm cursor-pointer shadow-sm hover:shadow-md">
                  <span>Discover Our School</span>
                  <FaArrowRight className="text-xs ml-1" />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default EditorialWelcome;

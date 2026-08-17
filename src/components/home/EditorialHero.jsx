import React from 'react';
import { Link } from 'react-router-dom';
import { FaGraduationCap, FaBookOpen, FaUsers, FaTrophy, FaChalkboardTeacher, FaSchool, FaArrowRight } from 'react-icons/fa';
import { FiBook } from 'react-icons/fi';
import Container from '../Container';
import { ROUTE_PATHS } from '../../routes/routePaths';

export const EditorialHero = () => {
  return (
    <div className="relative bg-white font-body overflow-hidden">
      {/* 1. Full-Screen / Full-Bleed Hero Composition */}
      <section className="relative w-full min-h-[560px] lg:min-h-[620px] overflow-hidden flex items-center bg-[#F8FAFC]">
        {/* Full-width edge-to-edge panoramic background image */}
        <div className="absolute inset-0 w-full h-full">
          <img
            src="/images/oxford-hero-exact.jpg"
            alt="Oxford Schoole Narasaraopet Students & Campus Building"
            className="w-full h-full object-cover object-[78%_center] lg:object-right"
          />
          {/* Soft natural white gradient overlay on the left so the text is 100% crisp & high contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-transparent w-full md:w-[70%] lg:w-[55%]" />
          {/* Soft bottom gradient to merge into the floating card */}
          <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-white to-transparent" />
        </div>

        {/* Hero Left Content Overlay */}
        <Container className="relative z-10 py-10 lg:py-16">
          <div className="max-w-xl space-y-4 text-left">
            {/* Large Editorial Headline */}
            <div className="relative inline-block">
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[56px] font-bold text-[#082A63] tracking-tight leading-[1.12]">
                Learn Today, <br />
                Lead Tomorrow
              </h1>
              {/* Curved Accent Underline */}
              <svg
                className="w-40 sm:w-48 h-3.5 text-[#082A63] mt-1.5"
                viewBox="0 0 180 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M3 10C50 2 130 2 177 10"
                  stroke="#082A63"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Tagline with vertical dividers */}
            <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm font-bold text-[#082A63] pt-1">
              <span>Quality Education</span>
              <span className="text-slate-300 font-normal">|</span>
              <span>Strong Values</span>
              <span className="text-slate-300 font-normal">|</span>
              <span>Bright Future</span>
            </div>

            {/* Supporting Paragraph */}
            <p className="text-xs sm:text-sm text-[#5D6B82] leading-relaxed max-w-lg font-medium">
              Oxford Schoole, Narasaraopet provides a nurturing and inspiring environment where every child learns, grows and succeeds.
            </p>

            {/* Pill Button Matching Reference */}
            <div className="pt-2">
              <Link to={ROUTE_PATHS.ABOUT}>
                <button className="bg-[#082A63] hover:bg-[#051C42] text-white font-bold px-7 py-3 rounded-full transition-all flex items-center space-x-2 text-xs sm:text-sm cursor-pointer shadow-md hover:shadow-lg">
                  <FiBook className="text-base" />
                  <span>About Our School</span>
                  <FaArrowRight className="text-[10px] ml-0.5" />
                </button>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Floating Overlapping 4-Pillar Feature Strip */}
      <section className="-mt-8 sm:-mt-12 relative z-20">
        <Container>
          <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-xl border border-slate-100">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 divide-y sm:divide-y-0 lg:divide-x divide-slate-100">
              {/* Pillar 1: Academic Excellence */}
              <div className="flex items-center space-x-3.5 pt-3 sm:pt-0 lg:px-3 first:pt-0 first:pl-0">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#082A63] text-white flex items-center justify-center text-lg shrink-0 shadow-sm">
                  <FaGraduationCap />
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-sm sm:text-[14px] text-[#082A63] leading-snug">
                    Academic Excellence
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#5D6B82] font-medium mt-0.5">
                    Build a Strong Foundation
                  </p>
                </div>
              </div>

              {/* Pillar 2: Modern Learning */}
              <div className="flex items-center space-x-3.5 pt-3 sm:pt-0 lg:px-3">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#082A63] text-white flex items-center justify-center text-lg shrink-0 shadow-sm">
                  <FaBookOpen />
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-sm sm:text-[14px] text-[#082A63] leading-snug">
                    Modern Learning
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#5D6B82] font-medium mt-0.5">
                    Smart Classrooms & Digital Tools
                  </p>
                </div>
              </div>

              {/* Pillar 3: Co-curricular Growth */}
              <div className="flex items-center space-x-3.5 pt-3 sm:pt-0 lg:px-3">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#082A63] text-white flex items-center justify-center text-lg shrink-0 shadow-sm">
                  <FaUsers />
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-sm sm:text-[14px] text-[#082A63] leading-snug">
                    Co-curricular Growth
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#5D6B82] font-medium mt-0.5">
                    Sports, Arts & Life Skills
                  </p>
                </div>
              </div>

              {/* Pillar 4: Overall Development */}
              <div className="flex items-center space-x-3.5 pt-3 sm:pt-0 lg:px-3">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#082A63] text-white flex items-center justify-center text-lg shrink-0 shadow-sm">
                  <FaTrophy />
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-sm sm:text-[14px] text-[#082A63] leading-snug">
                    Overall Development
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#5D6B82] font-medium mt-0.5">
                    Confident & Responsible Citizens
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Statistics Counter Row */}
      <section className="py-8 sm:py-12 bg-white">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center sm:text-left">
            {/* Stat 1 */}
            <div className="flex items-center justify-center sm:justify-start space-x-3">
              <FaUsers className="text-3xl text-[#082A63] shrink-0" />
              <div>
                <div className="text-2xl sm:text-3xl font-black font-heading text-[#082A63]">1200+</div>
                <div className="text-xs font-semibold text-[#5D6B82]">Students</div>
              </div>
            </div>

            {/* Stat 2 */}
            <div className="flex items-center justify-center sm:justify-start space-x-3">
              <FaChalkboardTeacher className="text-3xl text-[#082A63] shrink-0" />
              <div>
                <div className="text-2xl sm:text-3xl font-black font-heading text-[#082A63]">80+</div>
                <div className="text-xs font-semibold text-[#5D6B82]">Qualified Teachers</div>
              </div>
            </div>

            {/* Stat 3 */}
            <div className="flex items-center justify-center sm:justify-start space-x-3">
              <FaTrophy className="text-3xl text-[#082A63] shrink-0" />
              <div>
                <div className="text-2xl sm:text-3xl font-black font-heading text-[#082A63]">15+</div>
                <div className="text-xs font-semibold text-[#5D6B82]">Awards Every Year</div>
              </div>
            </div>

            {/* Stat 4 */}
            <div className="flex items-center justify-center sm:justify-start space-x-3">
              <FaSchool className="text-3xl text-[#082A63] shrink-0" />
              <div>
                <div className="text-2xl sm:text-3xl font-black font-heading text-[#082A63]">1</div>
                <div className="text-xs font-semibold text-[#5D6B82]">Trusted School</div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default EditorialHero;

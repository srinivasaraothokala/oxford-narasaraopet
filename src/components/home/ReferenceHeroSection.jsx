import React from 'react';
import { Link } from 'react-router-dom';
import { FaGraduationCap, FaBookOpen, FaUsers, FaTrophy, FaChalkboardTeacher, FaSchool, FaArrowRight, FaShieldAlt } from 'react-icons/fa';
import { FiBook, FiCheckCircle } from 'react-icons/fi';
import Container from '../Container';
import { ROUTE_PATHS } from '../../routes/routePaths';
import { SCHOOL_INFO } from '../../data/homeData';

export const ReferenceHeroSection = () => {
  return (
    <div className="relative bg-[#F8FAFC] font-body overflow-hidden">
      {/* 1. Main Hero Content */}
      <section className="pt-8 sm:pt-12 pb-16 sm:pb-24 bg-white relative">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Headline, Subtitle, Description, CTA */}
            <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
              {/* Main Headline */}
              <div className="relative inline-block">
                <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black font-heading text-[#0B2545] tracking-tight leading-[1.12]">
                  Learn Today, <br />
                  Lead Tomorrow
                </h1>
                {/* Elegant Curved Accent Underline */}
                <svg
                  className="w-40 sm:w-48 h-3.5 text-[#0B2545] mt-1.5 mx-auto lg:mx-0"
                  viewBox="0 0 180 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3 10C50 2 130 2 177 10"
                    stroke="#0B2545"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* Subtitle with vertical dividers */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs sm:text-sm font-bold text-[#0B2545]">
                <span>Quality Education</span>
                <span className="text-slate-300 font-normal">|</span>
                <span>Strong Values</span>
                <span className="text-slate-300 font-normal">|</span>
                <span>Bright Future</span>
              </div>

              {/* Description */}
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
                Oxford Schoole, Narasaropet provides a nurturing and inspiring environment where every child learns, grows and succeeds.
              </p>

              {/* CTA Button */}
              <div className="pt-2 flex justify-center lg:justify-start">
                <Link to={ROUTE_PATHS.ABOUT}>
                  <button className="bg-[#0B2545] hover:bg-[#07192F] text-white font-bold px-7 py-3 rounded-full transition-all flex items-center space-x-2 text-sm sm:text-base cursor-pointer shadow-md hover:shadow-lg">
                    <FiBook className="text-lg" />
                    <span>About Our School</span>
                    <FaArrowRight className="text-xs ml-1" />
                  </button>
                </Link>
              </div>
            </div>

            {/* Right Column: Hero Photo of Students & Building */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-xl bg-slate-100 max-w-2xl mx-auto">
                <img
                  src="/images/hero-students.jpg"
                  alt="Oxford Schoole Narasaropet Students in School Uniform"
                  className="w-full h-[360px] sm:h-[430px] object-cover object-top"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1000&q=80';
                  }}
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Floating Overlapping 4-Pillar Card */}
      <section className="-mt-10 sm:-mt-14 relative z-20">
        <Container>
          <div className="bg-white rounded-3xl p-5 sm:p-7 shadow-xl border border-slate-100">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 divide-y sm:divide-y-0 lg:divide-x divide-slate-100">
              {/* Pillar 1: Academic Excellence */}
              <div className="flex items-center space-x-3.5 pt-3 sm:pt-0 lg:px-3 first:pt-0 first:pl-0">
                <div className="w-12 h-12 rounded-full bg-[#0B2545] text-white flex items-center justify-center text-lg shrink-0 shadow-md">
                  <FaGraduationCap />
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-sm sm:text-[15px] text-[#0B2545] leading-snug">
                    Academic Excellence
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Build a Strong Foundation
                  </p>
                </div>
              </div>

              {/* Pillar 2: Modern Learning */}
              <div className="flex items-center space-x-3.5 pt-3 sm:pt-0 lg:px-3">
                <div className="w-12 h-12 rounded-full bg-[#0B2545] text-white flex items-center justify-center text-lg shrink-0 shadow-md">
                  <FaBookOpen />
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-sm sm:text-[15px] text-[#0B2545] leading-snug">
                    Modern Learning
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Smart Classrooms & Digital Tools
                  </p>
                </div>
              </div>

              {/* Pillar 3: Co-curricular Growth */}
              <div className="flex items-center space-x-3.5 pt-3 sm:pt-0 lg:px-3">
                <div className="w-12 h-12 rounded-full bg-[#0B2545] text-white flex items-center justify-center text-lg shrink-0 shadow-md">
                  <FaUsers />
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-sm sm:text-[15px] text-[#0B2545] leading-snug">
                    Co-curricular Growth
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Sports, Arts & Life Skills
                  </p>
                </div>
              </div>

              {/* Pillar 4: Overall Development */}
              <div className="flex items-center space-x-3.5 pt-3 sm:pt-0 lg:px-3">
                <div className="w-12 h-12 rounded-full bg-[#0B2545] text-white flex items-center justify-center text-lg shrink-0 shadow-md">
                  <FaTrophy />
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-sm sm:text-[15px] text-[#0B2545] leading-snug">
                    Overall Development
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Confident & Responsible Citizens
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Stats Counter Row */}
      <section className="py-10 sm:py-14 bg-[#F8FAFC]">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center sm:text-left">
            {/* Stat 1 */}
            <div className="flex items-center justify-center sm:justify-start space-x-3">
              <FaUsers className="text-3xl text-[#0B2545] shrink-0" />
              <div>
                <div className="text-2xl sm:text-3xl font-black font-heading text-[#0B2545]">1200+</div>
                <div className="text-xs font-bold text-slate-600">Students</div>
              </div>
            </div>

            {/* Stat 2 */}
            <div className="flex items-center justify-center sm:justify-start space-x-3">
              <FaChalkboardTeacher className="text-3xl text-[#0B2545] shrink-0" />
              <div>
                <div className="text-2xl sm:text-3xl font-black font-heading text-[#0B2545]">80+</div>
                <div className="text-xs font-bold text-slate-600">Qualified Teachers</div>
              </div>
            </div>

            {/* Stat 3 */}
            <div className="flex items-center justify-center sm:justify-start space-x-3">
              <FaTrophy className="text-3xl text-[#0B2545] shrink-0" />
              <div>
                <div className="text-2xl sm:text-3xl font-black font-heading text-[#0B2545]">15+</div>
                <div className="text-xs font-bold text-slate-600">Awards Every Year</div>
              </div>
            </div>

            {/* Stat 4 */}
            <div className="flex items-center justify-center sm:justify-start space-x-3">
              <FaSchool className="text-3xl text-[#0B2545] shrink-0" />
              <div>
                <div className="text-2xl sm:text-3xl font-black font-heading text-[#0B2545]">1</div>
                <div className="text-xs font-bold text-slate-600">Trusted School</div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default ReferenceHeroSection;

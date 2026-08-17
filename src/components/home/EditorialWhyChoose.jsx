import React from 'react';
import { FaGraduationCap, FaChalkboardTeacher, FaBuilding, FaHeartbeat } from 'react-icons/fa';
import Container from '../Container';

export const EditorialWhyChoose = () => {
  const reasons = [
    {
      icon: FaGraduationCap,
      title: 'Academic Excellence',
      desc: 'Rigorous curriculum integrating State Board and CBSE standards with structured IIT/NEET foundational coaching from early grades.',
    },
    {
      icon: FaChalkboardTeacher,
      title: 'Experienced Faculty',
      desc: 'Dedicated, highly qualified subject specialists who focus on conceptual clarity, active mentorship, and student progress tracking.',
    },
    {
      icon: FaBuilding,
      title: 'Modern Infrastructure',
      desc: 'Digital smart boards, fully equipped composite science & computer labs, hygienic facilities, and spacious learning environments.',
    },
    {
      icon: FaHeartbeat,
      title: 'Holistic Development',
      desc: 'Balanced education encompassing athletic training, cultural arts, public speaking, yoga, and ethical character building.',
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#F5F9FF] font-body border-y border-slate-100">
      <Container>
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <span className="text-[11px] sm:text-xs font-black tracking-widest uppercase text-[#0B4EA2]">
            Excellence & Distinction
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#082A63] tracking-tight">
            Why Choose Oxford School?
          </h2>
          <p className="text-sm sm:text-base text-[#5D6B82] pt-1">
            More than education — we build confidence, character and lifelong learning.
          </p>
        </div>

        {/* 4 Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-white p-7 rounded-2xl border border-slate-200/80 shadow-2xs hover:shadow-md hover:border-[#082A63]/30 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#F5F9FF] border border-[#1769D1]/20 text-[#082A63] flex items-center justify-center text-xl mb-5">
                    <Icon />
                  </div>
                  <h3 className="font-heading font-extrabold text-lg text-[#082A63] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#5D6B82] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default EditorialWhyChoose;

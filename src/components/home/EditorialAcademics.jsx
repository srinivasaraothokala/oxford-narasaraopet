import React from 'react';
import { Link } from 'react-router-dom';
import { FaGraduationCap, FaArrowRight } from 'react-icons/fa';
import Container from '../Container';
import { ROUTE_PATHS } from '../../routes/routePaths';

export const EditorialAcademics = () => {
  const academicWings = [
    {
      title: 'Primary Education',
      grade: 'Nursery to Class 5',
      desc: 'Play-way foundational learning, phonetic mastery, mental arithmetic, and creative storytelling that builds joyful curiosity.',
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=700&q=80',
    },
    {
      title: 'Middle School',
      grade: 'Class 6 to Class 8',
      desc: 'Conceptual science inquiry, mathematics application, English communicative fluency, and introduction to competitive problem solving.',
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=700&q=80',
    },
    {
      title: 'Secondary & Foundation',
      grade: 'Class 9 & Class 10',
      desc: 'Rigorous board examination preparation combined with our specialized IIT-JEE & NEET Foundation Super 30 coaching curriculum.',
      image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=700&q=80',
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-white font-body">
      <Container>
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <span className="text-[11px] sm:text-xs font-black tracking-widest uppercase text-[#0B4EA2]">
            Academic Pathways
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#082A63] tracking-tight">
            Education That Builds Strong Foundations
          </h2>
          <p className="text-sm sm:text-base text-[#5D6B82] pt-1">
            Curated academic programs tailored to foster intellectual curiosity and competitive excellence.
          </p>
        </div>

        {/* 3 Academic Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {academicWings.map((wing, idx) => (
            <div
              key={idx}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col"
            >
              {/* Photo */}
              <div className="h-48 sm:h-52 overflow-hidden bg-slate-100 relative">
                <img
                  src={wing.image}
                  alt={wing.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-[#082A63] text-white text-[11px] font-bold px-3 py-1 rounded-md shadow-xs">
                  {wing.grade}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="font-heading font-extrabold text-xl text-[#082A63] mb-2">
                    {wing.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5D6B82] leading-relaxed">
                    {wing.desc}
                  </p>
                </div>

                <Link
                  to={ROUTE_PATHS.INFRASTRUCTURE}
                  className="inline-flex items-center space-x-2 text-xs font-bold text-[#082A63] group-hover:text-[#0B4EA2] transition-colors"
                >
                  <span>Explore Curriculum</span>
                  <FaArrowRight className="text-[10px]" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default EditorialAcademics;

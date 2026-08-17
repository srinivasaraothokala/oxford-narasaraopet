import React from 'react';
import { Link } from 'react-router-dom';
import { FaLaptopCode, FaFlask, FaBook, FaBasketballBall, FaBus, FaDesktop } from 'react-icons/fa';
import Container from '../Container';
import { ROUTE_PATHS } from '../../routes/routePaths';

export const EditorialFacilities = () => {
  const facilities = [
    {
      title: 'Smart Digital Classrooms',
      desc: 'Interactive 4K smart boards, digital audio-visual modules, and multimedia lessons.',
      image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=700&q=80',
    },
    {
      title: 'Composite Science Labs',
      desc: 'Hands-on physics, chemistry, and biology demonstration stations following safety standards.',
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=700&q=80',
    },
    {
      title: 'Well-Stocked Library',
      desc: 'Thousands of reference books, encyclopedia sets, fiction, magazines, and reading corners.',
      image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=700&q=80',
    },
    {
      title: 'Computer & Coding Lab',
      desc: 'High-speed computer stations with guided lessons in algorithms, Python, and digital literacy.',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=700&q=80',
    },
    {
      title: 'Sports & Athletics Arena',
      desc: 'Spacious playground for cricket, volleyball, badminton, karate, and daily physical education.',
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=700&q=80',
    },
    {
      title: 'GPS-Tracked Safe Transport',
      desc: 'Fleet of school buses covering Narasaraopet town and surrounding Palnadu rural mandals.',
      image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=700&q=80',
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#F5F9FF] font-body border-t border-slate-100">
      <Container>
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <span className="text-[11px] sm:text-xs font-black tracking-widest uppercase text-[#0B4EA2]">
            Campus Infrastructure
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#082A63] tracking-tight">
            Designed for Learning. Built for Growth.
          </h2>
          <p className="text-sm sm:text-base text-[#5D6B82] pt-1">
            World-class physical and digital amenities created to empower every student's learning journey.
          </p>
        </div>

        {/* Facilities Grid with Visual Rhythm */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {facilities.map((fac, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div className="h-44 sm:h-48 overflow-hidden bg-slate-100 relative">
                <img
                  src={fac.image}
                  alt={fac.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="font-heading font-extrabold text-base sm:text-lg text-[#082A63] mb-1.5">
                  {fac.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#5D6B82] leading-relaxed">
                  {fac.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default EditorialFacilities;

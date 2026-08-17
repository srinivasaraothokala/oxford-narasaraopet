import React from 'react';
import { Link } from 'react-router-dom';
import { FaGraduationCap, FaAward, FaComments, FaArrowRight } from 'react-icons/fa';
import { FiCheck } from 'react-icons/fi';
import Container from '../Container';
import { ROUTE_PATHS } from '../../routes/routePaths';

export const SimplePillars = () => {
  const pillars = [
    {
      title: 'State & CBSE Board Excellence',
      subtitle: 'Class 1 to 10 Curriculum',
      icon: FaGraduationCap,
      accent: 'border-blue-500 text-blue-600',
      badgeBg: 'bg-blue-100 text-blue-800',
      desc: 'Deep conceptual understanding through NCERT & SCERT frameworks, eliminating rote learning.',
      points: [
        '100% Board syllabus coverage with diagnostic tests',
        'Interactive 4K smartboard digital audio-visual lessons',
        'Consistent 10.0 / 10.0 GPA district top scorers',
        'Special remedial study hours for individual care'
      ],
      link: ROUTE_PATHS.INFRASTRUCTURE
    },
    {
      title: 'IIT-JEE & NEET Foundation',
      subtitle: 'Class 6 to 10 Super 30 Batches',
      icon: FaAward,
      accent: 'border-amber-500 text-amber-600',
      badgeBg: 'bg-amber-100 text-amber-800',
      desc: 'Early competitive grooming in Physics, Chemistry, Speed Mathematics, and Biology.',
      points: [
        'Specialized study materials authored by expert faculty',
        'Weekly All-Andhra ranking OMR practice tests',
        'National Science & Math Olympiad preparation',
        'Over 1,200+ competitive selections in state exams'
      ],
      link: ROUTE_PATHS.ADMISSIONS
    },
    {
      title: 'Oxford Kids & Spoken English',
      subtitle: 'Playgroup to Kindergarten & Speech Lab',
      icon: FaComments,
      accent: 'border-emerald-500 text-emerald-600',
      badgeBg: 'bg-emerald-100 text-emerald-800',
      desc: 'Nurturing curiosity through Montessori activity kits and daily spoken English conversational fluency.',
      points: [
        'Dedicated Kota Bazar pre-primary play campus',
        'Safe soft-play arena with colorful sensory toys',
        'Elocution, debates & cursive handwriting coaching',
        'Safe van pick-and-drop service with care assistants'
      ],
      link: ROUTE_PATHS.ABOUT
    }
  ];

  return (
    <section className="py-12 sm:py-16 bg-[#F8FAFC] border-b border-slate-200 font-body">
      <Container>
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <span className="inline-block px-3 py-1 bg-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider rounded">
            Our Academic Pillars
          </span>
          <h2 className="text-2xl sm:text-4xl font-black font-heading tracking-tight text-slate-900">
            Why Parents Choose Oxford Narasaraopet
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Our structured three-pillar model ensures complete academic success, competitive exam readiness, and strong moral character.
          </p>
        </div>

        {/* 3 Pillars Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-xl p-6 sm:p-7 border border-slate-200 shadow-xs flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center text-xl ${p.accent}`}>
                      <Icon />
                    </div>
                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded ${p.badgeBg}`}>
                      {p.subtitle}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-heading font-extrabold text-lg text-slate-900 mb-1">
                      {p.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-2 border-t border-slate-100 text-xs text-slate-700">
                    {p.points.map((pt, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <FiCheck className="text-emerald-600 mt-0.5 shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 mt-4 border-t border-slate-100">
                  <Link
                    to={p.link}
                    className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#0F2C59] hover:text-emerald-600 transition-colors"
                  >
                    <span>Learn more about curriculum</span>
                    <FaArrowRight className="text-[10px]" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default SimplePillars;

import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaAtom, FaBrain } from 'react-icons/fa';
import Container from '../Container';
import { COMPETITIVE_FOUNDATION_DATA } from '../../data/homeData';

export const CompetitiveFoundationSection = () => {
  return (
    <section className="py-14 sm:py-18 bg-primary text-white relative overflow-hidden border-b border-slate-800 font-body">
      <Container className="relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <span className="inline-block px-4 py-1.5 rounded-lg bg-slate-800 text-gold font-bold text-xs uppercase tracking-wider border border-slate-700">
            Integrated Competitive Prep
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading leading-tight">
            {COMPETITIVE_FOUNDATION_DATA.title}
          </h2>
          <p className="text-slate-200 text-base sm:text-lg font-body leading-relaxed">
            {COMPETITIVE_FOUNDATION_DATA.subtitle}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            {COMPETITIVE_FOUNDATION_DATA.badges.map((badge, idx) => (
              <span key={idx} className="bg-emerald-700 text-white font-bold px-4 py-2 rounded-lg text-xs shadow-xs border border-emerald-600">
                {badge}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default CompetitiveFoundationSection;

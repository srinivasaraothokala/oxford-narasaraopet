import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGraduationCap, FaAward, FaComments, FaCheckCircle, FaStar, FaLightbulb, FaShieldAlt } from 'react-icons/fa';
import { EDUCATION_TRIANGLE_PILLARS } from '../../data/homeData';
import Container from '../Container';

export const EducationTriangleVisualizer = () => {
  const [activePillarIndex, setActivePillarIndex] = useState(0);

  const pillars = EDUCATION_TRIANGLE_PILLARS;
  const currentPillar = pillars[activePillarIndex];

  const pillarIcons = [FaGraduationCap, FaAward, FaComments];

  return (
    <section className="py-14 sm:py-20 bg-white relative overflow-hidden font-body border-t border-slate-200">
      <Container className="relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-800 font-bold text-xs uppercase tracking-wider">
            <FaStar className="text-amber-500 text-xs" />
            <span>The Oxford Advantage</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading tracking-tight text-slate-900">
            Oxford’s Education Triangle
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Our proven pedagogical framework integrates syllabus mastery, competitive entrance foundation, and communicative confidence into a cohesive curriculum.
          </p>
        </div>

        {/* 3 Interactive Pillar Selector Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {pillars.map((p, idx) => {
            const IconComponent = pillarIcons[idx];
            const isActive = activePillarIndex === idx;

            return (
              <button
                key={p.id}
                onClick={() => setActivePillarIndex(idx)}
                className={`text-left p-5 sm:p-6 rounded-xl transition-colors relative border cursor-pointer ${
                  isActive
                    ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200 shadow-xs'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-md uppercase ${
                      isActive ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    Pillar {p.number}
                  </span>
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center text-base ${
                      isActive ? 'bg-slate-800 text-emerald-400' : 'bg-white text-slate-700 border border-slate-200'
                    }`}
                  >
                    <IconComponent />
                  </div>
                </div>

                <h3 className="font-heading font-extrabold text-base mb-1">{p.title}</h3>
                <p className={`text-xs line-clamp-2 ${isActive ? 'text-slate-300' : 'text-slate-500'}`}>
                  {p.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Pillar Detailed Feature Breakdown */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPillar.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="bg-slate-900 text-white rounded-2xl p-6 sm:p-10 shadow-sm border border-slate-800 relative overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-slate-800 text-emerald-300 text-xs font-bold border border-slate-700">
                  <FaLightbulb className="text-amber-400" />
                  <span>Comprehensive Pillar Details</span>
                </div>

                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black font-heading tracking-tight text-white">
                  {currentPillar.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-body">
                  {currentPillar.desc}
                </p>

                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">
                    Key Implementations at Oxford:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {currentPillar.points.map((pt, i) => (
                      <div
                        key={i}
                        className="flex items-start space-x-2.5 bg-white/5 p-3 rounded-xl border border-white/10 text-xs sm:text-sm text-slate-200"
                      >
                        <FaCheckCircle className="text-emerald-400 mt-0.5 text-base shrink-0" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Graphic Side */}
              <div className="lg:col-span-5 bg-white/5 rounded-2xl p-6 border border-white/10 space-y-4">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500 text-white flex items-center justify-center text-2xl shadow-lg">
                    {activePillarIndex === 0 ? (
                      <FaGraduationCap />
                    ) : activePillarIndex === 1 ? (
                      <FaAward />
                    ) : (
                      <FaComments />
                    )}
                  </div>
                  <div>
                    <h4 className="font-heading font-black text-white text-base">
                      {currentPillar.subtitle}
                    </h4>
                    <span className="text-xs text-emerald-400 font-bold">Standard of Excellence</span>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  Every student at Oxford Narasaraopet participates in this structured methodology, ensuring holistic growth from kindergarten right through 10th grade board examinations.
                </p>

                <div className="p-4 rounded-xl bg-emerald-900/30 border border-emerald-500/30 text-xs text-emerald-200 flex items-start space-x-2">
                  <FaCheckCircle className="text-emerald-400 mt-0.5 shrink-0" />
                  <span><strong>Result Outcome:</strong> 98.4% Distinction in SSC Board exams and consistent top state rankers in IIT foundation olympiads.</span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
};

export default EducationTriangleVisualizer;

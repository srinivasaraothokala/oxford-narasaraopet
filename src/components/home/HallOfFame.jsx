import React from 'react';
import { motion } from 'framer-motion';
import { FaTrophy, FaStar, FaQuoteLeft, FaGraduationCap } from 'react-icons/fa';
import { HALL_OF_FAME_TOPPERS } from '../../data/homeData';
import Container from '../Container';

export const HallOfFame = () => {
  return (
    <section className="py-16 sm:py-24 bg-white relative overflow-hidden font-body">
      <Container>
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 font-extrabold text-xs uppercase tracking-wider">
            <FaTrophy className="text-amber-500" />
            <span>Oxford Hall of Fame</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading tracking-tight text-slate-900">
            Celebrating Our State Rankers & Toppers
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Consistently producing Palnadu district top scores in SSC Board Exams, National Science Olympiads (NSO), and competitive IIT/NEET foundation tests.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {HALL_OF_FAME_TOPPERS.map((topper, idx) => (
            <motion.div
              key={topper.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-slate-50 rounded-3xl overflow-hidden shadow-md border border-slate-200 flex flex-col justify-between group hover:border-amber-400 transition-all duration-300"
            >
              <div>
                {/* Photo & Badge */}
                <div className="relative h-56 bg-slate-900 overflow-hidden">
                  <img
                    src={topper.image}
                    alt={topper.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />

                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-amber-500 text-slate-950 font-black text-[10px] uppercase tracking-wider shadow-md">
                    {topper.tag}
                  </span>

                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <h3 className="font-heading font-extrabold text-lg leading-tight">{topper.name}</h3>
                    <p className="text-xs text-amber-300 font-bold">{topper.exam}</p>
                  </div>
                </div>

                {/* Score & Quote */}
                <div className="p-5 space-y-3">
                  <div className="bg-amber-100/60 border border-amber-200/80 p-2.5 rounded-xl text-center">
                    <span className="text-xs font-black text-amber-900 uppercase block">Score Achieved:</span>
                    <span className="text-base font-black text-slate-900 font-heading">{topper.score}</span>
                  </div>

                  <p className="text-xs text-slate-600 italic leading-relaxed line-clamp-3">
                    "{topper.quote}"
                  </p>
                </div>
              </div>

              {/* Campus Footer */}
              <div className="p-4 bg-white border-t border-slate-200 text-[11px] text-slate-500 font-semibold flex items-center justify-between">
                <span className="flex items-center space-x-1">
                  <FaStar className="text-amber-500 text-[10px]" />
                  <span>{topper.campus.split(' ')[0]} {topper.campus.split(' ')[1]}</span>
                </span>
                <span className="text-emerald-600 font-bold">Verified</span>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default HallOfFame;

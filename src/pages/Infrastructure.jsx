import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaBook, FaChalkboardTeacher, FaLanguage, FaAward, FaTrophy, FaPaintBrush, FaHeart, FaBus, FaVideo, FaTint, FaCheckCircle 
} from 'react-icons/fa';
import Container from '../components/Container';
import SectionTitle from '../components/SectionTitle';
import { 
  ACADEMICS_DATA, 
  MODERN_LEARNING_DATA, 
  SPORTS_DATA, 
  ARTS_DATA, 
  EXTRA_CURRICULAR_DATA, 
  PARENT_FACILITIES_DATA 
} from '../data/homeData';

export const Infrastructure = () => {
  return (
    <div className="font-body">
      <section className="bg-[#0B2545] text-white py-12 sm:py-16 relative overflow-hidden border-b border-slate-700">
        <Container>
          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 text-xs font-bold text-emerald-300 uppercase tracking-wider bg-white/10 rounded mb-3">
              Academics & Facilities
            </span>
            <h1 className="text-2xl sm:text-4xl font-black font-heading tracking-tight mb-2 text-white">
              Campus Facilities & Infrastructure
            </h1>
            <p className="text-base sm:text-lg text-white/80 font-body leading-relaxed">
              Explore State & CBSE board academics, IIT/NEET foundation labs, smart digital classrooms, and athletics facilities at Narasaraopet.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <Container>
          <SectionTitle
            badge="Academic Framework"
            title="State & CBSE Board Academics"
            subtitle="Robust academic foundation integrated with competitive orientation."
            align="center"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {ACADEMICS_DATA.map((item, idx) => {
              const icons = [FaBook, FaAward, FaLanguage, FaChalkboardTeacher];
              const IconComp = icons[idx % icons.length];
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={{ y: -6 }}
                  className="bg-cream rounded-2xl p-6 border border-amber-200/60 shadow-md flex flex-col justify-between group transition-all"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-primary text-gold flex items-center justify-center text-2xl mb-4 shadow-sm group-hover:bg-accent group-hover:text-white transition-colors">
                      <IconComp />
                    </div>
                    <h3 className="font-heading font-extrabold text-primary text-xl mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-text-secondary font-body leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20 bg-surface-secondary border-t border-slate-100">
        <Container>
          <SectionTitle
            badge="Future-Ready Learning"
            title="Modern Campus Facilities"
            subtitle="Interactive technology, science & computer laboratories, and activity centers."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {MODERN_LEARNING_DATA.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-100 flex flex-col group transition-all duration-200"
              >
                <div className="relative h-48 overflow-hidden bg-slate-900">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
                  <h3 className="absolute bottom-3 left-4 text-white font-heading font-extrabold text-xl">
                    {item.title}
                  </h3>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <p className="text-text-secondary text-xs sm:text-sm font-body leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <Container>
          <SectionTitle
            badge="Athletics & Physical Fitness"
            title="Sports Infrastructure"
            subtitle="Building endurance, teamwork, and athletic excellence."
            align="center"
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mt-12">
            {SPORTS_DATA.map((sport, idx) => (
              <motion.div
                key={sport.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                whileHover={{ y: -5 }}
                className="bg-surface-secondary rounded-2xl p-4 text-center border border-slate-100 shadow-sm flex flex-col items-center justify-center group hover:border-accent/50 transition-all"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary group-hover:bg-accent group-hover:text-white flex items-center justify-center text-lg mb-2 transition-colors">
                  <FaTrophy />
                </div>
                <h4 className="font-heading font-extrabold text-primary text-xs sm:text-sm leading-tight mb-1">
                  {sport.name}
                </h4>
                <span className="text-[10px] text-text-secondary font-medium">
                  {sport.category}
                </span>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20 bg-cream border-t border-amber-100">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold text-accent uppercase tracking-wider bg-white px-3.5 py-1 rounded-full border border-red-200 shadow-sm">
                Creative Arts
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-primary font-heading">
                Arts & Craft Workshops
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {ARTS_DATA.map((art) => (
                  <div key={art.name} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-1">
                    <div className="w-8 h-8 rounded-lg bg-red-100 text-accent flex items-center justify-center text-sm mb-2">
                      <FaPaintBrush />
                    </div>
                    <h4 className="font-heading font-extrabold text-primary text-base">{art.name}</h4>
                    <p className="text-xs text-text-secondary font-body">{art.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold text-accent uppercase tracking-wider bg-white px-3.5 py-1 rounded-full border border-red-200 shadow-sm">
                Mind & Body
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-primary font-heading">
                Extra Curricular Activities
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {EXTRA_CURRICULAR_DATA.map((activity) => (
                  <div key={activity.name} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-1 text-center flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-primary text-gold flex items-center justify-center text-lg mb-2">
                      <FaHeart />
                    </div>
                    <h4 className="font-heading font-extrabold text-primary text-base">{activity.name}</h4>
                    <p className="text-xs text-text-secondary font-body leading-relaxed">{activity.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <Container>
          <SectionTitle
            badge="Parent Safety Guarantee"
            title="Parent Facilities"
            subtitle="Prioritizing safety, security, and hygiene across our campus."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {PARENT_FACILITIES_DATA.map((pf) => {
              const icons = { bus: FaBus, cctv: FaVideo, water: FaTint };
              const IconComp = icons[pf.icon] || FaBus;
              return (
                <div key={pf.id} className="bg-surface-secondary rounded-3xl p-8 border border-slate-100 shadow-md text-center flex flex-col items-center">
                  <div className="w-16 h-16 rounded-2xl bg-primary text-gold flex items-center justify-center text-3xl mb-5 shadow-lg">
                    <IconComp />
                  </div>
                  <h3 className="font-heading font-extrabold text-primary text-xl mb-2">{pf.title}</h3>
                  <p className="text-xs sm:text-sm text-text-secondary font-body leading-relaxed">{pf.description}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-12 bg-primary text-white text-center">
        <Container>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4">
            <FaCheckCircle className="text-gold text-3xl shrink-0" />
            <p className="text-base sm:text-lg font-bold font-heading">
              Oxford Educational Institutions – Prakash Nagar, Narasaraopet, AP
            </p>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Infrastructure;

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaGraduationCap, 
  FaHeart, 
  FaStar, 
  FaShieldAlt, 
  FaChevronRight, 
  FaPhoneAlt,
  FaCheckCircle,
  FaUserTie,
  FaAward
} from 'react-icons/fa';
import { ROUTE_PATHS } from '../routes/routePaths';
import Container from '../components/Container';
import SectionTitle from '../components/SectionTitle';
import { FACULTY_DATA, SCHOOL_WINGS_DATA } from '../data/homeData';

export const About = () => {
  const highlightCards = [
    {
      title: 'Academic Rigor',
      desc: 'Comprehensive State Board & CBSE syllabus built on SCERT/NCERT mastery.',
      icon: FaGraduationCap,
      color: 'bg-blue-50 text-primary border-blue-200',
    },
    {
      title: 'IIT & NEET Foundation',
      desc: 'Special 4-year problem-solving & Olympiad foundation from Class 6 to 10.',
      icon: FaAward,
      color: 'bg-emerald-50 text-accent border-emerald-200',
    },
    {
      title: 'English Fluency & Drama',
      desc: 'Immersive English medium environment building public speaking & vocabulary.',
      icon: FaStar,
      color: 'bg-amber-50 text-amber-600 border-amber-200',
    },
    {
      title: 'Safe Multi-Campus Network',
      desc: '5 campuses across Palnadu with 24/7 CCTV surveillance & safe transport.',
      icon: FaShieldAlt,
      color: 'bg-purple-50 text-purple-700 border-purple-200',
    },
  ];

  return (
    <div className="font-body">
      {/* Hero Banner */}
      <section className="bg-[#0B2545] text-white py-12 sm:py-16 relative overflow-hidden border-b border-slate-700">
        <Container>
          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 text-xs font-bold text-emerald-300 uppercase tracking-wider bg-white/10 rounded mb-3">
              About Oxford Schoole
            </span>
            <h1 className="text-2xl sm:text-4xl font-black font-heading tracking-tight mb-2 text-white">
              Oxford Schoole, Narasaraopet
            </h1>
            <p className="text-base sm:text-lg text-white/80 font-body leading-relaxed">
              Pioneering academic excellence, early IIT/NEET foundation training, and Oxford Kids play-way learning across Palnadu District.
            </p>
          </div>
        </Container>
      </section>

      {/* Main Story & Philosophy */}
      <section className="py-16 sm:py-20 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 space-y-6"
            >
              <SectionTitle
                badge="Our Legacy"
                title="Pioneering Quality Education Since Decades"
                align="left"
                className="mb-4"
              />

              <p className="text-base text-slate-700 font-body leading-relaxed">
                Oxford Educational Institutions in Narasaraopet operates multiple specialized campuses under the Oxford Educational Society. Guided by the principles of the <strong>Oxford Education Triangle</strong>, we seamlessly blend core State Board and CBSE academics with competitive exam foundation (IIT/NEET) and English communicative fluency.
              </p>

              <p className="text-base text-slate-700 font-body leading-relaxed">
                Our institution operates 3 specialized wings: <strong>Oxford Kids</strong> (Play School & Pre-primary), <strong>Oxford Concept School</strong> (Class 1 to 10), and <strong>Oxford IIT/NEET Foundation Academy</strong> (Class 6 to 10).
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-6 relative"
            >
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100 relative">
                <img
                  src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80"
                  alt="Oxford Campus"
                  className="w-full h-[420px] sm:h-[480px] object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />

                <div className="absolute bottom-6 left-6 right-6 bg-white p-4 rounded-xl border border-slate-200 shadow-md flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-xl bg-accent text-white flex items-center justify-center text-2xl shadow-md shrink-0">
                    <FaCheckCircle />
                  </div>
                  <div>
                    <h4 className="font-heading font-extrabold text-primary text-base">5 Regional Campuses</h4>
                    <p className="text-xs text-text-secondary font-medium">Prakash Nagar, Ravipadu, Kota Bazar, Macherla & Gurajala</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* 4 Pillars Section */}
      <section className="py-16 sm:py-20 bg-cream border-t border-slate-100">
        <Container>
          <SectionTitle
            badge="Institutional Pillars"
            title="Pillars of Oxford Excellence"
            subtitle="Four core pillars guiding our educational philosophy and campus excellence."
            align="center"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {highlightCards.map((card, idx) => {
              const IconComp = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  whileHover={{ y: -6 }}
                  className="bg-white rounded-3xl p-6 shadow-md border border-slate-100 flex flex-col justify-between group transition-all"
                >
                  <div>
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-5 shadow-sm border ${card.color}`}>
                      <IconComp />
                    </div>
                    <h3 className="font-heading font-extrabold text-primary text-xl mb-3 flex items-center space-x-2">
                      <span className="text-accent text-base">✔</span>
                      <span>{card.title}</span>
                    </h3>
                    <p className="text-sm text-text-secondary font-body leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Faculty & Leadership Section */}
      <section className="py-16 sm:py-20 bg-white">
        <Container>
          <SectionTitle
            badge="Leadership & Faculty"
            title="Our Management & Deans"
            subtitle="Experienced educators inspiring rank-producing performance, competitive foundation, and toddler care."
            align="center"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {FACULTY_DATA.map((member, idx) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 flex flex-col justify-between group"
              >
                <div className="relative h-60 overflow-hidden bg-slate-900">
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80'; }}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 bg-accent text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase shadow-md">
                    {member.qualification}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="font-heading font-extrabold text-primary text-lg">{member.name}</h3>
                    <p className="text-xs font-bold text-accent uppercase tracking-wide mt-0.5 mb-1">{member.role}</p>
                    <span className="text-[11px] font-semibold text-amber-600 block mb-2">{member.experience}</span>
                    <p className="text-xs text-text-secondary font-body leading-relaxed">{member.bio}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 bg-primary text-white text-center relative overflow-hidden border-t border-slate-800">
        <Container className="relative z-10">
          <div className="max-w-3xl mx-auto space-y-6">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-amber font-bold text-xs uppercase tracking-wider border border-white/20">
              Join Oxford Family
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading leading-tight">
              Admissions Open for Academic Year 2026-27
            </h2>
            <p className="text-white/85 text-base sm:text-lg font-body leading-relaxed">
              Enroll your child today at Oxford Educational Institutions, Narasaraopet. Contact our Prakash Nagar admission desk.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link to={ROUTE_PATHS.ADMISSIONS}>
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="bg-accent hover:bg-accent-dark text-white font-extrabold px-8 py-3.5 rounded-full shadow-lg transition-all flex items-center space-x-2 text-base cursor-pointer"
                >
                  <span>Apply for Admission</span>
                  <FaChevronRight />
                </motion.button>
              </Link>

              <Link to={ROUTE_PATHS.CONTACT}>
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="border-2 border-white/40 hover:border-white bg-white/10 text-white font-extrabold px-8 py-3.5 rounded-full transition-all flex items-center space-x-2 text-base cursor-pointer"
                >
                  <span>Contact Us</span>
                  <FaPhoneAlt className="text-xs" />
                </motion.button>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default About;

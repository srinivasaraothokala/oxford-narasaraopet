import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaCheckCircle, FaChevronRight } from 'react-icons/fa';
import Container from '../Container';
import SectionTitle from '../SectionTitle';
import { ABOUT_PREVIEW_DATA } from '../../data/homeData';
import { ROUTE_PATHS } from '../../routes/routePaths';

export const AboutPreviewSection = () => {
  return (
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
              badge="About Oxford Institutions"
              title={ABOUT_PREVIEW_DATA.subheading}
              align="left"
              className="mb-4"
            />

            <p className="text-base text-slate-700 font-body leading-relaxed">
              {ABOUT_PREVIEW_DATA.description}
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              {ABOUT_PREVIEW_DATA.stats.map((stat, idx) => (
                <div key={idx} className="bg-surface-secondary p-4 rounded-xl border border-slate-100">
                  <span className="block text-xs font-bold text-accent uppercase tracking-wider">{stat.label}</span>
                  <span className="font-heading font-black text-primary text-lg sm:text-xl">{stat.value}</span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link to={ROUTE_PATHS.ABOUT}>
                <button className="bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-full text-sm transition-all flex items-center space-x-2 cursor-pointer shadow-md">
                  <span>Discover More About Us</span>
                  <FaChevronRight className="text-xs" />
                </button>
              </Link>
            </div>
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
                src={ABOUT_PREVIEW_DATA.image}
                alt="Oxford Campus Students"
                className="w-full h-[400px] sm:h-[460px] object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 bg-white p-4 rounded-xl border border-slate-200 shadow-md flex items-center space-x-3">
                <div className="w-12 h-12 rounded-xl bg-accent text-white flex items-center justify-center text-2xl shadow-md shrink-0">
                  <FaCheckCircle />
                </div>
                <div>
                  <h4 className="font-heading font-extrabold text-primary text-base">Oxford Education Triangle</h4>
                  <p className="text-xs text-text-secondary font-medium">State Board, CBSE & IIT/NEET Foundation</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default AboutPreviewSection;

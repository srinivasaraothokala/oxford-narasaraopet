import React from 'react';
import { motion } from 'framer-motion';
import { FaRunning, FaHeart, FaAward, FaCompass } from 'react-icons/fa';
import Container from '../Container';
import SectionTitle from '../SectionTitle';
import { HOLISTIC_DEVELOPMENT_DATA } from '../../data/homeData';

export const HolisticDevelopmentSection = () => {
  const icons = [FaRunning, FaHeart, FaAward, FaCompass];

  return (
    <section className="py-16 sm:py-20 bg-cream border-t border-amber-100">
      <Container>
        <SectionTitle
          badge="Beyond Academics"
          title="Holistic Student Development"
          subtitle="Nurturing body, mind, and character through sports, values, and leadership."
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {HOLISTIC_DEVELOPMENT_DATA.map((item, idx) => {
            const IconComp = icons[idx % icons.length];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className="bg-white rounded-3xl p-6 shadow-md border border-slate-100 flex flex-col justify-between"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-primary text-gold flex items-center justify-center text-2xl mb-5 shadow-sm">
                    <IconComp />
                  </div>
                  <h3 className="font-heading font-extrabold text-primary text-xl mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-text-secondary font-body leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default HolisticDevelopmentSection;

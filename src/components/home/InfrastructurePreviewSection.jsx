import React from 'react';
import { motion } from 'framer-motion';
import Container from '../Container';
import SectionTitle from '../SectionTitle';
import { MODERN_LEARNING_DATA } from '../../data/homeData';

export const InfrastructurePreviewSection = () => {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <Container>
        <SectionTitle
          badge="Infrastructure"
          title="World-Class Campus Facilities"
          subtitle="Modern classrooms, science laboratories, computer workstations, and activity centers."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {MODERN_LEARNING_DATA.slice(0, 3).map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-100 flex flex-col group"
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
  );
};

export default InfrastructurePreviewSection;

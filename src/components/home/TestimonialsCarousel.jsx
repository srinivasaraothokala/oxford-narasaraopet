import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar, FaQuoteLeft, FaChevronLeft, FaChevronRight, FaCheckCircle, FaUserCheck } from 'react-icons/fa';
import { TESTIMONIALS_DATA } from '../../data/homeData';
import Container from '../Container';

export const TestimonialsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  const activeReview = TESTIMONIALS_DATA[currentIndex];

  return (
    <section className="py-14 sm:py-20 bg-slate-50 relative overflow-hidden font-body border-t border-slate-200">
      <Container className="relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-lg bg-amber-100 border border-amber-300 text-amber-900 font-bold text-xs uppercase tracking-wider">
            <FaStar className="text-amber-600" />
            <span>Parent & Community Trust</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading tracking-tight text-slate-900">
            What Narasaraopet Parents Say
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Hear from families across Palnadu whose children have blossomed academically and personally at Oxford Educational Institutions.
          </p>
        </div>

        {/* Featured Testimonial Box */}
        <div className="max-w-4xl mx-auto bg-slate-900 text-white rounded-2xl p-8 sm:p-12 shadow-sm border border-slate-800 relative">
          <FaQuoteLeft className="text-4xl sm:text-5xl text-emerald-500/30 absolute top-6 left-6 pointer-events-none" />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeReview.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
              className="space-y-6 relative z-10"
            >
              {/* Rating */}
              <div className="flex items-center space-x-1 text-amber-400 text-sm">
                {[...Array(activeReview.rating)].map((_, i) => (
                  <FaStar key={i} />
                ))}
                <span className="text-xs text-slate-400 font-semibold ml-2">
                  5.0 Verified Review
                </span>
              </div>

              <p className="text-base sm:text-xl text-slate-200 font-body leading-relaxed italic">
                "{activeReview.comment}"
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/10">
                <div>
                  <h4 className="font-heading font-extrabold text-lg text-white">
                    {activeReview.parentName}
                  </h4>
                  <p className="text-xs text-emerald-400 font-semibold">{activeReview.relation}</p>
                  <p className="text-[11px] text-slate-400">{activeReview.profession}</p>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="px-3 py-1 rounded-full bg-white/10 border border-white/10 text-xs text-amber-300 font-bold flex items-center space-x-1.5">
                    <FaCheckCircle className="text-emerald-400 text-xs" />
                    <span>{activeReview.campus}</span>
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-end space-x-3 mt-6 pt-4 border-t border-white/10">
            <button
              onClick={prevTestimonial}
              aria-label="Previous Testimonial"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-emerald-600 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <FaChevronLeft className="text-sm" />
            </button>
            <span className="text-xs text-slate-400 font-semibold">
              {currentIndex + 1} / {TESTIMONIALS_DATA.length}
            </span>
            <button
              onClick={nextTestimonial}
              aria-label="Next Testimonial"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-emerald-600 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <FaChevronRight className="text-sm" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default TestimonialsCarousel;

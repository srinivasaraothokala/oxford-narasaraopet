import React from 'react';
import { FiCheckCircle, FiAward, FiShield } from 'react-icons/fi';
import { MARQUEE_ACHIEVEMENTS, MARQUEE_PARTNERS } from '../../data/homeData';

export const TechMarquee = ({ variant = 'full' }) => {
  return (
    <div className="w-full overflow-hidden bg-[#0A192F] text-white py-3 border-y border-white/10 relative select-none">
      {/* Edge gradient overlays */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#0A192F] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#0A192F] to-transparent z-10 pointer-events-none" />

      {/* Row 1: Key Highlights & Accreditations */}
      <div className="animate-marquee-left flex items-center space-x-6 whitespace-nowrap">
        {[...MARQUEE_ACHIEVEMENTS, ...MARQUEE_ACHIEVEMENTS].map((item, idx) => (
          <div
            key={idx}
            className="flex items-center space-x-2 bg-white/5 hover:bg-white/10 px-4 py-1.5 rounded-full border border-white/10 text-xs sm:text-sm font-medium transition-all"
          >
            <FiCheckCircle className="text-emerald-400 text-xs shrink-0" />
            <span className="text-slate-200">{item}</span>
          </div>
        ))}
      </div>

      {variant === 'full' && (
        /* Row 2: Accreditations & Curriculum Partners */
        <div className="animate-marquee-right flex items-center space-x-6 whitespace-nowrap pt-2.5">
          {[...MARQUEE_PARTNERS, ...MARQUEE_PARTNERS].map((partner, idx) => (
            <div
              key={idx}
              className="flex items-center space-x-2.5 bg-white/5 px-4 py-1.5 rounded-full border border-white/10 text-xs sm:text-sm text-slate-200"
            >
              <FiAward className="text-amber-400 text-xs shrink-0" />
              <span className="font-semibold text-white">{partner.name}</span>
              <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-white/10 text-emerald-300 border border-white/10">
                {partner.type}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TechMarquee;

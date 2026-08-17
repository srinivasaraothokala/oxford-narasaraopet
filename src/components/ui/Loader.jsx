import React from 'react';
import { FaGraduationCap } from 'react-icons/fa';

export const Loader = () => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center bg-white">
      <div className="w-16 h-16 rounded-2xl bg-primary text-gold flex items-center justify-center text-3xl animate-bounce shadow-lg mb-4">
        <FaGraduationCap />
      </div>
      <div className="w-48 h-1.5 bg-slate-100 rounded-full overflow-hidden mb-3">
        <div className="w-full h-full bg-accent animate-pulse" />
      </div>
      <p className="text-xs font-bold text-primary uppercase tracking-widest font-heading">
        Oxford Educational Institutions
      </p>
    </div>
  );
};

export default Loader;

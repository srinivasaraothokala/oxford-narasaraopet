import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMapPin, FiPhone, FiCheck, FiExternalLink, FiNavigation } from 'react-icons/fi';
import { FaBuilding, FaWhatsapp, FaShieldAlt } from 'react-icons/fa';
import { SCHOOL_BRANCHES, SCHOOL_INFO } from '../../data/homeData';
import Container from '../Container';

export const CampusExplorer = () => {
  const [selectedBranchId, setSelectedBranchId] = useState(SCHOOL_BRANCHES[0].id);

  const activeBranch = SCHOOL_BRANCHES.find((b) => b.id === selectedBranchId) || SCHOOL_BRANCHES[0];

  return (
    <section className="py-16 sm:py-24 bg-white relative overflow-hidden font-body">
      <Container>
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-extrabold text-xs uppercase tracking-wider">
            <FaBuilding className="text-amber-500" />
            <span>5 Palnadu Campuses</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading tracking-tight text-slate-900">
            Explore Oxford Near You
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Oxford Educational Institutions operates five state-of-the-art regional campuses across Palnadu, ensuring quality education and safe transport accessible to every family.
          </p>
        </div>

        {/* Campus Selection Tabs */}
        <div className="flex items-center justify-start md:justify-center overflow-x-auto gap-2.5 pb-4 mb-10 no-scrollbar">
          {SCHOOL_BRANCHES.map((b) => {
            const isActive = selectedBranchId === b.id;
            return (
              <button
                key={b.id}
                onClick={() => setSelectedBranchId(b.id)}
                className={`px-5 py-3 rounded-xl text-xs sm:text-sm font-extrabold whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center space-x-2 border ${
                  isActive
                    ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                    : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200 shadow-2xs'
                }`}
              >
                <FiMapPin className={isActive ? 'text-emerald-400' : 'text-slate-400'} />
                <span>{b.shortName}</span>
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />}
              </button>
            );
          })}
        </div>

        {/* Active Campus Showcase Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeBranch.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="bg-slate-50 rounded-3xl overflow-hidden shadow-xl border border-slate-200"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Visual image */}
              <div className="lg:col-span-5 relative h-72 lg:h-auto min-h-[320px] bg-slate-900">
                <img
                  src={activeBranch.image}
                  alt={activeBranch.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="px-3.5 py-1 rounded-full bg-emerald-600 text-white font-extrabold text-xs uppercase tracking-wider shadow-md">
                    {activeBranch.badge}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h4 className="font-heading font-extrabold text-xl">{activeBranch.name}</h4>
                  <p className="text-xs text-emerald-300 font-semibold">{activeBranch.type}</p>
                </div>
              </div>

              {/* Details and Actions */}
              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div>
                    <span className="text-xs font-black uppercase tracking-wider text-emerald-600 block mb-1">
                      Academic Scope
                    </span>
                    <h3 className="font-heading font-extrabold text-slate-900 text-2xl">
                      {activeBranch.grades}
                    </h3>
                  </div>

                  <div className="space-y-2 text-sm text-slate-700">
                    <div className="flex items-start space-x-2.5">
                      <FiMapPin className="text-emerald-600 mt-1 text-base shrink-0" />
                      <span>{activeBranch.address}</span>
                    </div>
                    <div className="flex items-center space-x-2.5">
                      <FiPhone className="text-emerald-600 text-sm shrink-0" />
                      <span>
                        Helpline: <strong>{activeBranch.phone}</strong> (Landline: {activeBranch.landline})
                      </span>
                    </div>
                    <div className="flex items-center space-x-2.5">
                      <FaShieldAlt className="text-emerald-600 text-sm shrink-0" />
                      <span>Campus Principal / Dean: <strong>{activeBranch.head}</strong></span>
                    </div>
                  </div>

                  <div>
                    <span className="text-xs font-black uppercase tracking-wider text-slate-700 block mb-2">
                      Campus Features & Facilities:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {activeBranch.highlights.map((hl, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-800 flex items-center space-x-1.5 shadow-2xs"
                        >
                          <FiCheck className="text-emerald-500" />
                          <span>{hl}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200">
                  <a
                    href={`https://maps.google.com/?q=${activeBranch.mapQuery}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[160px] bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center space-x-2 shadow-sm transition-all"
                  >
                    <FiNavigation className="text-emerald-400" />
                    <span>Get Directions</span>
                    <FiExternalLink className="text-[10px] text-slate-400" />
                  </a>

                  <a
                    href={`tel:${activeBranch.phone}`}
                    className="flex-1 min-w-[140px] bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center space-x-2 shadow-sm transition-all"
                  >
                    <FiPhone />
                    <span>Call Branch</span>
                  </a>

                  <a
                    href={`https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=Hello%2C%20I%20am%20enquiring%20about%20admissions%20for%20the%20${encodeURIComponent(activeBranch.name)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center space-x-2 transition-all"
                  >
                    <FaWhatsapp className="text-emerald-600 text-sm" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
};

export default CampusExplorer;

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiDownload, FiCheck, FiFileText } from 'react-icons/fi';
import { FaPhoneAlt, FaWhatsapp, FaGraduationCap } from 'react-icons/fa';
import { SCHOOL_INFO, SCHOOL_BRANCHES } from '../../data/homeData';

export const ProspectusModal = ({ isOpen, onClose }) => {
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [parentName, setParentName] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [selectedBranch, setSelectedBranch] = useState(SCHOOL_BRANCHES[0].name);

  if (!isOpen) return null;

  const handleDownload = (e) => {
    e.preventDefault();
    if (!parentPhone || parentPhone.length < 10) return;

    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      setDownloaded(true);

      // Simulate triggered PDF download by opening formatted info window
      const printContent = `
        Oxford Educational Institutions, Narasaraopet
        Admissions Prospectus 2026-27
        ==================================================
        Head Office: ${SCHOOL_INFO.mainCampusAddress}
        Helpline: ${SCHOOL_INFO.primaryPhone} | ${SCHOOL_INFO.secondaryPhone}
        
        Academic Wings:
        1. Oxford Kids (Playgroup, Nursery, LKG, UKG)
        2. Oxford Concept School (Class 1 to 10 - State & CBSE)
        3. Oxford IIT & NEET Foundation Academy (Class 6 to 10)
        
        Campuses in Palnadu:
        - Prakash Nagar Main Campus (Near Rickshaw Centre)
        - Ravipadu Road Campus
        - Oxford Kids Kota Bazar
        - Macherla Campus Branch
        - Gurajala Campus Branch
      `;
      const blob = new Blob([printContent], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Oxford_Narasaraopet_Prospectus_2026-27.txt';
      link.click();
    }, 1200);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-100 relative text-slate-900 font-body"
        >
          {/* Header */}
          <div className="bg-[#0A192F] text-white p-6 sm:p-8 relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <FiX className="text-xl" />
            </button>
            <span className="text-[11px] uppercase tracking-wider font-extrabold px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full inline-block mb-3">
              Official Prospectus 2026-27
            </span>
            <h3 className="text-2xl font-black font-heading tracking-tight">
              Download Oxford e-Prospectus
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Curriculum guides, fee structure, IIT foundation syllabus, and campus details for all 5 branches in Palnadu.
            </p>
          </div>

          {/* Body */}
          <div className="p-6 sm:p-8">
            {downloaded ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-3xl mx-auto shadow-md">
                  <FiCheck />
                </div>
                <h4 className="text-xl font-black font-heading text-slate-900">
                  Prospectus Download Started!
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto">
                  Our admission counselor from <strong>{selectedBranch}</strong> will also reach out to <strong>+91 {parentPhone}</strong> with scholarship test details.
                </p>
                <div className="flex gap-3 pt-2">
                  <a
                    href={`https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=Hi%20Oxford%20Narasaraopet%2C%20I%20just%20downloaded%20the%20prospectus%20for%20${encodeURIComponent(parentName)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center space-x-2 shadow-sm"
                  >
                    <FaWhatsapp className="text-base" />
                    <span>WhatsApp Desk</span>
                  </a>
                  <button
                    onClick={onClose}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2.5 rounded-xl text-xs"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleDownload} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Parent / Student Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    placeholder="Enter full name"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Mobile Number * (10 Digits)
                  </label>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={parentPhone}
                    onChange={(e) => setParentPhone(e.target.value.replace(/\D/g, ''))}
                    placeholder="e.g. 8712698482"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Preferred Campus Branch
                  </label>
                  <select
                    value={selectedBranch}
                    onChange={(e) => setSelectedBranch(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm bg-white"
                  >
                    {SCHOOL_BRANCHES.map((b) => (
                      <option key={b.id} value={b.name}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={downloading}
                  className="w-full mt-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3.5 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-2 text-sm cursor-pointer disabled:opacity-50"
                >
                  {downloading ? (
                    <span>Preparing Prospectus PDF...</span>
                  ) : (
                    <>
                      <FiDownload className="text-lg" />
                      <span>Download Digital Prospectus (PDF)</span>
                    </>
                  )}
                </button>

                <p className="text-[11px] text-center text-slate-400">
                  Instant download • No spam guarantee • 100% Free
                </p>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ProspectusModal;

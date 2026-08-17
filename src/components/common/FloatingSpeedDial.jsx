import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp, FaPhoneAlt, FaMapMarkerAlt, FaFileDownload, FaTimes, FaHeadset } from 'react-icons/fa';
import { SCHOOL_INFO } from '../../data/homeData';

export const FloatingSpeedDial = ({ onOpenProspectus }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            className="flex flex-col items-end space-y-3 mb-3"
          >
            {/* WhatsApp Admission Desk */}
            <a
              href={`https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=Hello%20Oxford%20Narasaraopet%2C%20I%20would%20like%20to%20know%20more%20about%20Admissions%202026-27.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-full shadow-xl text-xs font-bold transition-transform hover:scale-105"
            >
              <span>WhatsApp Admission Desk</span>
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-base">
                <FaWhatsapp />
              </div>
            </a>

            {/* Direct Call Desk */}
            <a
              href={`tel:${SCHOOL_INFO.primaryPhone}`}
              className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-full shadow-xl text-xs font-bold transition-transform hover:scale-105"
            >
              <span>Call Helpline: {SCHOOL_INFO.primaryPhone}</span>
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-sm">
                <FaPhoneAlt />
              </div>
            </a>

            {/* Campus Directions */}
            <a
              href="https://maps.google.com/?q=Oxford+School+Prakash+Nagar+Narasaraopet+Andhra+Pradesh"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2.5 rounded-full shadow-xl text-xs font-bold transition-transform hover:scale-105"
            >
              <span>Get Campus Directions</span>
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-sm">
                <FaMapMarkerAlt />
              </div>
            </a>

            {/* Prospectus Modal Trigger */}
            <button
              onClick={() => {
                setIsOpen(false);
                if (onOpenProspectus) onOpenProspectus();
              }}
              className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-full shadow-xl text-xs font-bold transition-transform hover:scale-105 cursor-pointer"
            >
              <span>Download e-Prospectus</span>
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-sm">
                <FaFileDownload />
              </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main floating button */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Quick Connect Desk"
        className={`w-14 h-14 rounded-full flex items-center justify-center text-white shadow-2xl transition-all duration-300 cursor-pointer ${
          isOpen ? 'bg-slate-900 rotate-90' : 'bg-gradient-to-r from-emerald-600 to-teal-600 glow-border-accent'
        }`}
      >
        {isOpen ? <FaTimes className="text-xl" /> : <FaHeadset className="text-2xl animate-pulse" />}
      </motion.button>
    </div>
  );
};

export default FloatingSpeedDial;

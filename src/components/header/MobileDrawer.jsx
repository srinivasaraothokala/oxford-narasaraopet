import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiChevronRight } from 'react-icons/fi';
import { FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import { NAV_ITEMS, TOP_BAR_CONTACT } from '../../data/navigationData';
import { ROUTE_PATHS } from '../../routes/routePaths';
import Logo from './Logo';

export const MobileDrawer = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/70 z-50 xl:hidden"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-4/5 max-w-sm bg-white z-50 shadow-2xl flex flex-col xl:hidden"
          >
            <div className="flex items-center justify-between p-5 border-b border-slate-100">
              <Logo />
              <button
                onClick={onClose}
                aria-label="Close Navigation Menu"
                className="w-9 h-9 rounded-lg bg-slate-100 text-text-secondary flex items-center justify-center hover:bg-slate-200 transition-colors"
              >
                <FiX className="text-xl" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-6 px-5 space-y-1">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-4 py-3 rounded-xl text-base font-bold transition-all duration-200 ${
                      isActive
                        ? 'bg-primary text-white shadow-md'
                        : 'text-text-primary hover:bg-slate-100 hover:text-accent'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <FiChevronRight className="text-lg opacity-70" />
                </NavLink>
              ))}
            </div>

            <div className="p-5 border-t border-slate-100 bg-cream space-y-4">
              <Link to={ROUTE_PATHS.ADMISSIONS} onClick={onClose} className="block w-full">
                <button className="w-full bg-accent hover:bg-accent-dark text-white font-bold py-3 rounded-full shadow-md flex items-center justify-center space-x-2 text-base">
                  <span>Enquire Now</span>
                  <FiChevronRight className="text-lg" />
                </button>
              </Link>

              <div className="pt-2 text-xs text-text-secondary space-y-2">
                <a
                  href={TOP_BAR_CONTACT.phoneHref}
                  className="flex items-center space-x-2 hover:text-primary transition-colors font-medium"
                >
                  <FaPhoneAlt className="text-accent" />
                  <span>{TOP_BAR_CONTACT.phone}</span>
                </a>
                <a
                  href={TOP_BAR_CONTACT.emailHref}
                  className="flex items-center space-x-2 hover:text-primary transition-colors font-medium"
                >
                  <FaEnvelope className="text-accent" />
                  <span className="truncate">{TOP_BAR_CONTACT.email}</span>
                </a>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileDrawer;

import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMenu, FiChevronRight, FiDownload, FiPhoneCall } from 'react-icons/fi';
import { FaGraduationCap, FaAward, FaBuilding } from 'react-icons/fa';
import { NAV_ITEMS, SCHOOL_BRANCHES } from '../../data/navigationData';
import { ROUTE_PATHS } from '../../routes/routePaths';
import Container from '../Container';
import Logo from './Logo';

export const Navbar = ({ onOpenMobileMenu, onOpenProspectus }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-40 bg-white transition-all duration-200 font-body border-b border-slate-200 ${
        isScrolled ? 'shadow-sm py-2.5' : 'py-3.5'
      }`}
    >
      <Container>
        <div className="flex items-center justify-between">
          <Logo />

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center space-x-1.5 xl:space-x-3">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.label}
                to={item.path}
                className={({ isActive }) =>
                  `relative px-2.5 py-1 text-xs xl:text-[13px] font-bold whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? 'text-[#082A63] font-black'
                      : 'text-slate-700 hover:text-[#082A63]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute -bottom-2 left-2 right-2 h-[2.5px] bg-[#082A63] rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Right Action: Apply Now Button */}
          <div className="flex items-center space-x-3">
            <Link to={ROUTE_PATHS.ADMISSIONS}>
              <button
                className="bg-[#082A63] hover:bg-[#051C42] text-white font-bold px-5 py-2 rounded-full transition-all flex items-center space-x-2 text-xs sm:text-[13px] cursor-pointer shadow-sm whitespace-nowrap hover:shadow-md"
              >
                <FaGraduationCap className="text-sm" />
                <span>Apply Now</span>
              </button>
            </Link>

            <button
              onClick={onOpenMobileMenu}
              aria-label="Open Navigation Menu"
              className="lg:hidden w-9 h-9 rounded-lg bg-slate-100 text-slate-900 flex items-center justify-center hover:bg-slate-200 transition-colors focus:outline-none cursor-pointer"
            >
              <FiMenu className="text-xl" />
            </button>
          </div>
        </div>
      </Container>
    </nav>
  );
};

export default Navbar;

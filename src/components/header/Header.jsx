import React, { useState } from 'react';
import { motion } from 'framer-motion';
import TopBar from './TopBar';
import Navbar from './Navbar';
import MobileDrawer from './MobileDrawer';

export const Header = ({ onOpenProspectus }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="relative w-full z-40"
    >
      <TopBar />
      <Navbar
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        onOpenProspectus={onOpenProspectus}
      />
      <MobileDrawer
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onOpenProspectus={onOpenProspectus}
      />
    </motion.header>
  );
};

export default Header;

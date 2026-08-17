import React from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaFacebookF, FaTwitter, FaYoutube, FaInstagram } from 'react-icons/fa';
import { SCHOOL_INFO } from '../../data/homeData';
import Container from '../Container';

export const TopBar = () => {
  return (
    <div className="bg-[#082A63] text-white text-xs py-2 border-b border-white/10 hidden lg:block font-body h-[38px] flex items-center">
      <Container>
        <div className="flex items-center justify-between">
          {/* Left Side: Location, Phone, Email */}
          <div className="flex items-center space-x-5 text-slate-200">
            <div className="flex items-center space-x-1.5">
              <FaMapMarkerAlt className="text-white/80 text-xs" />
              <span>Station Road, Prakash Nagar, Narasaraopet, AP - 522601</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <FaPhoneAlt className="text-white/80 text-[11px]" />
              <a href="tel:+918712698482" className="hover:text-amber-300 transition-colors font-semibold">
                +91 87126 98482
              </a>
            </div>
            <div className="flex items-center space-x-1.5">
              <FaEnvelope className="text-white/80 text-[11px]" />
              <a href="mailto:info@oxfordschoolenarasaropet.in" className="hover:text-amber-300 transition-colors">
                info@oxfordschoolenarasaropet.in
              </a>
            </div>
          </div>

          {/* Right Side: Motto & Social Media Icons */}
          <div className="flex items-center space-x-5 text-slate-200">
            <span className="font-semibold text-white/90 text-xs tracking-wide">
              Knowledge • Discipline • Success
            </span>
            <div className="flex items-center space-x-3 text-white/80">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="Facebook">
                <FaFacebookF className="text-xs" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="Twitter">
                <FaTwitter className="text-xs" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="YouTube">
                <FaYoutube className="text-xs" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="Instagram">
                <FaInstagram className="text-xs" />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default TopBar;

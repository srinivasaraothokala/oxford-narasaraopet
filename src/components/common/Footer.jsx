import React from 'react';
import { Link } from 'react-router-dom';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaFacebookF, FaInstagram, FaYoutube, FaWhatsapp, FaArrowUp, FaLock, FaCheckCircle, FaAward, FaShieldAlt } from 'react-icons/fa';
import { ROUTE_PATHS } from '../../routes/routePaths';
import { TOP_BAR_CONTACT, SOCIAL_LINKS, NAV_ITEMS } from '../../data/navigationData';
import { SCHOOL_INFO, SCHOOL_BRANCHES } from '../../data/homeData';
import Container from '../Container';
import Logo from '../header/Logo';

export const Footer = ({ onOpenProspectus }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B1E38] text-white border-t border-slate-700 pt-14 pb-8 relative font-body">
      <Container>
        {/* Top 5 Campus Quick Address Bar */}
        <div className="mb-10 pb-8 border-b border-white/10">
          <div className="flex items-center space-x-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <h4 className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Oxford Educational Institutions — 5 Palnadu Regional Campuses
            </h4>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 text-xs text-slate-300">
            {SCHOOL_BRANCHES.map((b) => (
              <div key={b.id} className="bg-white/5 p-3.5 rounded-lg border border-white/10 space-y-1">
                <span className="font-bold text-white block text-xs">{b.shortName}</span>
                <p className="text-slate-300 line-clamp-2 text-[11px]">{b.address}</p>
                <a href={`tel:${b.phone}`} className="text-emerald-400 font-bold block hover:underline pt-1 flex items-center space-x-1.5 text-[11px]">
                  <FaPhoneAlt className="text-[9px]" />
                  <span>{b.phone}</span>
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          {/* Col 1: Brand & Legacy */}
          <div className="lg:col-span-4 space-y-3">
            <div className="bg-white/5 p-2.5 rounded-lg inline-block border border-white/10">
              <Logo variant="dark" />
            </div>
            <p className="text-xs text-slate-300 font-body leading-relaxed max-w-sm">
              Delivering 18+ years of academic excellence across Palnadu District. High-standard State & CBSE academics, IIT/NEET foundation coaching, and Oxford Kids play-way learning.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <a
                href={`https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=Hello%20Oxford%20Narasaraopet`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-all"
              >
                <FaWhatsapp className="text-base" />
              </a>
              {SOCIAL_LINKS.filter(s => s.platform !== 'WhatsApp').map((item) => {
                const IconComponent =
                  item.platform === 'Facebook'
                    ? FaFacebookF
                    : item.platform === 'Instagram'
                    ? FaInstagram
                    : FaYoutube;

                return (
                  <a
                    key={item.platform}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.ariaLabel}
                    className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-emerald-600 transition-all"
                  >
                    <IconComponent className="text-sm" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-heading font-extrabold text-white text-base tracking-wide border-b border-emerald-500/40 pb-2 inline-block">
              Quick Navigation
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.path}
                    className="text-slate-300 hover:text-emerald-400 transition-colors flex items-center space-x-2"
                  >
                    <span className="text-emerald-400 text-xs">›</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
              {onOpenProspectus && (
                <li>
                  <button
                    onClick={onOpenProspectus}
                    className="text-emerald-400 hover:underline font-bold flex items-center space-x-2 text-xs sm:text-sm cursor-pointer"
                  >
                    <span>› Download e-Prospectus (PDF)</span>
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Col 3: Head Office & Working Hours */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-heading font-extrabold text-white text-base tracking-wide border-b border-emerald-500/40 pb-2 inline-block">
              Head Office Contact
            </h3>
            <div className="space-y-3 text-xs sm:text-sm text-slate-300 font-body">
              <div className="flex items-start space-x-3">
                <FaMapMarkerAlt className="text-emerald-400 text-base mt-1 shrink-0" />
                <span>{SCHOOL_INFO.mainCampusAddress}</span>
              </div>
              <div className="flex items-center space-x-3">
                <FaPhoneAlt className="text-emerald-400 text-xs shrink-0" />
                <span>
                  Helpline: <a href={`tel:${SCHOOL_INFO.primaryPhone}`} className="hover:text-emerald-400 font-bold">{SCHOOL_INFO.primaryPhone}</a> / {SCHOOL_INFO.secondaryPhone}
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <FaEnvelope className="text-emerald-400 text-xs shrink-0" />
                <a href={`mailto:${SCHOOL_INFO.email}`} className="hover:text-emerald-400 font-medium">
                  {SCHOOL_INFO.email}
                </a>
              </div>
            </div>

            <div className="bg-white/5 rounded-2xl p-4 border border-white/10 text-xs space-y-1">
              <span className="font-bold text-amber-400 block uppercase tracking-wider">Office Working Hours</span>
              <p className="text-slate-300">Monday - Saturday: 8:30 AM to 5:00 PM</p>
              <p className="text-slate-500">Sunday: Closed (Admission Enquiry open via WhatsApp)</p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright and Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-3">
            <p>© {new Date().getFullYear()} Oxford Educational Institutions, Narasaraopet. All Rights Reserved.</p>
            <span className="hidden sm:inline text-white/20">•</span>
            <Link
              to={ROUTE_PATHS.ADMIN_LOGIN}
              className="text-slate-400 hover:text-emerald-400 font-semibold transition-colors flex items-center space-x-1.5 bg-white/5 px-2.5 py-1 rounded-md border border-white/10"
            >
              <FaLock className="text-[10px] text-amber-400" />
              <span>Staff Portal</span>
            </Link>
          </div>
          <button
            onClick={scrollToTop}
            className="flex items-center space-x-2 bg-white/10 hover:bg-emerald-600 hover:text-white text-white font-bold px-4 py-2 rounded-full transition-all duration-200 cursor-pointer text-xs"
          >
            <span>Back To Top</span>
            <FaArrowUp className="text-xs" />
          </button>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;

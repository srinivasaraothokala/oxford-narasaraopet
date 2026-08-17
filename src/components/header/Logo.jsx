import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '../../routes/routePaths';

export const Logo = ({ className = '', showText = true, variant = 'light' }) => {
  const isDark = variant === 'dark';

  return (
    <Link to={ROUTE_PATHS.HOME} className={`flex items-center space-x-2.5 group shrink-0 ${className}`}>
      {/* Official Shield Crest */}
      <div className="relative w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center shrink-0">
        <svg viewBox="0 0 100 110" className="w-full h-full drop-shadow-sm">
          {/* Shield Outline */}
          <path
            d="M50 5 L88 18 C88 65 50 98 50 105 C50 98 12 65 12 18 Z"
            fill="#0B2545"
            stroke="#0B2545"
            strokeWidth="2"
          />
          {/* Inner Shield Border */}
          <path
            d="M50 11 L82 22 C82 60 50 90 50 96 C50 90 18 60 18 22 Z"
            fill="#FFFFFF"
            stroke="#0B2545"
            strokeWidth="1.5"
          />
          {/* Open Book in Shield */}
          <path
            d="M50 48 C42 42 32 42 26 44 L26 66 C32 64 42 64 50 70 C58 64 68 64 74 66 L74 44 C68 42 58 42 50 48 Z"
            fill="#0B2545"
          />
          <line x1="50" y1="48" x2="50" y2="70" stroke="#FFFFFF" strokeWidth="1.5" />
          {/* Star on Top */}
          <polygon
            points="50,22 53,30 61,30 55,35 57,43 50,38 43,43 45,35 39,30 47,30"
            fill="#D97706"
          />
          {/* Ribbon */}
          <path
            d="M20 92 Q50 82 80 92 L75 99 Q50 90 25 99 Z"
            fill="#0B2545"
          />
        </svg>
      </div>

      {/* Brand Typography */}
      {showText && (
        <div className="flex flex-col text-left leading-none tracking-tight">
          <span
            className={`font-heading font-black text-lg sm:text-xl tracking-wider leading-none ${
              isDark ? 'text-white' : 'text-[#0B2545]'
            }`}
          >
            OXFORD
          </span>
          <div className="flex items-center space-x-1 my-0.5">
            <span className="h-[1px] w-2 bg-[#0B2545]/40" />
            <span
              className={`text-[9px] sm:text-[10px] font-extrabold tracking-widest uppercase leading-none ${
                isDark ? 'text-amber-300' : 'text-[#0B2545]'
              }`}
            >
              SCHOOLE
            </span>
            <span className="h-[1px] w-2 bg-[#0B2545]/40" />
          </div>
          <span
            className={`text-[8px] sm:text-[9px] font-bold tracking-widest uppercase leading-none ${
              isDark ? 'text-slate-300' : 'text-[#0B2545]/80'
            }`}
          >
            NARASAROPET
          </span>
        </div>
      )}
    </Link>
  );
};

export default Logo;

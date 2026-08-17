import React from 'react';
import { FiMapPin, FiPhone, FiExternalLink } from 'react-icons/fi';
import { FaBuilding, FaGraduationCap } from 'react-icons/fa';
import Container from '../Container';
import { SCHOOL_BRANCHES } from '../../data/homeData';

export const SimpleCampuses = () => {
  return (
    <section className="py-12 sm:py-16 bg-white border-b border-slate-200 font-body">
      <Container>
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider rounded">
            5 Regional Campuses
          </span>
          <h2 className="text-2xl sm:text-4xl font-black font-heading tracking-tight text-slate-900">
            Convenient Campuses Across Palnadu
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Choose the nearest Oxford campus in Narasaraopet, Kota Bazar, Ravipadu, Macherla, or Gurajala with direct bus connectivity.
          </p>
        </div>

        {/* 5 Campuses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SCHOOL_BRANCHES.map((b) => (
            <div
              key={b.id}
              className="bg-slate-50 rounded-xl overflow-hidden border border-slate-200 shadow-xs flex flex-col justify-between"
            >
              {/* Image & Badge */}
              <div className="relative h-44 overflow-hidden bg-slate-900">
                <img
                  src={b.image}
                  alt={b.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=600&q=80';
                  }}
                />
                <div className="absolute top-3 left-3 bg-[#0F2C59] text-white px-2.5 py-1 rounded text-xs font-bold shadow-xs">
                  {b.badge}
                </div>
              </div>

              {/* Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-heading font-extrabold text-base text-slate-900">
                    {b.name}
                  </h3>
                  <div className="inline-block bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2 py-0.5 rounded">
                    {b.grades}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed flex items-start space-x-1.5 pt-1">
                    <FiMapPin className="text-slate-400 mt-0.5 shrink-0 text-sm" />
                    <span>{b.address}</span>
                  </p>
                </div>

                {/* Bottom Call & Map Actions */}
                <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                  <a
                    href={`tel:${b.phone}`}
                    className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#0F2C59] hover:text-emerald-700"
                  >
                    <FiPhone className="text-emerald-600" />
                    <span>{b.phone}</span>
                  </a>

                  <a
                    href={`https://maps.google.com/?q=${b.mapQuery}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1 text-xs text-slate-500 hover:text-slate-900 font-semibold"
                  >
                    <span>Directions</span>
                    <FiExternalLink className="text-[11px]" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default SimpleCampuses;

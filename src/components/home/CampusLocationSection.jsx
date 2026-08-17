import React, { useState } from 'react';
import Container from '../Container';
import SectionTitle from '../SectionTitle';
import { SCHOOL_BRANCHES } from '../../data/navigationData';

export const CampusLocationSection = () => {
  const [activeBranch, setActiveBranch] = useState(SCHOOL_BRANCHES[0].id);
  const currentBranch = SCHOOL_BRANCHES.find(b => b.id === activeBranch) || SCHOOL_BRANCHES[0];

  return (
    <section className="py-16 sm:py-20 bg-white">
      <Container>
        <SectionTitle
          badge="Multi-Campus Network"
          title="Visit Oxford Campuses Across Palnadu"
          subtitle="Select a campus location to view address details and map."
          align="center"
        />

        {/* Branch Selection Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {SCHOOL_BRANCHES.map((b) => (
            <button
              key={b.id}
              onClick={() => setActiveBranch(b.id)}
              className={`px-4 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeBranch === b.id
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-surface-secondary text-text-secondary hover:bg-slate-200'
              }`}
            >
              {b.name}
            </button>
          ))}
        </div>

        {/* Active Branch Info Card & Map */}
        <div className="bg-surface-secondary rounded-3xl overflow-hidden shadow-xl border border-slate-200 p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="px-3 py-1 rounded-full text-xs font-extrabold uppercase bg-accent text-white inline-block">
              {currentBranch.type}
            </span>
            <h3 className="text-2xl font-black font-heading text-primary">{currentBranch.name}</h3>
            <p className="text-sm text-text-secondary font-body leading-relaxed">
              <strong>Address:</strong> {currentBranch.address}
            </p>
            <p className="text-sm text-text-secondary font-body">
              <strong>Helpline:</strong> <a href={`tel:${currentBranch.phone}`} className="text-accent font-bold">{currentBranch.phone}</a>
            </p>
            <div className="pt-2">
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(currentBranch.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-primary hover:bg-accent text-white font-bold px-6 py-2.5 rounded-full text-xs transition-colors shadow-md"
              >
                <span>Get Directions on Google Maps</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl overflow-hidden shadow-md h-80 relative">
            <iframe
              title={currentBranch.name}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(currentBranch.address)}&hl=en&z=15&output=embed`}
              className="w-full h-full border-0"
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default CampusLocationSection;

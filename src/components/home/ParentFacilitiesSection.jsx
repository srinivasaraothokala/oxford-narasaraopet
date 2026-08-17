import React from 'react';
import { FaBus, FaVideo, FaTint } from 'react-icons/fa';
import Container from '../Container';
import SectionTitle from '../SectionTitle';
import { PARENT_FACILITIES_DATA } from '../../data/homeData';

export const ParentFacilitiesSection = () => {
  const icons = { bus: FaBus, cctv: FaVideo, water: FaTint };

  return (
    <section className="py-16 sm:py-20 bg-white">
      <Container>
        <SectionTitle
          badge="Parent Safety Guarantee"
          title="Campus Safety & Parent Facilities"
          subtitle="Prioritizing student safety, secure transportation, and hygienic campus environment."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {PARENT_FACILITIES_DATA.map((pf) => {
            const IconComp = icons[pf.icon] || FaBus;
            return (
              <div key={pf.id} className="bg-surface-secondary rounded-3xl p-8 border border-slate-100 shadow-md text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-2xl bg-primary text-gold flex items-center justify-center text-3xl mb-5 shadow-lg">
                  <IconComp />
                </div>
                <h3 className="font-heading font-extrabold text-primary text-xl mb-2">{pf.title}</h3>
                <p className="text-xs sm:text-sm text-text-secondary font-body leading-relaxed">{pf.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default ParentFacilitiesSection;

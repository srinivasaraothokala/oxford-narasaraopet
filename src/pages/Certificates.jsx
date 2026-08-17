import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaFilePdf, FaEye, FaDownload, FaShieldAlt } from 'react-icons/fa';
import { FiX } from 'react-icons/fi';
import Container from '../components/Container';
import SectionTitle from '../components/SectionTitle';

export const Certificates = () => {
  const [activeCert, setActiveCert] = useState(null);

  const certificates = [
    {
      id: 'cert-1',
      title: 'State Board Recognition Certificate',
      subtitle: 'Department of School Education, Govt. of Andhra Pradesh',
      date: 'Valid & Recognized',
      type: 'Government Recognition',
      thumbnail: 'https://images.unsplash.com/photo-1589330694653-ded6df03f754?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'cert-2',
      title: 'CBSE Curriculum Alignment Grant',
      subtitle: 'Central Board of Secondary Education Syllabus Compliance',
      date: 'Updated 2026',
      type: 'Affiliation & Syllabus',
      thumbnail: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'cert-3',
      title: 'Structural Building Safety Certificate',
      subtitle: 'Certified Structural Stability & Municipal Corporation Approval',
      date: 'Valid 2026-2027',
      type: 'Safety Compliance',
      thumbnail: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'cert-4',
      title: 'Fire & Sanitation Hygiene Certificate',
      subtitle: 'Certified Fire Safety Equipment & RO Water Quality Standard',
      date: 'Updated 2026',
      type: 'Hygiene & Safety',
      thumbnail: 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&w=600&q=80',
    },
  ];

  const handleDownload = (cert) => {
    alert(`Downloading ${cert.title} PDF placeholder document...`);
  };

  return (
    <div>
      <section className="bg-[#0B2545] text-white py-12 sm:py-16 relative overflow-hidden border-b border-slate-700">
        <Container>
          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 text-xs font-bold text-emerald-300 uppercase tracking-wider bg-white/10 rounded mb-3">
              Recognition & Accreditations
            </span>
            <h1 className="text-2xl sm:text-4xl font-black font-heading tracking-tight mb-2 text-white">
              Certificates & Public Disclosures
            </h1>
            <p className="text-base sm:text-lg text-white/80 font-body leading-relaxed">
              Official government recognition letters, board affiliation compliance, building stability certificates, and sanitation records for Oxford Narasaraopet.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <Container>
          <SectionTitle
            badge="Official Documentation"
            title="Accreditations & Compliance"
            subtitle="Transparent disclosures adhering to State Board & CBSE guidelines."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {certificates.map((cert) => (
              <motion.div
                key={cert.id}
                whileHover={{ y: -6 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-100 flex flex-col group transition-all duration-200"
              >
                <div className="relative h-48 bg-slate-900 overflow-hidden">
                  <img
                    src={cert.thumbnail}
                    alt={cert.title}
                    className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-90" />
                  
                  <span className="absolute top-4 left-4 bg-accent text-white px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wide">
                    {cert.type}
                  </span>

                  <div className="absolute bottom-3 left-4 right-4 flex items-center space-x-2 text-white">
                    <FaFilePdf className="text-gold text-xl shrink-0" />
                    <span className="text-xs font-bold truncate">{cert.date}</span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-heading font-extrabold text-primary text-base mb-1">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-text-secondary font-body leading-relaxed line-clamp-2">
                      {cert.subtitle}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                    <button
                      onClick={() => setActiveCert(cert)}
                      className="bg-slate-100 hover:bg-primary hover:text-white text-primary font-bold py-2 rounded-xl text-xs flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                    >
                      <FaEye />
                      <span>View</span>
                    </button>
                    <button
                      onClick={() => handleDownload(cert)}
                      className="bg-red-50 hover:bg-accent text-accent hover:text-white font-bold py-2 rounded-xl text-xs flex items-center justify-center space-x-1.5 border border-red-200 transition-colors cursor-pointer"
                    >
                      <FaDownload />
                      <span>Download</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 bg-slate-950/80 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl overflow-hidden max-w-2xl w-full shadow-2xl relative border border-white/20 p-6 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-accent text-white flex items-center justify-center text-lg shadow-md">
                    <FaFilePdf />
                  </div>
                  <div>
                    <h3 className="font-heading font-extrabold text-primary text-lg leading-tight">{activeCert.title}</h3>
                    <span className="text-xs text-accent font-bold uppercase">{activeCert.type}</span>
                  </div>
                </div>
                <button
                  onClick={() => setActiveCert(null)}
                  className="w-9 h-9 rounded-full bg-slate-100 text-text-secondary flex items-center justify-center hover:bg-slate-200 transition-colors cursor-pointer"
                >
                  <FiX className="text-xl" />
                </button>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 text-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-blue-100 text-primary flex items-center justify-center text-3xl mx-auto">
                  <FaShieldAlt />
                </div>
                <h4 className="font-heading font-bold text-primary text-base">{activeCert.subtitle}</h4>
                <p className="text-xs text-text-secondary">Official Document Ref: <code>OXFORD/NRT/2026/DOC-401</code></p>
                <div className="pt-2 flex justify-center space-x-3">
                  <button
                    onClick={() => handleDownload(activeCert)}
                    className="bg-accent hover:bg-accent-dark text-white font-bold px-6 py-2.5 rounded-full text-xs flex items-center space-x-2 shadow-md cursor-pointer"
                  >
                    <FaDownload />
                    <span>Download Official Document</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Certificates;

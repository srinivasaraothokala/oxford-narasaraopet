import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCheckCircle, FaPhoneAlt, FaEnvelope, FaExclamationTriangle } from 'react-icons/fa';
import Container from '../components/Container';
import SectionTitle from '../components/SectionTitle';
import adminService from '../services/adminService';
import { SCHOOL_BRANCHES } from '../data/navigationData';

export const Admissions = () => {
  useEffect(() => {
    const formElement = document.getElementById('admission-form');
    if (formElement) {
      setTimeout(() => {
        formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 200);
    }
  }, []);

  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    phone: '',
    email: '',
    branch: SCHOOL_BRANCHES[0].name,
    classApplying: 'Class I',
    message: '',
  });

  const [phoneError, setPhoneError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'phone') {
      const digitsOnly = value.replace(/[^0-9]/g, '').slice(0, 10);
      setFormData((prev) => ({ ...prev, phone: digitsOnly }));
      if (phoneError) setPhoneError('');
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setPhoneError('');

    const cleanPhone = formData.phone.trim();
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setPhoneError('Please enter a valid 10-digit mobile number (e.g. 8712698482).');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      adminService.addEnquiry({
        studentName: formData.studentName,
        parentName: formData.parentName,
        phone: cleanPhone,
        email: formData.email,
        classApplying: `${formData.classApplying} (${formData.branch})`,
        message: formData.message,
      });

      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const resetForm = () => {
    setFormData({
      studentName: '',
      parentName: '',
      phone: '',
      email: '',
      branch: SCHOOL_BRANCHES[0].name,
      classApplying: 'Class I',
      message: '',
    });
    setPhoneError('');
    setIsSubmitted(false);
  };

  const processSteps = [
    { step: '01', title: 'Digital Enquiry Submission', desc: 'Fill out the online admission form selecting your preferred Oxford campus branch.' },
    { step: '02', title: 'Aptitude Assessment & Interaction', desc: 'Friendly academic interaction and Admission Aptitude Test for proper grade placement.' },
    { step: '03', title: 'Document Verification', desc: 'Submit birth certificate, previous marksheet/TC, and Aadhaar card copies.' },
    { step: '04', title: 'Seat Confirmation', desc: 'Complete admission fee formalities to confirm student enrollment.' },
  ];

  const requiredDocs = [
    'Student Birth Certificate (Original & Copy)',
    'Transfer Certificate (TC) from previous recognized school',
    'Previous academic year report card & marksheets',
    'Aadhaar Card copy of Student and Parents',
    'Passport size photographs (4 copies of student)',
    'Caste / Community certificate (if applicable)',
  ];

  return (
    <div className="font-body">
      <section className="bg-[#0B2545] text-white py-12 sm:py-16 relative overflow-hidden border-b border-slate-700">
        <Container>
          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 text-xs font-bold text-emerald-300 uppercase tracking-wider bg-white/10 rounded mb-3">
              Admissions 2026-27
            </span>
            <h1 className="text-2xl sm:text-4xl font-black font-heading tracking-tight mb-2 text-white">
              Join Oxford Schoole, Narasaraopet
            </h1>
            <p className="text-base sm:text-lg text-white/80 font-body leading-relaxed">
              We welcome applications across all 5 campuses for Oxford Kids (Pre-Primary), Oxford Concept School (Class 1-10) and IIT/NEET Foundation.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <Container>
          <SectionTitle
            badge="Admission Process"
            title="Step-by-Step Procedure"
            subtitle="Four easy steps to secure your child’s seat at Oxford Narasaraopet."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {processSteps.map((s) => (
              <div key={s.step} className="bg-surface-secondary p-6 rounded-2xl border border-slate-100 relative flex flex-col justify-between">
                <div>
                  <span className="text-3xl font-black font-heading text-accent block mb-3">{s.step}</span>
                  <h3 className="font-heading font-extrabold text-primary text-lg mb-2">{s.title}</h3>
                  <p className="text-xs text-text-secondary font-body leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20 bg-cream border-t border-slate-100">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-xs font-bold text-accent uppercase tracking-wider bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                  Documentation
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-primary mt-3 mb-4">
                  Required Documents Checklist
                </h2>
                <p className="text-sm text-text-secondary font-body leading-relaxed mb-6">
                  Please keep original copies ready for verification during campus admission visit:
                </p>

                <ul className="space-y-3">
                  {requiredDocs.map((doc, idx) => (
                    <li key={idx} className="flex items-start space-x-3 text-sm text-text-primary bg-white p-3.5 rounded-xl border border-slate-100">
                      <FaCheckCircle className="text-accent text-base mt-0.5 shrink-0" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-primary text-white p-6 rounded-2xl space-y-3 shadow-md">
                <h4 className="font-heading font-bold text-lg text-amber">Admission Desk Enquiry</h4>
                <p className="text-xs text-white/80">Prakash Nagar Campus, Near Rickshaw Centre, Narasaraopet. Office open 8:30 AM to 5:00 PM.</p>
                <div className="pt-2 text-sm font-semibold space-y-1">
                  <div className="flex items-center space-x-2">
                    <FaPhoneAlt className="text-amber text-xs" />
                    <span>8712698482</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <FaEnvelope className="text-amber text-xs" />
                    <span>admissions@oxfordnarasaraopet.edu.in</span>
                  </div>
                </div>
              </div>
            </div>

            <div id="admission-form" className="lg:col-span-7 scroll-mt-24">
              <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-xl border border-slate-100">
                <h3 className="font-heading font-extrabold text-primary text-2xl mb-2">Digital Admission Form</h3>
                <p className="text-sm text-text-secondary font-body mb-6">Submit your enquiry and our admissions team will contact you within 24 hours.</p>

                <AnimatePresence mode="wait">
                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-4"
                    >
                      <div className="w-16 h-16 rounded-full bg-accent text-white flex items-center justify-center text-3xl mx-auto shadow-md">
                        <FaCheckCircle />
                      </div>
                      <h4 className="font-heading font-extrabold text-primary text-2xl">Enquiry Received Successfully!</h4>
                      <p className="text-sm text-text-secondary font-body max-w-md mx-auto leading-relaxed">
                        Thank you for your enquiry. We will reach out to you at <strong>{formData.phone}</strong> regarding admission at <strong>{formData.branch}</strong> shortly.
                      </p>
                      <button
                        onClick={resetForm}
                        className="bg-primary hover:bg-primary-dark text-white font-bold px-6 py-2.5 rounded-full text-sm transition-colors cursor-pointer"
                      >
                        Submit Another Enquiry
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      {phoneError && (
                        <div className="bg-red-50 text-red-700 border border-red-200 text-xs p-3.5 rounded-xl font-bold flex items-center space-x-2">
                          <FaExclamationTriangle className="text-base shrink-0" />
                          <span>{phoneError}</span>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-bold text-primary mb-1.5 uppercase tracking-wide">
                            Select Preferred Campus Branch *
                          </label>
                          <select
                            name="branch"
                            value={formData.branch}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-accent/50 text-sm bg-white font-bold text-primary"
                          >
                            {SCHOOL_BRANCHES.map(b => (
                              <option key={b.id} value={b.name}>{b.name}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-primary mb-1.5 uppercase tracking-wide">
                            Class Applying For *
                          </label>
                          <select
                            name="classApplying"
                            value={formData.classApplying}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-accent/50 text-sm bg-white"
                          >
                            <option value="Oxford Kids (Nursery/LKG/UKG)">Oxford Kids (Nursery / LKG / UKG)</option>
                            <option value="Primary (Class I - V)">Oxford Concept School (Class I - V)</option>
                            <option value="Middle School (Class VI - VIII)">Class VI - VIII (State / CBSE)</option>
                            <option value="Class VI - X (IIT/NEET Foundation)">Class VI - X (IIT / NEET Foundation Academy)</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-bold text-primary mb-1.5 uppercase tracking-wide">
                            Student Name *
                          </label>
                          <input
                            type="text"
                            name="studentName"
                            required
                            value={formData.studentName}
                            onChange={handleChange}
                            placeholder="Enter student full name"
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-accent/50 text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-primary mb-1.5 uppercase tracking-wide">
                            Parent / Guardian Name *
                          </label>
                          <input
                            type="text"
                            name="parentName"
                            required
                            value={formData.parentName}
                            onChange={handleChange}
                            placeholder="Enter parent full name"
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-accent/50 text-sm"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-bold text-primary mb-1.5 uppercase tracking-wide">
                            Phone Number * (10 Digits)
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            required
                            maxLength={10}
                            pattern="[0-9]{10}"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="e.g. 8712698482"
                            className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 ${
                              phoneError ? 'border-red-400 focus:ring-red-400' : 'border-slate-200 focus:ring-accent/50'
                            }`}
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-primary mb-1.5 uppercase tracking-wide">
                            Email Address
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="parent@example.com"
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-accent/50 text-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-primary mb-1.5 uppercase tracking-wide">
                          Message / Specific Queries
                        </label>
                        <textarea
                          name="message"
                          rows="3"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Questions regarding IIT coaching, bus routes, or fee structure..."
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-accent/50 text-sm"
                        ></textarea>
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-accent hover:bg-accent-dark text-white font-extrabold py-3.5 rounded-xl shadow-lg transition-all duration-200 text-base cursor-pointer disabled:opacity-50"
                      >
                        {isSubmitting ? 'Submitting Application...' : 'Submit Digital Admission Form'}
                      </button>
                    </form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Admissions;

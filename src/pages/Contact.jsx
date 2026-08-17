import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaFacebookF, FaInstagram, FaYoutube, FaPaperPlane, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';
import { SOCIAL_LINKS } from '../data/navigationData';
import Container from '../components/Container';
import SectionTitle from '../components/SectionTitle';
import adminService from '../services/adminService';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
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
        studentName: formData.name,
        parentName: formData.name,
        phone: cleanPhone,
        email: formData.email,
        classApplying: formData.subject || 'General Inquiry',
        message: formData.message,
      });

      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    });
    setPhoneError('');
    setIsSubmitted(false);
  };

  return (
    <div className="font-body">
      <section className="bg-[#0B2545] text-white py-12 sm:py-16 relative overflow-hidden border-b border-slate-700">
        <Container>
          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 text-xs font-bold text-emerald-300 uppercase tracking-wider bg-white/10 rounded mb-3">
              Get In Touch
            </span>
            <h1 className="text-2xl sm:text-4xl font-black font-heading tracking-tight mb-2 text-white">
              Contact Oxford Schoole
            </h1>
            <p className="text-base sm:text-lg text-white/80 font-body leading-relaxed">
              Reach out to our Prakash Nagar campus office in Narasaraopet for admissions, academics, or general enquiries.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-8">
              <SectionTitle
                badge="Reach Out"
                title="Send Us a Message"
                subtitle="Fill out the contact form below and our staff will respond promptly."
              />

              <div className="bg-surface-secondary p-8 rounded-3xl border border-slate-100 shadow-sm">
                <AnimatePresence mode="wait">
                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center space-y-4"
                    >
                      <div className="w-16 h-16 rounded-full bg-accent text-white flex items-center justify-center text-3xl mx-auto shadow-md">
                        <FaCheckCircle />
                      </div>
                      <h4 className="font-heading font-extrabold text-primary text-2xl">Message Sent Successfully!</h4>
                      <p className="text-sm text-text-secondary font-body max-w-md mx-auto">
                        Thank you for contacting Oxford Educational Institutions, Narasaraopet. We will respond shortly.
                      </p>
                      <button
                        onClick={resetForm}
                        className="bg-primary hover:bg-primary-dark text-white font-bold px-6 py-2.5 rounded-full text-sm transition-colors cursor-pointer"
                      >
                        Send Another Message
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4 mt-2">
                      {phoneError && (
                        <div className="bg-red-50 text-red-700 border border-red-200 text-xs p-3.5 rounded-xl font-bold flex items-center space-x-2">
                          <FaExclamationTriangle className="text-base shrink-0" />
                          <span>{phoneError}</span>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-primary mb-1 uppercase tracking-wide">Your Name *</label>
                          <input
                            type="text"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter full name"
                            className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-accent/50 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-primary mb-1 uppercase tracking-wide">Email Address *</label>
                          <input
                            type="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="email@example.com"
                            className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-accent/50 text-sm"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-primary mb-1 uppercase tracking-wide">Phone Number * (10 Digits)</label>
                          <input
                            type="tel"
                            name="phone"
                            required
                            maxLength={10}
                            pattern="[0-9]{10}"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="e.g. 8712698482"
                            className={`w-full px-4 py-3 rounded-xl bg-white border text-sm focus:outline-none focus:ring-2 ${
                              phoneError ? 'border-red-400 focus:ring-red-400' : 'border-slate-200 focus:ring-accent/50'
                            }`}
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-primary mb-1 uppercase tracking-wide">Subject</label>
                          <input
                            type="text"
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            placeholder="General Inquiry / Admission"
                            className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-accent/50 text-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-primary mb-1 uppercase tracking-wide">Message *</label>
                        <textarea
                          name="message"
                          rows="4"
                          required
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Type your message or inquiry here..."
                          className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-accent/50 text-sm"
                        ></textarea>
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-accent hover:bg-accent-dark text-white font-extrabold py-3.5 rounded-xl shadow-lg transition-all text-base cursor-pointer disabled:opacity-50 flex items-center justify-center space-x-2"
                      >
                        <FaPaperPlane className="text-sm" />
                        <span>{isSubmitting ? 'Sending Message...' : 'Send Message'}</span>
                      </button>
                    </form>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 h-80 sm:h-96 relative group">
                <iframe
                  title="Oxford Narasaraopet Location Map"
                  src="https://maps.google.com/maps?q=Narasaraopet,Andhra+Pradesh&hl=en&z=15&output=embed"
                  className="w-full h-full border-0"
                  allowFullScreen=""
                  loading="lazy"
                ></iframe>
                <a
                  href="https://maps.google.com/?q=Narasaraopet,Andhra+Pradesh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-3 right-3 bg-primary hover:bg-accent text-white font-extrabold text-xs px-4 py-2 rounded-full shadow-lg transition-colors flex items-center space-x-1.5"
                >
                  <span>Open in Google Maps</span>
                </a>
              </div>

              <div className="bg-primary text-white p-6 rounded-2xl space-y-4 text-center">
                <h4 className="font-heading font-extrabold text-lg text-gold">Connect With Us On Social Media</h4>
                <div className="flex justify-center space-x-4">
                  <a href={SOCIAL_LINKS[0].url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
                    <FaFacebookF />
                  </a>
                  <a href={SOCIAL_LINKS[1].url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
                    <FaInstagram />
                  </a>
                  <a href={SOCIAL_LINKS[2].url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
                    <FaYoutube />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Contact;

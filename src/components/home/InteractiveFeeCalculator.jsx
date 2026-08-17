import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiCheck, FiArrowRight, FiInfo } from 'react-icons/fi';
import { FaCalculator, FaGraduationCap, FaBus, FaAward, FaBuilding } from 'react-icons/fa';
import { ROUTE_PATHS } from '../../routes/routePaths';
import { SCHOOL_BRANCHES, SCHOOL_INFO } from '../../data/homeData';
import Container from '../Container';

export const InteractiveFeeCalculator = () => {
  const [selectedWing, setSelectedWing] = useState('concept'); // kids, concept, iit
  const [selectedGrade, setSelectedGrade] = useState('Class 6-8');
  const [selectedBranch, setSelectedBranch] = useState(SCHOOL_BRANCHES[0].name);
  const [needTransport, setNeedTransport] = useState(false);
  const [transportRoute, setTransportRoute] = useState('Town (Within 5 km)');

  // Pricing structure estimates (Indicative for parents)
  const calculateEstimates = () => {
    let baseTuition = 24000;
    let wingName = 'Oxford Concept School';
    let features = ['4K Digital Smart Classrooms', 'Composite Science Labs', 'Computer & AI Workstation', 'Physical Sports & Yoga'];

    if (selectedWing === 'kids') {
      baseTuition = 18000;
      wingName = 'Oxford Kids Pre-Primary Wing';
      features = ['Montessori Wooden Activity Kits', 'Phonics & Speech Audio Station', 'Soft Indoor Play Arena', 'Mother-Teacher Care Ratio', 'Snack Schedule Care'];
    } else if (selectedWing === 'iit') {
      baseTuition = 32000;
      wingName = 'Oxford IIT & NEET Foundation Academy';
      features = ['Specialized IIT-JEE/NEET Modules', 'Ex-IITian Mentorship Classes', 'Weekly OMR-Based Mock Exams', 'Vedic Speed Mathematics & Logic', 'State Olympiad Registration'];
    }

    let transportCost = 0;
    if (needTransport) {
      transportCost = transportRoute === 'Town (Within 5 km)' ? 6000 : 9000;
    }

    const totalYearly = baseTuition + transportCost;
    const termFee = Math.round(totalYearly / 3);

    return {
      wingName,
      totalYearly,
      termFee,
      features,
      transportCost
    };
  };

  const calculation = calculateEstimates();

  return (
    <section className="py-16 sm:py-24 bg-slate-50 relative overflow-hidden font-body">
      <Container>
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 font-extrabold text-xs uppercase tracking-wider">
            <FaCalculator className="text-blue-600" />
            <span>Transparent Parent Portal</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading tracking-tight text-slate-900">
            Interactive Fee & Wing Estimator
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Customize your child's academic grade, branch, competitive track, and bus route to see an instant fee structure estimate and included amenities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Interactive Input Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl shadow-lg border border-slate-200 space-y-6">
            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-3">
                1. Select Academic Track / Wing
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'kids', name: 'Oxford Kids', desc: 'Pre-Primary / Nursery' },
                  { id: 'concept', name: 'Oxford Concept', desc: 'Class 1 to 10 (State/CBSE)' },
                  { id: 'iit', name: 'IIT & NEET Wing', desc: 'Class 6 to 10 (Competitive)' },
                ].map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => setSelectedWing(w.id)}
                    className={`p-4 rounded-2xl text-left border-2 transition-all cursor-pointer ${
                      selectedWing === w.id
                        ? 'border-emerald-500 bg-emerald-50/70 text-slate-900 font-bold shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    <div className="font-heading font-extrabold text-sm">{w.name}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{w.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-2">
                  2. Select Grade / Class
                </label>
                <select
                  value={selectedGrade}
                  onChange={(e) => setSelectedGrade(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm bg-white font-medium text-slate-800"
                >
                  {selectedWing === 'kids' ? (
                    <>
                      <option value="Playgroup">Playgroup (Age 2.5+)</option>
                      <option value="Nursery">Nursery</option>
                      <option value="LKG">LKG (Lower Kindergarten)</option>
                      <option value="UKG">UKG (Upper Kindergarten)</option>
                    </>
                  ) : (
                    <>
                      <option value="Class 1-3">Class I - III (Foundational)</option>
                      <option value="Class 4-5">Class IV - V (Preparatory)</option>
                      <option value="Class 6-8">Class VI - VIII (Middle School)</option>
                      <option value="Class 9-10">Class IX - X (High School & SSC)</option>
                    </>
                  )}
                </select>
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-2">
                  3. Preferred Campus Branch
                </label>
                <select
                  value={selectedBranch}
                  onChange={(e) => setSelectedBranch(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm bg-white font-medium text-slate-800"
                >
                  {SCHOOL_BRANCHES.map((b) => (
                    <option key={b.id} value={b.name}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Transport Option */}
            <div className="pt-2 border-t border-slate-100">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <FaBus className="text-amber-500" />
                  <span className="text-xs font-black uppercase tracking-wider text-slate-700">
                    Safe GPS School Bus Service Needed?
                  </span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={needTransport}
                    onChange={(e) => setNeedTransport(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                </label>
              </div>

              {needTransport && (
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">
                    Select Bus Route Zone:
                  </label>
                  <select
                    value={transportRoute}
                    onChange={(e) => setTransportRoute(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                  >
                    <option value="Town (Within 5 km)">Narasaraopet Town Local (Within 5 km radius)</option>
                    <option value="Outskirts / Rural (5-15 km)">Surrounding Villages / Palnadu Rural Route (5 - 15 km)</option>
                  </select>
                </div>
              )}
            </div>
          </div>

          {/* Right: Real-time Calculation Summary Card */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-[#0A192F] text-white p-8 rounded-3xl shadow-xl border border-white/10 relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <div>
                <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  {calculation.wingName.split(' ')[1] || 'Oxford'} Track
                </span>
                <h3 className="font-heading font-black text-xl text-white mt-1">
                  Indicative Fee Structure
                </h3>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-400 block">Est. Per Term (3 Terms)</span>
                <span className="text-2xl font-black text-emerald-400 font-heading">
                  ₹{calculation.termFee.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Inclusions */}
            <div className="space-y-3 mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
                Included Oxford Amenities:
              </span>
              <ul className="space-y-2">
                {calculation.features.map((feat, i) => (
                  <li key={i} className="flex items-center space-x-2 text-xs text-slate-200">
                    <FiCheck className="text-emerald-400 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
                {needTransport && (
                  <li className="flex items-center space-x-2 text-xs text-amber-300 font-semibold">
                    <FiCheck className="text-amber-400 shrink-0" />
                    <span>GPS Bus Transport ({transportRoute})</span>
                  </li>
                )}
              </ul>
            </div>

            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-300 flex items-start space-x-2 mb-6">
              <FiInfo className="text-amber-400 mt-0.5 shrink-0" />
              <span>
                Up to <strong>50% Merit Scholarships</strong> available through the Oxford Talent Search Exam for 2026-27.
              </span>
            </div>

            <Link to={ROUTE_PATHS.ADMISSIONS} className="block">
              <button className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-extrabold py-3.5 rounded-xl shadow-lg transition-all flex items-center justify-center space-x-2 text-sm cursor-pointer">
                <span>Register for Scholarship & Admission</span>
                <FiArrowRight />
              </button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default InteractiveFeeCalculator;

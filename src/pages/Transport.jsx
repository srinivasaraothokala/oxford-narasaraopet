import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaBus, FaShieldAlt, FaClock, FaMapMarkedAlt, FaMapMarkerAlt, FaChevronDown, FaUserShield, FaRoute 
} from 'react-icons/fa';
import SEO from '../components/common/SEO';
import Container from '../components/Container';
import SectionTitle from '../components/SectionTitle';

const HIGHLIGHT_FEATURES = [
  {
    id: 'routes',
    icon: FaBus,
    title: 'Multiple Bus Routes',
    description: 'Connecting Prakash Nagar campus across Narasaraopet & nearby villages.',
    color: 'from-amber-500 to-amber-600',
    iconBg: 'bg-amber-100 text-amber-600'
  },
  {
    id: 'safety',
    icon: FaShieldAlt,
    title: 'Student Safety',
    description: 'Safe transport with trained drivers, attendants, and safety protocols.',
    color: 'from-blue-600 to-blue-700',
    iconBg: 'bg-blue-100 text-blue-700'
  },
  {
    id: 'punctuality',
    icon: FaClock,
    title: 'Timely Pickup & Drop',
    description: 'Well-planned schedules ensuring punctual arrival for classes.',
    color: 'from-emerald-600 to-emerald-700',
    iconBg: 'bg-emerald-100 text-emerald-700'
  },
  {
    id: 'coverage',
    icon: FaMapMarkedAlt,
    title: 'Comprehensive Coverage',
    description: 'Available across key residential colonies in Palnadu region.',
    color: 'from-purple-600 to-purple-700',
    iconBg: 'bg-purple-100 text-purple-700'
  }
];

const ROUTE_SECTIONS = [
  {
    id: 'route-1',
    badge: 'Route 1',
    title: 'Narasaraopet Town Pickup Points',
    subtitle: 'Connecting Prakash Nagar, Rickshaw Centre, Clock Tower & Bus Stand area.',
    busNo: 'AP 07 X 4091',
    driverName: 'Mr. Srinivasa Rao (Senior Driver)',
    estimatedTime: '7:45 AM - 8:30 AM',
    stops: [
      { name: 'Prakash Nagar (School Campus)', code: 'STOP-01' },
      { name: 'Rickshaw Centre', code: 'STOP-02' },
      { name: 'RTC Bus Stand Chowk', code: 'STOP-03' },
      { name: 'Clock Tower Junction', code: 'STOP-04' },
      { name: 'Palanadu Road Colony', code: 'STOP-05' },
    ]
  },
  {
    id: 'route-2',
    badge: 'Route 2',
    title: 'Surrounding Village Routes',
    subtitle: 'Dedicated daily student transportation for nearby rural hubs.',
    busNo: 'AP 07 X 4092',
    driverName: 'Mr. Venkateswarlu (Fleet Incharge)',
    estimatedTime: '7:15 AM - 8:20 AM',
    stops: [
      { name: 'Kotappakonda Road', code: 'VIL-01' },
      { name: 'Jonnalagadda', code: 'VIL-02' },
      { name: 'Ravipadu', code: 'VIL-03' },
      { name: 'Uppalapadu', code: 'VIL-04' },
    ]
  }
];

export const Transport = () => {
  const [expandedRoutes, setExpandedRoutes] = useState({
    'route-1': true,
    'route-2': true,
  });

  const toggleRouteExpand = (routeId) => {
    setExpandedRoutes((prev) => ({
      ...prev,
      [routeId]: !prev[routeId]
    }));
  };

  return (
    <>
      <SEO
        title="School Transport | Oxford Educational Institutions, Narasaraopet"
        description="Safe, reliable, and comfortable bus transportation covering Narasaraopet town and surrounding Palnadu villages."
      />

      <div className="relative bg-[#0B2545] text-white pt-12 pb-16 overflow-hidden border-b border-slate-700">
        <Container className="relative z-10 text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-accent/20 border border-accent/40 text-gold text-xs sm:text-sm font-bold uppercase tracking-wider mb-5"
          >
            <FaBus className="text-base" />
            <span>Oxford Transport Fleet</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight mb-4"
          >
            School <span className="text-gold">Transportation</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg sm:text-2xl font-bold text-amber-200/90 mb-4 font-heading"
          >
            Safe, Reliable & Comfortable Travel for Students
          </motion.p>
        </Container>
      </div>

      <div className="bg-slate-50 py-12 sm:py-16">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {HIGHLIGHT_FEATURES.map((feature, index) => {
              const IconComp = feature.icon;
              return (
                <motion.div
                  key={feature.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ y: -6 }}
                  className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl border border-slate-100 transition-all duration-300 flex flex-col items-start relative group overflow-hidden"
                >
                  <div className={`w-14 h-14 rounded-2xl ${feature.iconBg} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
                    <IconComp />
                  </div>
                  <h3 className="text-lg font-bold font-heading text-primary mb-2 group-hover:text-accent transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 font-body leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <SectionTitle
            badge="Bus Routes & Schedules"
            title="School Transport Details"
            subtitle="Explore designated pickup points across Narasaraopet."
          />

          <div className="space-y-8 mt-10">
            {ROUTE_SECTIONS.map((route, routeIdx) => {
              const isExpanded = !!expandedRoutes[route.id];

              return (
                <motion.div
                  key={route.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: routeIdx * 0.1 }}
                  className="bg-white rounded-3xl shadow-lg border border-slate-200/80 overflow-hidden transition-all duration-300 hover:border-accent/50"
                >
                  <div
                    onClick={() => toggleRouteExpand(route.id)}
                    className="p-6 sm:p-8 bg-gradient-to-r from-white via-slate-50/50 to-white cursor-pointer select-none border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center space-x-3">
                        <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-primary text-gold shadow-xs">
                          {route.badge}
                        </span>
                        <span className="text-xs text-slate-400 font-semibold flex items-center">
                          <FaRoute className="mr-1 text-slate-400" /> {route.stops.length} Pickup Points
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-black font-heading text-primary group-hover:text-accent transition-colors">
                        {route.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 font-body">
                        {route.subtitle}
                      </p>
                    </div>

                    <div className="flex items-center space-x-3 self-end sm:self-center">
                      <span className="text-xs font-bold text-primary hidden md:inline-block">
                        {isExpanded ? 'Hide Details' : 'View Stops'}
                      </span>
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                          isExpanded
                            ? 'bg-accent text-white rotate-180 shadow-md'
                            : 'bg-slate-100 text-primary group-hover:bg-primary group-hover:text-white'
                        }`}
                      >
                        <FaChevronDown className="text-sm" />
                      </div>
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: 'easeInOut' }}
                      >
                        <div className="p-6 sm:p-8 bg-slate-50/50 space-y-6">
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white p-4 rounded-2xl border border-slate-200/60 shadow-xs text-xs sm:text-sm text-slate-700 font-body">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                                <FaClock className="text-base" />
                              </div>
                              <div>
                                <span className="block text-[11px] font-bold text-slate-400 uppercase">Est. Schedule</span>
                                <span className="font-semibold text-primary">{route.estimatedTime}</span>
                              </div>
                            </div>

                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                                <FaBus className="text-base" />
                              </div>
                              <div>
                                <span className="block text-[11px] font-bold text-slate-400 uppercase">Fleet ID</span>
                                <span className="font-semibold text-primary">{route.busNo}</span>
                              </div>
                            </div>

                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                                <FaUserShield className="text-base" />
                              </div>
                              <div>
                                <span className="block text-[11px] font-bold text-slate-400 uppercase">Assigned Incharge</span>
                                <span className="font-semibold text-primary">{route.driverName}</span>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center">
                              <FaMapMarkerAlt className="mr-1 text-accent" /> Designated Pickup Landmarks
                            </h4>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                              {route.stops.map((stop, stopIdx) => (
                                <motion.div
                                  key={stopIdx}
                                  whileHover={{ y: -3, scale: 1.02 }}
                                  className="bg-white rounded-xl p-4 shadow-xs hover:shadow-md border border-slate-200/80 flex items-center space-x-3.5 transition-all duration-200 group"
                                >
                                  <div className="w-10 h-10 rounded-full bg-primary/5 text-primary group-hover:bg-accent group-hover:text-white flex items-center justify-center text-base transition-colors shrink-0">
                                    <FaMapMarkerAlt className="text-accent group-hover:text-white transition-colors" />
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <h5 className="font-bold text-primary text-sm sm:text-base font-heading truncate">
                                      {stop.name}
                                    </h5>
                                    <span className="text-[11px] font-semibold text-slate-400 font-body">
                                      {stop.code} • Scheduled Stop
                                    </span>
                                  </div>
                                </motion.div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </div>
    </>
  );
};

export default Transport;

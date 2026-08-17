import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiEye, FiCheckCircle, FiMaximize2, FiArrowRight } from 'react-icons/fi';
import { FaLaptop, FaAtom, FaChild, FaFlask, FaRunning, FaBus, FaDesktop } from 'react-icons/fa';
import { VIRTUAL_TOUR_NODES } from '../../data/homeData';
import Container from '../Container';

export const VirtualTourPreview = () => {
  const [selectedNodeId, setSelectedNodeId] = useState(VIRTUAL_TOUR_NODES[0].id);

  const activeNode = VIRTUAL_TOUR_NODES.find((n) => n.id === selectedNodeId) || VIRTUAL_TOUR_NODES[0];

  const nodeIcons = {
    'tour-smartclass': FaLaptop,
    'tour-iitlab': FaAtom,
    'tour-sciencelab': FaFlask,
    'tour-kidsplay': FaChild,
    'tour-computerlab': FaDesktop,
    'tour-sports': FaRunning,
    'tour-fleet': FaBus,
  };

  return (
    <section className="py-14 sm:py-20 bg-slate-900 text-white relative overflow-hidden font-body border-t border-slate-800">
      <Container className="relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-emerald-400 font-extrabold text-xs uppercase tracking-wider">
            <FiEye className="text-amber-400" />
            <span>Virtual Campus Experience</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading tracking-tight text-white">
            World-Class Infrastructure Preview
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Take a digital walkthrough of our 4K smart interactive classrooms, STEM laboratories, Montessori activity arena, and safe transport infrastructure.
          </p>
        </div>

        {/* Facility Category Badges */}
        <div className="flex items-center justify-start lg:justify-center overflow-x-auto gap-2.5 pb-4 mb-10 no-scrollbar">
          {VIRTUAL_TOUR_NODES.map((node) => {
            const IconComponent = nodeIcons[node.id] || FaLaptop;
            const isActive = selectedNodeId === node.id;

            return (
              <button
                key={node.id}
                onClick={() => setSelectedNodeId(node.id)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center space-x-2 border ${
                  isActive
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white border-emerald-400 shadow-lg glow-border-accent'
                    : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10'
                }`}
              >
                <IconComponent className={isActive ? 'text-white' : 'text-emerald-400'} />
                <span>{node.title.split(' ')[0]} {node.title.split(' ')[1]}</span>
              </button>
            );
          })}
        </div>

        {/* Active Node Viewport */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeNode.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden shadow-md border border-slate-800 bg-slate-900"
          >
            {/* Visual Viewport */}
            <div className="lg:col-span-7 relative h-72 sm:h-96 lg:h-auto min-h-[380px] bg-slate-950 overflow-hidden">
              <img
                src={activeNode.image}
                alt={activeNode.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1000&q=80';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-lg bg-slate-950/90 border border-slate-700 text-emerald-300 font-bold text-xs uppercase tracking-wider">
                  {activeNode.category}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h3 className="font-heading font-extrabold text-2xl mb-1">{activeNode.title}</h3>
                <span className="text-xs text-amber-400 font-bold flex items-center space-x-1.5">
                  <FiCheckCircle />
                  <span>{activeNode.stats}</span>
                </span>
              </div>
            </div>

            {/* Description & Technical Highlights */}
            <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="text-xs font-black uppercase tracking-wider text-emerald-400 block">
                  Interactive Specifications
                </span>
                <h4 className="font-heading font-extrabold text-white text-xl">
                  {activeNode.title}
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed font-body">
                  {activeNode.description}
                </p>

                <div className="space-y-2 pt-2">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                    Key Features:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeNode.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-lg bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 flex items-center space-x-1.5"
                      >
                        <FiCheckCircle className="text-emerald-400 text-xs shrink-0" />
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-slate-400">
                  Available in all Oxford Palnadu branches
                </span>
                <span className="text-xs font-bold text-emerald-400 flex items-center space-x-1">
                  <span>Certified Safe</span>
                  <FiCheckCircle />
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
};

export default VirtualTourPreview;

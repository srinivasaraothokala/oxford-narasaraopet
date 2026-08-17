import React from 'react';
import { FaTrophy, FaPalette, FaMicroscope, FaComments } from 'react-icons/fa';
import Container from '../Container';

export const EditorialStudentLife = () => {
  const activities = [
    {
      title: 'Sports & Athletics',
      desc: 'Annual sports meets, inter-school tournaments, yoga drills, and martial arts training.',
      image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Cultural Festivals & Arts',
      desc: 'Music, classical dance, drama productions, art showcases, and regional heritage celebrations.',
      image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Science Fair & Innovation',
      desc: 'Hands-on scientific model exhibitions, robotics workshops, and competitive Olympiad hackathons.',
      image: 'https://images.unsplash.com/photo-1564981797816-1043664bf78d?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Public Speaking & Leadership',
      desc: 'Debate forums, Model UN sessions, Lucida handwriting clubs, and student council governance.',
      image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=600&q=80',
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-white font-body">
      <Container>
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <span className="text-[11px] sm:text-xs font-black tracking-widest uppercase text-[#0B4EA2]">
            Holistic Student Experience
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#082A63] tracking-tight">
            Life Beyond the Classroom
          </h2>
          <p className="text-sm sm:text-base text-[#5D6B82] pt-1">
            Empowering students to discover their passions, build leadership skills, and forge lifelong friendships.
          </p>
        </div>

        {/* 4 Activities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {activities.map((act, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div className="h-44 overflow-hidden bg-slate-100 relative">
                <img
                  src={act.image}
                  alt={act.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <h3 className="font-heading font-extrabold text-base text-[#082A63] mb-1">
                  {act.title}
                </h3>
                <p className="text-xs text-[#5D6B82] leading-relaxed">
                  {act.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default EditorialStudentLife;

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiMaximize2, FiMapPin } from 'react-icons/fi';
import { FaImage } from 'react-icons/fa';
import Container from '../components/Container';
import SEO from '../components/common/SEO';
import adminService from '../services/adminService';

const REAL_OXFORD_PHOTOS = [
  {
    id: 'gal-jd-1',
    title: 'Oxford IIT School Main Campus & Classrooms',
    category: 'Smart Classrooms',
    image: 'https://content3.jdmagicbox.com/comp/guntur/m7/9999p8647.8647.120207122247.a4m7/catalogue/oxford-school-narasaraopet-bazar-guntur-schools-m3ufejo.jpg',
    campus: 'Station Road, Near Riksha Centre, Prakash Nagar',
    desc: 'Main campus facility opposite Mee Seva Centre, equipped with digital boards and ventilated classrooms.'
  },
  {
    id: 'gal-jd-2',
    title: 'Science Practical & Experiments Lab',
    category: 'Science & IT Labs',
    image: 'https://content3.jdmagicbox.com/comp/guntur/m7/9999p8647.8647.120207122247.a4m7/catalogue/oxford-school-narasaraopet-bazar-guntur-schools-u0mlx58.jpg',
    campus: 'Prakash Nagar Main Campus',
    desc: 'Laboratory workstations for Physics, Chemistry, and Biology concept practicals.'
  },
  {
    id: 'gal-jd-3',
    title: 'Oxford Kids Activity Room & Pre-Primary Wing',
    category: 'Pre-Primary & KG',
    image: 'https://content3.jdmagicbox.com/comp/guntur/m7/9999p8647.8647.120207122247.a4m7/catalogue/oxford-school-narasaraopet-bazar-guntur-schools-lwrx5q3.jpg',
    campus: 'Kota Bazar Pre-Primary Campus',
    desc: 'Montessori sensory learning zone with wooden activity kits and toddler play amenities.'
  },
  {
    id: 'gal-jd-4',
    title: 'Senior High School & IIT Foundation Wing',
    category: 'Academics & Foundation',
    image: 'https://content3.jdmagicbox.com/comp/guntur/m7/9999p8647.8647.120207122247.a4m7/catalogue/oxford-school-narasaraopet-bazar-guntur-schools-ren01j6.jpg',
    campus: 'Ravipadu Road Campus',
    desc: 'Intensive competitive coaching wing preparing students for State Olympiads and JEE/NEET entrance.'
  },
  {
    id: 'gal-jd-5',
    title: 'Computer Lab & High-Speed Workstations',
    category: 'Science & IT Labs',
    image: 'https://content3.jdmagicbox.com/comp/guntur/m7/9999p8647.8647.120207122247.a4m7/catalogue/oxford-school-narasaraopet-bazar-guntur-schools-6j4tmz9.jpg',
    campus: 'Prakash Nagar Campus',
    desc: 'Modern networked terminal lab teaching computer basics, Scratch coding, and digital skills.'
  },
  {
    id: 'gal-jd-6',
    title: 'Oxford Concept School Campus Building',
    category: 'Campus & Infrastructure',
    image: 'https://content.jdmagicbox.com/v2/comp/narasaraopet/r9/9999p8647.8647.200925221112.i5r9/catalogue/guntur-oxford-school-prakash-nagar-narasaraopet-schools-1ehduz7sxe.jpg',
    campus: 'Prakash Nagar Main Campus',
    desc: 'Established institution building with safe gated premises and 24/7 CCTV security.'
  },
  {
    id: 'gal-jd-7',
    title: 'Interactive 4K Smartboard Digital Lesson',
    category: 'Smart Classrooms',
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80',
    campus: 'Prakash Nagar Campus',
    desc: '3D diagrams and visual concept learning for mathematics and physical sciences.'
  },
  {
    id: 'gal-jd-8',
    title: 'Annual Sports & Athletic Meet Tournaments',
    category: 'Sports & Events',
    image: 'https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=1200&q=80',
    campus: 'Ravipadu Road Campus Grounds',
    desc: 'Cricket nets, volleyball matches, karate training, and sprint track events.'
  },
  {
    id: 'gal-jd-9',
    title: 'Grand Science & Robotics Expo',
    category: 'Sports & Events',
    image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=80',
    campus: 'Prakash Nagar Campus',
    desc: 'Over 150 student-built working models in renewable energy and robotics.'
  }
];

export const Gallery = () => {
  const [activeImage, setActiveImage] = useState(null);
  const [galleryItems, setGalleryItems] = useState(REAL_OXFORD_PHOTOS);

  useEffect(() => {
    const adminItems = adminService.getGallery();
    if (adminItems && adminItems.length > 0) {
      setGalleryItems([...adminItems, ...REAL_OXFORD_PHOTOS]);
    } else {
      setGalleryItems(REAL_OXFORD_PHOTOS);
    }
  }, []);

  return (
    <div className="font-body bg-[#F8FAFC]">
      <SEO
        title="Campus Photo Gallery | Oxford IIT School Narasaraopet"
        description="View authentic photos of Oxford IIT School in Prakash Nagar, Near Riksha Centre, Opposite Mee Seva Centre, Narasaraopet."
      />

      {/* Header Banner */}
      <section className="bg-[#0F2C59] text-white py-12 sm:py-16 border-b border-slate-700">
        <Container>
          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 text-xs font-bold text-emerald-300 uppercase tracking-wider bg-white/10 rounded mb-3">
              Photo Gallery
            </span>
            <h1 className="text-2xl sm:text-4xl font-black font-heading tracking-tight mb-2 text-white">
              Campus Moments & Facilities
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Explore glimpses of our Prakash Nagar main campus, smart classrooms, IIT foundation wing, labs, and pre-primary activity areas.
            </p>
          </div>
        </Container>
      </section>

      {/* Clean Gallery Grid */}
      <section className="py-10 sm:py-14">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setActiveImage(item)}
                className="bg-white rounded-xl overflow-hidden border border-slate-200 shadow-xs cursor-pointer hover:shadow-md transition-shadow group flex flex-col justify-between"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] bg-slate-900 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80';
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2.5 right-2.5 bg-slate-900/80 text-white w-7 h-7 rounded-md flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                    <FiMaximize2 />
                  </div>
                  <div className="absolute bottom-2.5 left-2.5 bg-[#0F2C59] text-white text-[11px] font-bold px-2 py-0.5 rounded">
                    {item.category}
                  </div>
                </div>

                {/* Caption */}
                <div className="p-4 space-y-1.5">
                  <h3 className="font-heading font-extrabold text-sm text-slate-900 line-clamp-1">
                    {item.title}
                  </h3>
                  {item.campus && (
                    <p className="text-xs text-slate-500 flex items-center space-x-1">
                      <FiMapPin className="text-emerald-600 text-xs shrink-0" />
                      <span className="truncate">{item.campus}</span>
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeImage && (
          <div
            onClick={() => setActiveImage(null)}
            className="fixed inset-0 bg-slate-950/85 z-50 flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-xl overflow-hidden max-w-3xl w-full shadow-2xl relative border border-slate-200"
            >
              <button
                onClick={() => setActiveImage(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-md bg-slate-900 text-white flex items-center justify-center hover:bg-emerald-600 transition-colors z-10 cursor-pointer"
              >
                <FiX className="text-lg" />
              </button>

              <div className="relative w-full max-h-[65vh] bg-slate-950 flex items-center justify-center">
                <img
                  src={activeImage.image}
                  alt={activeImage.title}
                  className="max-w-full max-h-[65vh] object-contain"
                />
              </div>

              <div className="p-5 space-y-1 bg-white">
                <span className="text-[11px] font-bold text-emerald-700 uppercase">
                  {activeImage.category} • {activeImage.campus}
                </span>
                <h3 className="font-heading font-extrabold text-lg text-slate-900">
                  {activeImage.title}
                </h3>
                {activeImage.desc && (
                  <p className="text-xs text-slate-600 leading-relaxed pt-1">
                    {activeImage.desc}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;

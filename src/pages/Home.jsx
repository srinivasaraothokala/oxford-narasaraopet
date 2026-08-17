import React from 'react';
import SEO from '../components/common/SEO';
import EditorialHero from '../components/home/EditorialHero';
import EditorialWelcome from '../components/home/EditorialWelcome';
import EditorialWhyChoose from '../components/home/EditorialWhyChoose';
import EditorialAcademics from '../components/home/EditorialAcademics';
import EditorialFacilities from '../components/home/EditorialFacilities';
import EditorialStudentLife from '../components/home/EditorialStudentLife';
import SimpleCampuses from '../components/home/SimpleCampuses';
import EditorialAdmissionsCta from '../components/home/EditorialAdmissionsCta';
import SimpleNoticeBoard from '../components/home/SimpleNoticeBoard';

export const Home = () => {
  return (
    <>
      <SEO
        title="Oxford Schoole Narasaraopet | Learn Today, Lead Tomorrow"
        description="Oxford Schoole, Narasaraopet provides a nurturing and inspiring environment where every child learns, grows and succeeds. State & CBSE board, IIT & NEET Foundation coaching."
      />
      {/* 1. Large Hero Composition + Floating 4-Pillar Strip + Statistics */}
      <EditorialHero />

      {/* 2. Welcome / About Section with Classroom Photo & Blue Wave Curve */}
      <EditorialWelcome />

      {/* 3. Why Choose Oxford (Light Blue Section) */}
      <EditorialWhyChoose />

      {/* 4. Academics / Learning Pathways */}
      <EditorialAcademics />

      {/* 5. Facilities & Labs Grid */}
      <EditorialFacilities />

      {/* 6. Life Beyond Classroom (Student Life) */}
      <EditorialStudentLife />

      {/* 7. 5 Regional Campuses Network */}
      <SimpleCampuses />

      {/* 8. Admissions Open Action Banner */}
      <EditorialAdmissionsCta />

      {/* 9. Notice Board & Announcements */}
      <SimpleNoticeBoard />
    </>
  );
};

export default Home;

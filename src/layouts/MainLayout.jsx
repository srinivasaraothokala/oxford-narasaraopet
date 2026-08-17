import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/header/Header';
import Footer from '../components/common/Footer';
import ProspectusModal from '../components/common/ProspectusModal';

export const MainLayout = () => {
  const [isProspectusOpen, setIsProspectusOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-white font-body text-slate-900 selection:bg-emerald-600 selection:text-white">
      <Header onOpenProspectus={() => setIsProspectusOpen(true)} />
      <main className="flex-grow">
        <Outlet context={{ onOpenProspectus: () => setIsProspectusOpen(true) }} />
      </main>
      <Footer onOpenProspectus={() => setIsProspectusOpen(true)} />

      {/* Digital Prospectus Modal */}
      <ProspectusModal
        isOpen={isProspectusOpen}
        onClose={() => setIsProspectusOpen(false)}
      />
    </div>
  );
};

export default MainLayout;

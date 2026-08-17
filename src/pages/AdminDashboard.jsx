import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaBullhorn, FaNewspaper, FaImages, FaUserGraduate, FaArrowRight, FaPlus } from 'react-icons/fa';
import adminService from '../services/adminService';

export const AdminDashboard = () => {
  const [stats, setStats] = useState({
    announcementsCount: 0,
    newsCount: 0,
    galleryCount: 0,
    enquiriesCount: 0,
  });
  const [recentEnquiries, setRecentEnquiries] = useState([]);

  const updateDashboard = () => {
    setStats({
      announcementsCount: adminService.getAnnouncements().length,
      newsCount: adminService.getNews().length,
      galleryCount: adminService.getGallery().length,
      enquiriesCount: adminService.getEnquiries().length,
    });
    setRecentEnquiries(adminService.getEnquiries().slice(0, 5));
  };

  useEffect(() => {
    updateDashboard();

    window.addEventListener('storage', updateDashboard);
    window.addEventListener('ox_announcements_updated', updateDashboard);
    window.addEventListener('ox_news_updated', updateDashboard);
    window.addEventListener('ox_gallery_updated', updateDashboard);
    window.addEventListener('ox_enquiries_updated', updateDashboard);

    return () => {
      window.removeEventListener('storage', updateDashboard);
      window.removeEventListener('ox_announcements_updated', updateDashboard);
      window.removeEventListener('ox_news_updated', updateDashboard);
      window.removeEventListener('ox_gallery_updated', updateDashboard);
      window.removeEventListener('ox_enquiries_updated', updateDashboard);
    };
  }, []);

  const cards = [
    { title: 'Announcements', count: stats.announcementsCount, path: '/admin/announcements', icon: FaBullhorn, color: 'bg-amber-500' },
    { title: 'Latest News', count: stats.newsCount, path: '/admin/news', icon: FaNewspaper, color: 'bg-blue-600' },
    { title: 'Gallery Images', count: stats.galleryCount, path: '/admin/gallery', icon: FaImages, color: 'bg-emerald-600' },
    { title: 'Admission Enquiries', count: stats.enquiriesCount, path: '/admin/admissions', icon: FaUserGraduate, color: 'bg-indigo-600' },
  ];

  return (
    <div className="space-y-8 font-body">
      <div className="bg-primary text-white rounded-3xl p-6 sm:p-8 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="text-xs font-bold text-gold uppercase tracking-wider bg-white/10 px-3 py-1 rounded-full border border-white/20">
            Control Center
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-heading mt-2">Welcome to Oxford Narasaraopet Dashboard</h1>
          <p className="text-xs sm:text-sm text-white/80 font-body mt-1">Manage school notices, news highlights, photo gallery uploads, and admission enquiries.</p>
        </div>

        <div className="flex items-center space-x-3 shrink-0">
          <Link to="/admin/announcements">
            <button className="bg-accent hover:bg-accent-dark text-white font-bold px-5 py-2.5 rounded-full text-xs flex items-center space-x-2 shadow-md cursor-pointer">
              <FaPlus />
              <span>Add Announcement</span>
            </button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => {
          const IconComponent = card.icon;
          return (
            <div key={card.title} className="bg-white rounded-2xl p-6 shadow-md border border-slate-100 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl text-white flex items-center justify-center text-xl shadow-md ${card.color}`}>
                    <IconComponent />
                  </div>
                  <span className="text-3xl font-black font-heading text-primary">{card.count}</span>
                </div>
                <h3 className="font-heading font-extrabold text-primary text-base">{card.title}</h3>
                <p className="text-xs text-text-secondary mt-1">Active records in database</p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100">
                <Link to={card.path} className="text-xs font-bold text-primary hover:text-accent flex items-center justify-between">
                  <span>Manage {card.title}</span>
                  <FaArrowRight />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-100">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-heading font-extrabold text-primary text-lg">Recent Admission Enquiries</h3>
            <p className="text-xs text-text-secondary font-body">Parents who submitted digital admission enquiry forms.</p>
          </div>
          <Link to="/admin/admissions" className="text-xs font-bold text-accent hover:underline">
            View All Enquiries →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-text-secondary uppercase">
                <th className="py-3 px-4">Student Name</th>
                <th className="py-3 px-4">Parent Name</th>
                <th className="py-3 px-4">Phone</th>
                <th className="py-3 px-4">Class</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentEnquiries.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-slate-400">No admission enquiries recorded yet.</td>
                </tr>
              ) : (
                recentEnquiries.map((enq) => (
                  <tr key={enq.id} className="hover:bg-slate-50">
                    <td className="py-3.5 px-4 font-bold text-primary">{enq.studentName}</td>
                    <td className="py-3.5 px-4 text-text-secondary">{enq.parentName}</td>
                    <td className="py-3.5 px-4 font-mono font-bold text-primary">{enq.phone}</td>
                    <td className="py-3.5 px-4 text-accent font-semibold">{enq.classApplying}</td>
                    <td className="py-3.5 px-4 text-text-secondary font-mono">{enq.date}</td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        enq.status === 'Enrolled'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : enq.status === 'Contacted'
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : enq.status === 'Reviewed'
                          ? 'bg-purple-50 text-purple-700 border border-purple-200'
                          : 'bg-amber-50 text-amber-800 border border-amber-200'
                      }`}>
                        {enq.status || 'Pending'}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

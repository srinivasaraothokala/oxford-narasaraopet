import React, { useEffect, useState } from 'react';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { 
  FaChartPie, 
  FaBullhorn, 
  FaNewspaper, 
  FaImages, 
  FaUserGraduate, 
  FaCog, 
  FaSignOutAlt, 
  FaUserShield,
  FaBars,
  FaTimes,
  FaSpinner
} from 'react-icons/fa';
import { ROUTE_PATHS } from '../routes/routePaths';
import { useAuth } from '../context/AuthContext';

export const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { currentUser, isAuthenticated, loading, logout } = useAuth();

  useEffect(() => {
    if (!loading && location.pathname !== ROUTE_PATHS.ADMIN_LOGIN && !isAuthenticated) {
      navigate(ROUTE_PATHS.ADMIN_LOGIN, { replace: true });
    }
  }, [location.pathname, isAuthenticated, loading, navigate]);

  if (location.pathname === ROUTE_PATHS.ADMIN_LOGIN) {
    return <Outlet />;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">
        <div className="flex flex-col items-center space-y-4">
          <FaSpinner className="animate-spin text-4xl text-gold" />
          <p className="text-sm font-semibold tracking-wide">Verifying Administrator Session...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  const handleLogout = async () => {
    await logout();
    navigate(ROUTE_PATHS.ADMIN_LOGIN, { replace: true });
  };

  const navLinks = [
    { label: 'Dashboard', path: ROUTE_PATHS.ADMIN_DASHBOARD, icon: FaChartPie },
    { label: 'Announcements', path: '/admin/announcements', icon: FaBullhorn },
    { label: 'Latest News', path: '/admin/news', icon: FaNewspaper },
    { label: 'Gallery', path: '/admin/gallery', icon: FaImages },
    { label: 'Admission Enquiries', path: '/admin/admissions', icon: FaUserGraduate },
    { label: 'Settings', path: '/admin/settings', icon: FaCog },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-body">
      <header className="bg-primary text-white sticky top-0 z-30 shadow-md">
        <div className="px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden text-white text-xl p-2 rounded-lg bg-white/10"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-white p-0.5 shadow-sm border border-accent flex items-center justify-center overflow-hidden shrink-0">
                <img src="/logo.png" alt="Oxford Crest Logo" className="w-full h-full object-contain" />
              </div>
              <span className="font-heading font-extrabold text-lg tracking-tight hidden sm:inline-block">
                Oxford Admin Portal
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-white/10 px-3 py-1.5 rounded-full text-xs">
              <FaUserShield className="text-gold" />
              <span className="font-semibold hidden sm:inline-block truncate max-w-[200px]">
                {currentUser?.email || 'Oxford Admin'}
              </span>
            </div>

            <button
              onClick={handleLogout}
              className="bg-accent hover:bg-accent-dark text-white font-bold px-4 py-1.5 rounded-full text-xs flex items-center space-x-1.5 transition-colors cursor-pointer"
            >
              <FaSignOutAlt />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 flex relative">
        <aside
          className={`fixed lg:static inset-y-0 left-0 z-20 w-64 bg-white border-r border-slate-200 p-4 transform transition-transform duration-200 ease-in-out ${
            isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
        >
          <div className="space-y-1 py-2">
            {navLinks.map((link) => {
              const IconComponent = link.icon;
              const isActive = location.pathname === link.path;

              return (
                <NavLink
                  key={link.label}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-primary text-white shadow-sm'
                      : 'text-text-secondary hover:bg-slate-100 hover:text-primary'
                  }`}
                >
                  <IconComponent className={isActive ? 'text-gold' : 'text-slate-400'} />
                  <span>{link.label}</span>
                </NavLink>
              );
            })}
          </div>

          <div className="pt-8 border-t border-slate-100 mt-6 px-4">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-primary font-bold hover:text-accent flex items-center space-x-1"
            >
              <span>View Live Website ↗</span>
            </a>
          </div>
        </aside>

        <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;

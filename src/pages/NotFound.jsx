import React from 'react';
import { Link } from 'react-router-dom';
import { FaGraduationCap, FaHome } from 'react-icons/fa';
import { ROUTE_PATHS } from '../routes/routePaths';
import Container from '../components/Container';
import SEO from '../components/common/SEO';

export const NotFound = () => {
  return (
    <div className="py-20 sm:py-28 bg-surface-secondary min-h-[70vh] flex items-center">
      <SEO title="Page Not Found (404)" description="The requested page could not be found." />
      <Container>
        <div className="max-w-xl mx-auto text-center space-y-6 bg-white p-10 sm:p-12 rounded-3xl shadow-xl border border-slate-100">
          <div className="w-20 h-20 rounded-2xl bg-red-50 text-accent border border-red-200 flex items-center justify-center text-4xl mx-auto shadow-md">
            <FaGraduationCap />
          </div>
          <span className="text-5xl font-black font-heading text-primary block">404</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-heading text-primary">Page Not Found</h1>
          <p className="text-text-secondary text-sm font-body leading-relaxed">
            Oops! The page you are looking for might have been moved or is temporarily unavailable.
          </p>
          <div className="pt-4">
            <Link to={ROUTE_PATHS.HOME}>
              <button className="bg-primary hover:bg-primary-dark text-white font-bold px-8 py-3.5 rounded-full shadow-lg transition-all inline-flex items-center space-x-2 text-sm cursor-pointer">
                <FaHome />
                <span>Return to Homepage</span>
              </button>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default NotFound;

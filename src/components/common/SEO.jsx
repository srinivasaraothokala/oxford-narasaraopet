import React from 'react';
import { Helmet } from 'react-helmet-async';
import { APP_CONFIG } from '../../constants/appConfig';

export const SEO = ({
  title,
  description = 'Oxford Educational Institutions, Narasaraopet - State Board, CBSE, and IIT/NEET Foundation Excellence in Palnadu District, AP.',
  keywords = 'Oxford School Narasaraopet, Oxford Educational Institutions, Oxford IIT School, School Admissions Narasaraopet 2026-27',
  canonicalUrl = 'https://oxfordnarasaraopet.edu.in',
  ogImage = 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80',
}) => {
  const pageTitle = title
    ? `${title} | ${APP_CONFIG.schoolName}`
    : `${APP_CONFIG.schoolName} - Narasaraopet`;

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content="website" />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content={APP_CONFIG.schoolName} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
};

export default SEO;

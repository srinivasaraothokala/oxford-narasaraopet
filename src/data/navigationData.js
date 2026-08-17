import { ROUTE_PATHS } from '../routes/routePaths';
import { SCHOOL_BRANCHES } from './homeData';

export { SCHOOL_BRANCHES };

export const NAV_ITEMS = [
  { label: 'Home', path: ROUTE_PATHS.HOME },
  { label: 'About Us', path: ROUTE_PATHS.ABOUT },
  { label: 'Academics', path: ROUTE_PATHS.INFRASTRUCTURE },
  { label: 'Facilities', path: ROUTE_PATHS.INFRASTRUCTURE },
  { label: 'Admissions', path: ROUTE_PATHS.ADMISSIONS },
  { label: 'Gallery', path: ROUTE_PATHS.GALLERY },
  { label: 'News & Events', path: ROUTE_PATHS.NEWS },
  { label: 'Contact Us', path: ROUTE_PATHS.CONTACT },
];

export const TOP_BAR_CONTACT = {
  phone: '+91 8712698482',
  landline: '08647-232777',
  phoneHref: 'tel:+918712698482',
  email: 'admissions@oxfordnarasaraopet.edu.in',
  emailHref: 'mailto:admissions@oxfordnarasaraopet.edu.in',
  location: 'Prakash Nagar Main Campus, Narasaraopet, AP - 522601',
  hours: 'Mon - Sat: 8:30 AM - 5:00 PM',
};

export const SOCIAL_LINKS = [
  { platform: 'Facebook', url: 'https://facebook.com', ariaLabel: 'Facebook Page' },
  { platform: 'Instagram', url: 'https://instagram.com', ariaLabel: 'Instagram Profile' },
  { platform: 'YouTube', url: 'https://youtube.com', ariaLabel: 'YouTube Channel' },
  { platform: 'WhatsApp', url: 'https://wa.me/918712698482?text=Hello%20Oxford%20Narasaraopet%2C%20I%20would%20like%20to%20enquire%20about%20Admissions%202026-27.', ariaLabel: 'WhatsApp Direct Chat' }
];

export const HERO_FEATURES = [
  {
    id: 1,
    title: '3 Academic Wings',
    description: 'Oxford Kids (Play School), Oxford Concept School (K-10), and Oxford IIT/NEET Academy.',
    iconType: 'book',
    badgeColor: 'emerald',
  },
  {
    id: 2,
    title: '5 Regional Campuses',
    description: 'Prakash Nagar Main, Ravipadu Road, Oxford Kids Kota Bazar, Macherla, and Gurajala.',
    iconType: 'building',
    badgeColor: 'amber',
  },
  {
    id: 3,
    title: 'IIT/NEET Foundation',
    description: 'Integrative competitive foundation from Class 6 to 10 directed by Ex-IITian deans.',
    iconType: 'teachers',
    badgeColor: 'emerald',
  },
  {
    id: 4,
    title: 'English Fluency & Drama',
    description: 'Phonics, Lucida handwriting, public speaking, and communicative English development.',
    iconType: 'student',
    badgeColor: 'amber',
  },
  {
    id: 5,
    title: '24/7 CCTV & Fleet Safety',
    description: 'GPS-enabled safe school buses covering Narasaraopet town and surrounding rural hubs.',
    iconType: 'shield',
    badgeColor: 'emerald',
  },
];

import { ANNOUNCEMENTS_DATA, LATEST_NEWS_DATA } from '../data/homeData';

const STORAGE_KEYS = {
  ANNOUNCEMENTS: 'ox_announcements_v1',
  NEWS: 'ox_news_v1',
  GALLERY: 'ox_gallery_v1',
  ENQUIRIES: 'ox_enquiries_v1',
  SETTINGS: 'ox_settings_v1',
  AUTH: 'ox_admin_auth_v1',
};

const getFromStorage = (key, fallback) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch (e) {
    return fallback;
  }
};

const setToStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {}
};

const initialAnnouncements = ANNOUNCEMENTS_DATA.map((a) => ({ ...a, status: 'Active' }));
const initialNews = LATEST_NEWS_DATA.map((n) => ({ ...n, status: 'Published' }));

const initialGallery = [
  { id: 'g-1', title: 'Oxford Campus Building - Prakash Nagar', category: 'Campus & Infrastructure', image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80' },
  { id: 'g-2', title: 'Digital Smart Classroom Session', category: 'Smart Classrooms', image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80' },
  { id: 'g-3', title: 'Science Laboratory Experimentation', category: 'Science & IT Labs', image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80' },
  { id: 'g-4', title: 'IIT/NEET Foundation Coaching Session', category: 'Academics & Foundation', image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80' },
  { id: 'g-5', title: 'Computer Workstation Laboratory', category: 'Science & IT Labs', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80' },
  { id: 'g-6', title: 'Library & Reference Section', category: 'Campus & Infrastructure', image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80' },
  { id: 'g-7', title: 'Pre-Primary Activity & Play Area', category: 'Pre-Primary & KG', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80' },
  { id: 'g-8', title: 'Spoken English & Communication Activity', category: 'Academics & Foundation', image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80' },
  { id: 'g-9', title: 'Annual Sports & Athletics Meet', category: 'Sports & Events', image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80' },
];

const initialEnquiries = [
  { id: 'enq-1', studentName: 'Venkatesh Rao', parentName: 'Mr. K. Rama Rao', phone: '8712698482', email: 'ramarao@example.com', classApplying: 'Class VIII (IIT Foundation)', date: '2026-08-05', status: 'Pending' },
  { id: 'enq-2', studentName: 'Sravani Chowdary', parentName: 'Mrs. Lakshmi Chowdary', phone: '9848012345', email: 'lakshmi@example.com', classApplying: 'Class V', date: '2026-08-08', status: 'Reviewed' },
];

const initialSettings = {
  schoolName: 'Oxford Educational Institutions',
  phone: '8712698482',
  email: 'info@oxfordnarasaraopet.edu.in',
  address: 'D.no 12-9-7/6, Prakash Nagar, Near Rickshaw Centre, Narasaraopet, Palnadu District, AP - 522601',
  facebook: 'https://facebook.com',
  instagram: 'https://instagram.com',
  youtube: 'https://youtube.com',
};

export const compressImage = (dataUrl, maxWidth = 1000, quality = 0.75) => {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = dataUrl;
    img.onload = () => {
      let width = img.width;
      let height = img.height;

      if (width > maxWidth) {
        height = Math.round((height * maxWidth) / width);
        width = maxWidth;
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);

      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.onerror = () => resolve(dataUrl);
  });
};

export const adminService = {
  // Auth
  login: (email, password) => {
    if (email === 'admin@oxfordnarasaraopet.com' && (password === 'admin123' || password === 'firebase-session')) {
      setToStorage(STORAGE_KEYS.AUTH, { authenticated: true, user: email, token: 'oxford-token-123' });
      return true;
    }
    return false;
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEYS.AUTH);
  },

  isAuthenticated: () => {
    const auth = getFromStorage(STORAGE_KEYS.AUTH, null);
    return !!(auth && auth.authenticated);
  },

  // Announcements
  getAnnouncements: () => getFromStorage(STORAGE_KEYS.ANNOUNCEMENTS, initialAnnouncements),
  saveAnnouncements: (items) => {
    setToStorage(STORAGE_KEYS.ANNOUNCEMENTS, items);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ox_announcements_updated', { detail: items }));
    }
  },

  // News
  getNews: () => getFromStorage(STORAGE_KEYS.NEWS, initialNews),
  saveNews: (items) => {
    setToStorage(STORAGE_KEYS.NEWS, items);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ox_news_updated', { detail: items }));
    }
  },

  // Gallery
  getGallery: () => getFromStorage(STORAGE_KEYS.GALLERY, initialGallery),
  saveGallery: (items) => {
    setToStorage(STORAGE_KEYS.GALLERY, items);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ox_gallery_updated', { detail: items }));
    }
  },

  // Enquiries
  getEnquiries: () => getFromStorage(STORAGE_KEYS.ENQUIRIES, initialEnquiries),
  saveEnquiries: (items) => {
    setToStorage(STORAGE_KEYS.ENQUIRIES, items);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ox_enquiries_updated', { detail: items }));
    }
  },
  addEnquiry: (enquiry) => {
    const current = getFromStorage(STORAGE_KEYS.ENQUIRIES, initialEnquiries);
    const newEnquiry = {
      id: `enq-${Date.now()}`,
      ...enquiry,
      date: new Date().toISOString().split('T')[0],
      status: 'Pending',
    };
    const updated = [newEnquiry, ...current];
    setToStorage(STORAGE_KEYS.ENQUIRIES, updated);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ox_enquiries_updated', { detail: updated }));
    }
    return newEnquiry;
  },
  updateEnquiryStatus: (id, newStatus) => {
    const current = getFromStorage(STORAGE_KEYS.ENQUIRIES, initialEnquiries);
    const updated = current.map((item) => (item.id === id ? { ...item, status: newStatus } : item));
    setToStorage(STORAGE_KEYS.ENQUIRIES, updated);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ox_enquiries_updated', { detail: updated }));
    }
    return updated;
  },
  deleteEnquiry: (id) => {
    const current = getFromStorage(STORAGE_KEYS.ENQUIRIES, initialEnquiries);
    const updated = current.filter((item) => item.id !== id);
    setToStorage(STORAGE_KEYS.ENQUIRIES, updated);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ox_enquiries_updated', { detail: updated }));
    }
    return updated;
  },

  // Settings
  getSettings: () => getFromStorage(STORAGE_KEYS.SETTINGS, initialSettings),
  saveSettings: (settings) => {
    setToStorage(STORAGE_KEYS.SETTINGS, settings);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ox_settings_updated', { detail: settings }));
    }
  },
};

export default adminService;

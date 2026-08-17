import React, { useState, useEffect } from 'react';
import { FaPlus, FaTrash, FaEdit } from 'react-icons/fa';
import adminService, { compressImage } from '../../services/adminService';

export const AdminGallery = () => {
  const [items, setItems] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    category: 'Campus & Infrastructure',
    image: '',
  });

  const loadData = () => {
    setItems(adminService.getGallery());
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const compressed = await compressImage(reader.result);
        setFormData((prev) => ({ ...prev, image: compressed }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleOpenModal = (item = null) => {
    if (item) {
      setEditingId(item.id);
      setFormData({
        title: item.title,
        category: item.category || 'Campus & Infrastructure',
        image: item.image || '',
      });
    } else {
      setEditingId(null);
      setFormData({
        title: '',
        category: 'Campus & Infrastructure',
        image: '',
      });
    }
    setIsModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    let updated;
    if (editingId) {
      updated = items.map((i) => (i.id === editingId ? { ...i, ...formData } : i));
    } else {
      updated = [{ id: `g-${Date.now()}`, ...formData }, ...items];
    }
    adminService.saveGallery(updated);
    setItems(updated);
    setIsModalOpen(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this gallery photo?')) {
      const updated = items.filter((i) => i.id !== id);
      adminService.saveGallery(updated);
      setItems(updated);
    }
  };

  return (
    <div className="space-y-6 font-body">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-heading text-primary">Manage Photo Gallery</h1>
          <p className="text-xs text-text-secondary">Upload photos to the public gallery.</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="bg-accent hover:bg-accent-dark text-white font-bold px-5 py-2.5 rounded-xl text-xs flex items-center space-x-2 shadow-md cursor-pointer self-start sm:self-auto"
        >
          <FaPlus />
          <span>Upload Photo</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-md border border-slate-100 flex flex-col justify-between">
            <div className="relative h-44 bg-slate-900 overflow-hidden">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              <span className="absolute top-3 left-3 bg-primary text-gold text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                {item.category}
              </span>
            </div>

            <div className="p-4 flex-1 flex items-center justify-between">
              <h3 className="font-heading font-extrabold text-primary text-sm line-clamp-1">{item.title}</h3>
              <div className="flex space-x-2 shrink-0">
                <button onClick={() => handleOpenModal(item)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg">
                  <FaEdit />
                </button>
                <button onClick={() => handleDelete(item.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg">
                  <FaTrash />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-4">
            <h3 className="font-heading font-extrabold text-primary text-xl">
              {editingId ? 'Edit Photo' : 'Upload New Photo'}
            </h3>
            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-primary uppercase mb-1">Caption / Title *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
              </div>

              <div>
                <label className="block font-bold text-primary uppercase mb-1">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
                >
                  <option value="Campus & Infrastructure">Campus & Infrastructure</option>
                  <option value="Smart Classrooms">Smart Classrooms</option>
                  <option value="Academics & Foundation">Academics & Foundation</option>
                  <option value="Science & IT Labs">Science & IT Labs</option>
                  <option value="Pre-Primary & KG">Pre-Primary & KG</option>
                  <option value="Sports & Events">Sports & Events</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-primary uppercase mb-1">Image File or URL *</label>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="mb-2 w-full text-xs" />
                <input
                  type="text"
                  placeholder="Or paste image URL"
                  required={!formData.image}
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
              </div>

              <div className="pt-4 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-accent text-white font-bold hover:bg-accent-dark shadow-md"
                >
                  Save Photo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminGallery;

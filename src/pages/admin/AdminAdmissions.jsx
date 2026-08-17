import React, { useState, useEffect } from 'react';
import { FaTrash, FaCheck, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import adminService from '../../services/adminService';

export const AdminAdmissions = () => {
  const [items, setItems] = useState([]);

  const loadData = () => {
    setItems(adminService.getEnquiries());
  };

  useEffect(() => {
    loadData();
    window.addEventListener('ox_enquiries_updated', loadData);
    return () => window.removeEventListener('ox_enquiries_updated', loadData);
  }, []);

  const handleStatusChange = (id, newStatus) => {
    const updated = adminService.updateEnquiryStatus(id, newStatus);
    setItems(updated);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this admission enquiry record?')) {
      const updated = adminService.deleteEnquiry(id);
      setItems(updated);
    }
  };

  return (
    <div className="space-y-6 font-body">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold font-heading text-primary">Admission Enquiries</h1>
          <p className="text-xs text-text-secondary">View and process student admission enquiries submitted via the website.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-text-secondary uppercase bg-slate-50">
                <th className="py-3 px-4">Student Name</th>
                <th className="py-3 px-4">Parent Name</th>
                <th className="py-3 px-4">Contact</th>
                <th className="py-3 px-4">Class</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {items.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-8 text-center text-slate-400">No admission enquiries recorded yet.</td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50">
                    <td className="py-3.5 px-4 font-bold text-primary">{item.studentName}</td>
                    <td className="py-3.5 px-4 text-text-secondary">{item.parentName}</td>
                    <td className="py-3.5 px-4 space-y-0.5">
                      <div className="font-mono font-bold text-primary flex items-center space-x-1">
                        <FaPhoneAlt className="text-accent text-[10px]" />
                        <a href={`tel:${item.phone}`}>{item.phone}</a>
                      </div>
                      {item.email && (
                        <div className="text-[10px] text-text-secondary flex items-center space-x-1">
                          <FaEnvelope className="text-slate-400 text-[10px]" />
                          <span>{item.email}</span>
                        </div>
                      )}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-accent">{item.classApplying}</td>
                    <td className="py-3.5 px-4 text-text-secondary font-mono">{item.date}</td>
                    <td className="py-3.5 px-4">
                      <select
                        value={item.status || 'Pending'}
                        onChange={(e) => handleStatusChange(item.id, e.target.value)}
                        className="px-2.5 py-1 rounded-full text-[10px] font-bold border focus:outline-none bg-white"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Reviewed">Reviewed</option>
                        <option value="Enrolled">Enrolled</option>
                      </select>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button onClick={() => handleDelete(item.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg">
                        <FaTrash />
                      </button>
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

export default AdminAdmissions;

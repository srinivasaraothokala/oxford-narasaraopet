import React, { useState, useEffect } from 'react';
import adminService from '../../services/adminService';
import { useAuth } from '../../context/AuthContext';

export const AdminSettings = () => {
  const { changePassword } = useAuth();
  const [settings, setSettings] = useState(adminService.getSettings());
  const [savedMsg, setSavedMsg] = useState('');

  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [passMsg, setPassMsg] = useState('');
  const [passErr, setPassErr] = useState('');

  const handleSaveSettings = (e) => {
    e.preventDefault();
    adminService.saveSettings(settings);
    setSavedMsg('Settings saved successfully!');
    setTimeout(() => setSavedMsg(''), 3000);
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setPassMsg('');
    setPassErr('');

    const res = await changePassword(currentPass, newPass);
    if (res.success) {
      setPassMsg('Password updated successfully!');
      setCurrentPass('');
      setNewPass('');
    } else {
      setPassErr(res.error || 'Failed to update password.');
    }
  };

  return (
    <div className="space-y-8 font-body max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold font-heading text-primary">Admin Settings</h1>
        <p className="text-xs text-text-secondary">Update school contact info and administrator password.</p>
      </div>

      {savedMsg && (
        <div className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs p-3.5 rounded-xl font-bold">
          {savedMsg}
        </div>
      )}

      <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-100 space-y-4">
        <h3 className="font-heading font-extrabold text-primary text-base border-b border-slate-100 pb-2">School Information</h3>
        <form onSubmit={handleSaveSettings} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-primary uppercase mb-1">School Name</label>
            <input
              type="text"
              value={settings.schoolName}
              onChange={(e) => setSettings({ ...settings, schoolName: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-primary uppercase mb-1">Phone Number</label>
              <input
                type="text"
                value={settings.phone}
                onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
            </div>
            <div>
              <label className="block font-bold text-primary uppercase mb-1">Email Address</label>
              <input
                type="email"
                value={settings.email}
                onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
            </div>
          </div>
          <div>
            <label className="block font-bold text-primary uppercase mb-1">Address</label>
            <textarea
              rows="2"
              value={settings.address}
              onChange={(e) => setSettings({ ...settings, address: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
            ></textarea>
          </div>
          <button type="submit" className="bg-primary hover:bg-primary-dark text-white font-bold px-5 py-2.5 rounded-xl text-xs shadow-md">
            Save Settings
          </button>
        </form>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-100 space-y-4">
        <h3 className="font-heading font-extrabold text-primary text-base border-b border-slate-100 pb-2">Change Password</h3>
        
        {passMsg && <div className="bg-emerald-50 text-emerald-700 text-xs p-3 rounded-xl font-bold">{passMsg}</div>}
        {passErr && <div className="bg-red-50 text-red-700 text-xs p-3 rounded-xl font-bold">{passErr}</div>}

        <form onSubmit={handlePasswordChange} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-primary uppercase mb-1">Current Password *</label>
            <input
              type="password"
              required
              value={currentPass}
              onChange={(e) => setCurrentPass(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
            />
          </div>
          <div>
            <label className="block font-bold text-primary uppercase mb-1">New Password (Min 8 Chars) *</label>
            <input
              type="password"
              required
              minLength={8}
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
            />
          </div>
          <button type="submit" className="bg-accent hover:bg-accent-dark text-white font-bold px-5 py-2.5 rounded-xl text-xs shadow-md">
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminSettings;

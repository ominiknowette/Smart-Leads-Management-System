import React, { useState } from 'react';
import Header from '../components/layout/Header';
import { useAuth } from '../hooks/useAuth';
import api from '../services/api';
import toast from 'react-hot-toast';

const Settings: React.FC<{ toggleSidebar?: () => void }> = ({ toggleSidebar }) => {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [newEmail, setNewEmail] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const handleUpdateEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmail) return toast.error('Enter a new email');
    try {
      await api.put('/api/auth/update-email', { email: newEmail });
      toast.success('Email updated');
      window.location.reload();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Update failed');
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword || !newPassword) return toast.error('Fill all fields');
    try {
      await api.put('/api/auth/update-password', { currentPassword, newPassword });
      toast.success('Password updated');
      setCurrentPassword('');
      setNewPassword('');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Update failed');
    }
  };

  return (
    <div className="flex-1">
      <Header title="Settings" subtitle="Manage your account" onMenuClick={toggleSidebar} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Profile</h3>
          <div className="space-y-2">
            <p><strong className="text-gray-500 dark:text-gray-400">Name:</strong> {user?.name}</p>
            <p><strong className="text-gray-500 dark:text-gray-400">Role:</strong> <span className="capitalize">{user?.role}</span></p>
            <p><strong className="text-gray-500 dark:text-gray-400">Email:</strong> {user?.email}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Change Email</h3>
          <form onSubmit={handleUpdateEmail} className="space-y-4">
            <div>
              <label className="block text-sm font-medium">New Email</label>
              <input
                type="email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                className="mt-1 block w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:text-white"
                required
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 bg-gradient-to-r from-purple-700 to-purple-500 text-white rounded-lg hover:from-purple-800"
            >
              Update Email
            </button>
          </form>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Change Password</h3>
          <form onSubmit={handleUpdatePassword} className="space-y-4">
            <div>
              <label className="block text-sm font-medium">Current Password</label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="mt-1 block w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:text-white"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium">New Password</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="mt-1 block w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:text-white"
                required
                minLength={6}
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 bg-gradient-to-r from-purple-700 to-purple-500 text-white rounded-lg hover:from-purple-800"
            >
              Update Password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Settings;
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { UserCircle, LockKeyhole } from 'lucide-react';
import { getMyProfile, updateMyProfile, changePassword } from '../api/authApi';
import { updateUser } from '../redux/authSlice';

export default function Profile({ changePasswordOnly = false }) {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [form, setForm] = useState({});
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  useEffect(() => {
    getMyProfile().then((data) => {
      const profile = data.user || data;
      dispatch(updateUser(profile));
      setForm(profile);
    }).catch((err) => setError(err.response?.data?.message || 'Unable to load profile'))
      .finally(() => setLoadingProfile(false));
  }, [dispatch]);

  const saveProfile = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');
    setSavingProfile(true);
    try {
      const data = await updateMyProfile(form);
      dispatch(updateUser(data.user || data));
      setMessage(data.message || 'Profile updated successfully');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to update profile');
    } finally {
      setSavingProfile(false);
    }
  };

  const savePassword = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');
    if (passwords.newPassword !== passwords.confirmPassword) return setError('New passwords do not match');
    if (passwords.newPassword.length < 6) return setError('New password must be at least 6 characters');
    setSavingPassword(true);
    try {
      const data = await changePassword({ currentPassword: passwords.currentPassword, newPassword: passwords.newPassword });
      setMessage(data.message || 'Password changed successfully');
      setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to change password');
    } finally {
      setSavingPassword(false);
    }
  };

  if (changePasswordOnly) {
    return (
      <div className="mx-auto max-w-xl">
        <h1 className="mb-6 text-2xl font-bold">Change password</h1>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          {message && <div className="mb-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{message}</div>}
          {error && <div className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
          <form onSubmit={savePassword} className="space-y-4">
            {[
              ['currentPassword', 'Current password'],
              ['newPassword', 'New password'],
              ['confirmPassword', 'Confirm new password'],
            ].map(([key, label]) => (
              <label key={key} className="block text-sm font-medium text-slate-700">{label}<input required type="password" value={passwords[key]} onChange={(e) => setPasswords({ ...passwords, [key]: e.target.value })} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3 outline-none focus:border-indigo-500" /></label>
            ))}
            <button disabled={savingPassword} className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 font-semibold text-white disabled:opacity-60"><LockKeyhole size={18} />{savingPassword ? 'Changing password...' : 'Change password'}</button>
          </form>
        </div>
      </div>
    );
  }

  const isStudent = user?.role === 'student';
  if (loadingProfile) return <div className="mx-auto max-w-3xl py-10 text-center text-slate-500">Loading profile...</div>;
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-6 text-2xl font-bold">My profile</h1>
      {message && <div className="mb-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{message}</div>}
      {error && <div className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center gap-4 border-b border-slate-100 p-6">
          <div className="grid h-16 w-16 place-items-center rounded-full bg-indigo-100 text-indigo-700"><UserCircle size={38} /></div>
          <div><h2 className="text-lg font-bold">{form.name}</h2><p className="text-sm capitalize text-slate-500">{user?.role}</p></div>
        </div>
        <form onSubmit={saveProfile} className="grid gap-4 p-6 sm:grid-cols-2">
          <label className="text-sm font-medium text-slate-700">Name<input required value={form.name || ''} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" /></label>
          {isStudent ? <>
            <label className="text-sm font-medium text-slate-700">Phone<input value={form.phone || ''} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" /></label>
            <label className="text-sm font-medium text-slate-700">Date of birth<input type="date" value={form.DOB?.slice(0, 10) || ''} onChange={(e) => setForm({ ...form, DOB: e.target.value })} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" /></label>
            <label className="text-sm font-medium text-slate-700">Gender<select value={form.gender || ''} onChange={(e) => setForm({ ...form, gender: e.target.value })} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3"><option value="">Select</option><option>male</option><option>female</option><option>other</option></select></label>
            <label className="text-sm font-medium text-slate-700 sm:col-span-2">Address<input value={form.address || ''} onChange={(e) => setForm({ ...form, address: e.target.value })} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" /></label>
          </> : <>
            <label className="text-sm font-medium text-slate-700">Specialization<input value={form.specialization || ''} onChange={(e) => setForm({ ...form, specialization: e.target.value })} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" /></label>
            <label className="text-sm font-medium text-slate-700">Department<input value={form.department || ''} onChange={(e) => setForm({ ...form, department: e.target.value })} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" /></label>
            <label className="text-sm font-medium text-slate-700">Experience<input type="number" min="0" value={form.experience ?? ''} onChange={(e) => setForm({ ...form, experience: e.target.value })} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" /></label>
          </>}
          <button disabled={savingProfile} className="sm:col-span-2 rounded-xl bg-indigo-600 py-3 font-semibold text-white disabled:opacity-60">{savingProfile ? 'Saving...' : 'Save changes'}</button>
        </form>
      </div>
    </div>
  );
}

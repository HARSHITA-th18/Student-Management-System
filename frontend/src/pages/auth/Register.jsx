import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, Eye, EyeOff } from 'lucide-react';
import { registerStudent } from '../../api/authApi';

const initial = { name: '', email: '', password: '', phone: '', DOB: '', gender: '', address: '', enrollmentNumber: '', department: '', semester: '', admissionDate: '' };

export default function Register() {
  const [form, setForm] = useState(initial);
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    if (form.password.length < 6) return setError('Password must be at least 6 characters');
    setLoading(true);
    try {
      await registerStudent({ ...form, phone: Number(form.phone), semester: Number(form.semester) });
      navigate('/login', { replace: true, state: { registered: true } });
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const field = (key, label, type = 'text') => (
    <label className="text-sm font-medium text-slate-700">{label}
      <input required type={type} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
    </label>
  );

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#111827,#312e81,#7c3aed)] px-4 py-8 grid place-items-center">
      <div className="w-full max-w-3xl rounded-3xl border border-white/20 bg-white p-6 shadow-2xl sm:p-8">
        <div className="mb-6 flex items-center gap-3"><div className="grid h-12 w-12 place-items-center rounded-xl bg-indigo-600 text-white"><GraduationCap /></div><div><h1 className="text-xl font-bold">Student registration</h1><p className="text-sm text-slate-500">Create your student account</p></div></div>
        {error && <div role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
        <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
          {field('name', 'Full name')}
          {field('email', 'Email', 'email')}
          <label className="text-sm font-medium text-slate-700">Password
            <div className="mt-2 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3"><input required type={show ? 'text' : 'password'} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full bg-transparent py-3 outline-none" /><button type="button" onClick={() => setShow(!show)}>{show ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>
          </label>
          {field('phone', 'Phone', 'tel')}
          {field('DOB', 'Date of birth', 'date')}
          <label className="text-sm font-medium text-slate-700">Gender<select required value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3"><option value="">Select gender</option><option>male</option><option>female</option><option>other</option></select></label>
          {field('address', 'Address')}
          {field('enrollmentNumber', 'Enrollment number')}
          {field('department', 'Department')}
          {field('semester', 'Semester', 'number')}
          {field('admissionDate', 'Admission date', 'date')}
          <button disabled={loading} className="sm:col-span-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 py-3 font-semibold text-white disabled:opacity-60">{loading ? 'Creating account...' : 'Create account'}</button>
        </form>
        <p className="mt-5 text-center text-sm text-slate-500">Already registered? <Link to="/login" className="font-semibold text-indigo-600">Sign in</Link></p>
      </div>
    </div>
  );
}

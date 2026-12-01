import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Eye, EyeOff, GraduationCap, LockKeyhole, Mail } from 'lucide-react';
import { loginStudent } from '../../api/authApi';
import { setCredentials, setError, setLoading } from '../../redux/authSlice';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [show, setShow] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { loading, error } = useSelector((state) => state.auth);

  const submit = async (event) => {
    event.preventDefault();
    dispatch(setLoading(true));
    dispatch(setError(null));
    try {
      const data = await loginStudent({ email: form.email.trim(), password: form.password });
      dispatch(setCredentials({ token: data.token, user: data.user }));
      navigate(location.state?.from?.pathname || '/dashboard', { replace: true });
    } catch (err) {
      dispatch(setError(err.response?.data?.message || 'Unable to login'));
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_#6366f1_0,_#312e81_35%,_#111827_70%)] p-4 grid place-items-center">
      <div className="w-full max-w-md rounded-3xl border border-white/20 bg-white p-7 shadow-2xl sm:p-10">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg"><GraduationCap /></div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome back</h1>
          <p className="mt-1 text-sm text-slate-500">Sign in to your management portal</p>
        </div>
        {location.state?.registered && <div role="status" className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">Registration successful. Sign in to continue.</div>}
        {error && <div role="alert" className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
        <form onSubmit={submit} className="space-y-5">
          <label className="block text-sm font-medium text-slate-700">Email
            <div className="mt-2 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100">
              <Mail size={18} className="text-slate-400" />
              <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full border-0 bg-transparent px-3 py-3 outline-none" placeholder="you@example.com" />
            </div>
          </label>
          <label className="block text-sm font-medium text-slate-700">Password
            <div className="mt-2 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100">
              <LockKeyhole size={18} className="text-slate-400" />
              <input required type={show ? 'text' : 'password'} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full border-0 bg-transparent px-3 py-3 outline-none" placeholder="Enter password" />
              <button type="button" onClick={() => setShow(!show)} className="text-slate-400">{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>
            </div>
          </label>
          <button disabled={loading} className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 py-3 font-semibold text-white shadow-lg shadow-indigo-200 hover:brightness-105 disabled:opacity-60">{loading ? 'Signing in...' : 'Sign in'}</button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-500">New student? <Link to="/register" className="font-semibold text-indigo-600">Create an account</Link></p>
      </div>
    </div>
  );
}

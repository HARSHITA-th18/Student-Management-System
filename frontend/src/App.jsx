import { useEffect, useRef } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getMyProfile } from './api/authApi';
import { logout, setCredentials, setInitialized, setLoading } from './redux/authSlice';
import ProtectedRoute from './components/ProtectedRoute';
import AppLayout from './components/AppLayout';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Dashboard from './pages/Dashboard';
import Management from './pages/Management';
import Profile from './pages/Profile';
import CourseDetails from './pages/CourseDetails';

function getRoleFromToken(token) {
  try {
    const encodedPayload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const payload = JSON.parse(atob(encodedPayload.padEnd(Math.ceil(encodedPayload.length / 4) * 4, '=')));
    return payload.role || null;
  } catch {
    return null;
  }
}

export default function App() {
  const dispatch = useDispatch();
  const { token, initialized } = useSelector((state) => state.auth);
  const restoreStarted = useRef(false);
  const roleFromToken = token ? getRoleFromToken(token) : null;

  useEffect(() => {
    const unauthorized = () => dispatch(logout());
    window.addEventListener('auth:unauthorized', unauthorized);
    return () => window.removeEventListener('auth:unauthorized', unauthorized);
  }, [dispatch]);

  useEffect(() => {
    if (restoreStarted.current) return;
    restoreStarted.current = true;
    if (!token) {
      dispatch(setInitialized(true));
      return;
    }
    dispatch(setLoading(true));
    getMyProfile()
      .then((data) => {
        const profile = data.user || data;
        dispatch(setCredentials({ token, user: { ...profile, role: profile.role || roleFromToken } }));
      })
      .catch(() => dispatch(logout()))
      .finally(() => {
        dispatch(setLoading(false));
        dispatch(setInitialized(true));
      });
  }, [dispatch, roleFromToken, token]);

  if (!initialized) return <div className="grid min-h-screen place-items-center bg-slate-50 text-slate-500">Loading...</div>;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/change-password" element={<Profile changePasswordOnly />} />
          <Route path="/students" element={<ProtectedRoute roles={['admin', 'faculty']}><Management type="students" /></ProtectedRoute>} />
          <Route path="/faculty" element={<ProtectedRoute roles={['admin']}><Management type="faculty" /></ProtectedRoute>} />
          <Route path="/courses" element={<Management type="courses" />} />
          <Route path="/courses/:id" element={<CourseDetails />} />
        </Route>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

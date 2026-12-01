import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { LayoutDashboard, Users, School, BookOpen, UserCircle, KeyRound } from 'lucide-react';
import { logout } from '../redux/authSlice';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const role = user?.role;

  const items = [{ label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard }];
  if (role === 'admin') {
    items.push(
      { label: 'Students', to: '/students', icon: Users },
      { label: 'Faculty', to: '/faculty', icon: School },
      { label: 'Courses', to: '/courses', icon: BookOpen },
    );
  } else if (role === 'faculty') {
    items.push(
      { label: 'Students', to: '/students', icon: Users },
      { label: 'Courses', to: '/courses', icon: BookOpen },
    );
  } else {
    items.push({ label: 'My Courses', to: '/courses', icon: BookOpen });
  }
  items.push(
    { label: 'Profile', to: '/profile', icon: UserCircle },
    { label: 'Change Password', to: '/change-password', icon: KeyRound },
  );

  const closeSidebar = () => setSidebarOpen(false);
  const handleLogout = () => {
    dispatch(logout());
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-50 lg:flex">
      <Sidebar items={items} role={role} open={sidebarOpen} onClose={closeSidebar} onLogout={handleLogout} />
      <main className="min-w-0 flex-1">
        <Navbar user={user} role={role} onMenuClick={() => setSidebarOpen(true)} />
        <div className="p-4 sm:p-6 lg:p-8"><Outlet /></div>
      </main>
    </div>
  );
}

import { NavLink } from 'react-router-dom';
import { GraduationCap, LogOut, X } from 'lucide-react';

export default function Sidebar({ items, role, open, onClose, onLogout }) {
  return (
    <>
      <aside className={`fixed inset-y-0 left-0 z-40 w-72 bg-gradient-to-b from-[#111827] to-[#1e1b4b] text-white transition-transform lg:static lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-500"><GraduationCap size={22} /></div>
            <div><p className="font-bold">EduManage</p><p className="text-xs capitalize text-indigo-200">{role} portal</p></div>
          </div>
          <button type="button" className="rounded-lg p-2 hover:bg-white/10 lg:hidden" onClick={onClose} aria-label="Close menu"><X size={19} /></button>
        </div>
        <nav aria-label="Main navigation" className="space-y-1 p-4">
          {items.map(({ label, to, icon: Icon }) => (
            <NavLink key={to} to={to} onClick={onClose} className={({ isActive }) => `flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${isActive ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-950/30' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}>
              <Icon size={19} />{label}
            </NavLink>
          ))}
        </nav>
        <button type="button" onClick={onLogout} className="absolute bottom-5 left-4 right-4 flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-white/10 hover:text-white">
          <LogOut size={19} /> Logout
        </button>
      </aside>
      {open && <button type="button" aria-label="Close sidebar overlay" className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden" onClick={onClose} />}
    </>
  );
}
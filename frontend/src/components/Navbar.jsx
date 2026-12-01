import { Menu } from 'lucide-react';

export default function Navbar({ user, role, onMenuClick }) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur lg:px-8">
      <button type="button" className="rounded-lg p-2 hover:bg-slate-100 lg:hidden" onClick={onMenuClick} aria-label="Open menu"><Menu size={20} /></button>
      <div className="hidden text-sm text-slate-500 sm:block">Student Management System</div>
      <div className="ml-auto flex items-center gap-3">
        <div className="text-right"><p className="text-sm font-semibold text-slate-900">{user?.name}</p><p className="text-xs capitalize text-slate-500">{role}</p></div>
        <div aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full bg-indigo-100 font-bold text-indigo-700">{user?.name?.[0]?.toUpperCase() || 'U'}</div>
      </div>
    </header>
  );
}
import { BookOpen } from 'lucide-react';

export default function CourseTitle({ title, subtitle, actions }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-indigo-100 text-indigo-700"><BookOpen size={21} /></div>
        <div><h1 className="text-2xl font-bold text-slate-900">{title}</h1>{subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}</div>
      </div>
      {actions}
    </div>
  );
}

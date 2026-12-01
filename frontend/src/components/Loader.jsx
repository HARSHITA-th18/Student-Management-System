export default function Loader({ label = 'Loading...', className = '' }) {
  return (
    <div role="status" className={`flex items-center justify-center gap-3 py-10 text-sm text-slate-500 ${className}`}>
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-indigo-600 border-r-transparent" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

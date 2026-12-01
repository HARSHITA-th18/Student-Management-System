export default function StatCard({ label, value, icon: Icon, color = 'from-indigo-500 to-indigo-700' }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between p-5">
        <div><p className="text-sm text-slate-500">{label}</p><p className="mt-1 text-3xl font-bold text-slate-900">{value}</p></div>
        {Icon && <div className={`grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ${color} text-white`}><Icon /></div>}
      </div>
      <div className="h-1 bg-gradient-to-r from-indigo-500/20 to-purple-500/20" />
    </div>
  );
}

export default function Table({
  columns,
  rows,
  rowKey = '_id',
  emptyMessage = 'No records found.',
}) {
  if (!rows.length) return <div className="p-10 text-center text-sm text-slate-500">{emptyMessage}</div>;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
          <tr>{columns.map((column) => <th key={column.key} scope="col" className="whitespace-nowrap px-5 py-4">{column.label}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((row, index) => (
            <tr key={row[rowKey] || index} className="hover:bg-slate-50">
              {columns.map((column) => (
                <td key={column.key} className={`px-5 py-4 ${column.className || ''}`}>
                  {column.render ? column.render(row) : row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
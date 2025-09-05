export default function StatCard({ title, value, sub }) {
  return (
    <div className="p-3 border rounded bg-white dark:bg-gray-800 text-center">
      <div className="text-sm text-gray-500 dark:text-gray-200">{title}</div>
      <div className="text-xl font-semibold text-gray-800 dark:text-gray-100 mt-1">{value}</div>
      <div className="text-xs text-gray-400 mt-1">{sub}</div>
    </div>
  );
}

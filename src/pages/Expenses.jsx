export default function Expenses() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mt-2">Expenses</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">Manage and track all your expenses.</p>
        </div>
        <button className="px-5 py-2.5 bg-brand-600 text-white rounded-xl shadow-sm hover:bg-brand-700 transition font-medium hover:shadow-brand-500/30">
          Add Expense
        </button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="p-10 text-center text-gray-500 dark:text-gray-400">
          List functionality coming up next.
        </div>
      </div>
    </div>
  );
}

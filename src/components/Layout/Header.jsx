import { Menu, Moon, Sun, LogOut, Bell, Search, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Header({ theme, toggleTheme, onLogout, setSidebarOpen }) {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between h-20 px-4 sm:px-6 lg:px-8 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-colors">
      <div className="flex items-center flex-1 gap-6">
        <button
          onClick={() => setSidebarOpen(true)}
          className="p-2 -ml-2 text-gray-400 rounded-xl lg:hidden hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-colors"
        >
          <Menu className="w-6 h-6" />
        </button>
        
        <div className="flex-1 max-w-lg hidden sm:block relative group">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400 group-focus-within:text-brand-500 transition-colors" />
          </div>
          <input
            className="block w-full pl-11 pr-3 py-2.5 border border-gray-200/80 dark:border-gray-700/80 rounded-2xl leading-5 bg-gray-50 dark:bg-gray-800/50 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:bg-white dark:focus:bg-gray-900 focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 sm:text-sm transition-all shadow-sm"
            placeholder="Search expenses, tags, or categories (Press '/')"
            type="search"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4 ml-4">
        <button 
          onClick={() => navigate('/expenses')}
          className="hidden sm:flex items-center gap-2 px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium rounded-xl shadow-sm shadow-brand-500/30 hover:shadow-brand-500/40 transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>New Expense</span>
        </button>
        
        <div className="h-8 w-px bg-gray-200 dark:bg-gray-700 hidden sm:block mx-1"></div>

        <button className="p-2.5 text-gray-400 rounded-xl hover:text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-gray-900"></span>
        </button>

        <button
          onClick={toggleTheme}
          className="p-2.5 text-gray-400 rounded-xl hover:text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          {theme === 'dark' ? <Sun className="w-5 h-5 dark:text-gray-300" /> : <Moon className="w-5 h-5" />}
        </button>

        <button
          onClick={onLogout}
          className="flex items-center gap-3 p-1.5 sm:pl-3 text-sm font-medium text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors border border-transparent hover:border-gray-200 dark:hover:border-gray-700 ml-1"
        >
          <span className="hidden sm:block">User Admin</span>
          <img className="h-9 w-9 rounded-full border-2 border-brand-100 dark:border-brand-900/50 p-0.5 object-cover" src="https://ui-avatars.com/api/?name=User+Admin&background=0284c7&color=fff&bold=true" alt="" />
        </button>
      </div>
    </header>
  );
}

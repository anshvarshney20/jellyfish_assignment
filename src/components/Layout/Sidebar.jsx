import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Receipt, PieChart, Settings, X, Fingerprint } from 'lucide-react';

export default function Sidebar({ isOpen, setIsOpen }) {
  const navigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Expenses', href: '/expenses', icon: Receipt },
    { name: 'Analytics', href: '/analytics', icon: PieChart },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 z-20 bg-gray-900/80 backdrop-blur-sm lg:hidden transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      <div className={`
        fixed inset-y-0 left-0 z-30 w-72 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 
        transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} shadow-2xl lg:shadow-none
      `}>
        <div className="flex items-center justify-between h-20 px-6 border-b border-gray-100 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 backdrop-blur-md">
          <div className="flex items-center gap-3 pointer-events-none">
            <div className="p-2 bg-gradient-to-br from-brand-500 to-indigo-600 rounded-xl text-white shadow-lg shadow-brand-500/30">
              <Fingerprint className="w-7 h-7" />
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">Jellyfish</span>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-xl lg:hidden text-gray-400 hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="p-4 space-y-2 mt-4">
          <div className="px-4 mb-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Main Nav</div>
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) => `
                group flex items-center px-4 py-3.5 text-sm font-medium rounded-2xl transition-all duration-200 relative overflow-hidden
                ${isActive 
                  ? 'bg-brand-50/80 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300 shadow-sm border border-brand-100/50 dark:border-brand-500/20' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-700/50 dark:hover:text-white border border-transparent'}
              `}
              onClick={() => setIsOpen(false)}
            >
              {({ isActive }) => (
                <>
                  {isActive && <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-500 rounded-r-full" />}
                  <item.icon className={`mr-4 flex-shrink-0 h-5 w-5 transition-transform group-hover:scale-110 ${isActive ? 'text-brand-600 dark:text-brand-400' : 'text-gray-400 group-hover:text-gray-500 dark:group-hover:text-gray-300'}`} />
                  {item.name}
                </>
              )}
            </NavLink>
          ))}
        </nav>
        
        <div className="absolute bottom-0 w-full p-4 border-t border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
          <div className="bg-gradient-to-br from-brand-600 to-indigo-700 rounded-2xl p-4 text-white shadow-lg relative overflow-hidden group border border-brand-500/20 cursor-pointer hover:shadow-brand-500/25 transition-all">
            <div className="absolute -right-4 -top-4 w-16 h-16 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-all"></div>
            <h4 className="font-semibold text-sm mb-1">Upgrade to Pro</h4>
            <p className="text-xs text-brand-100/80">Get advanced analytics and exports.</p>
          </div>
        </div>
      </div>
    </>
  );
}

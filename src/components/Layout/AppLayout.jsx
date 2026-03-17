import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

export default function AppLayout({ theme, toggleTheme, onLogout }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex dark:bg-gray-900/95 transition-colors duration-200">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      
      <div className="flex-1 flex flex-col min-w-0 transition-all duration-300 h-screen overflow-hidden">
        <Header 
          theme={theme} 
          toggleTheme={toggleTheme} 
          onLogout={onLogout} 
          setSidebarOpen={setSidebarOpen} 
        />
        
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto w-full relative">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

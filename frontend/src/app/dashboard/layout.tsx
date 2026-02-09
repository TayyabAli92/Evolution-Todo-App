'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';

const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading, isAuthenticated, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // TEMPORARILY DISABLED AUTH REDIRECT LOGIC
  // useEffect(() => {
  //   if (!loading && !isAuthenticated) {
  //     router.push('/auth/login');
  //   }
  // }, [isAuthenticated, loading, router]);

  const handleLogout = async () => {
    await logout();
    // Temporarily commented out redirect after logout
    // router.push('/auth/login');
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64 bg-gray-900">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.5)]"></div>
      </div>
    );
  }

  // TEMPORARILY ALLOW ACCESS WITHOUT AUTH CHECK
  // if (!isAuthenticated) {
  //   return (
  //     <div className="flex justify-center items-center h-64">
  //       <div className="text-lg text-gray-600">Redirecting to login...</div>
  //     </div>
  //   );
  // }

  // Temporarily treat all users as authenticated for testing
  const tempIsAuthenticated = true;
  if (!tempIsAuthenticated) {
    return (
      <div className="flex justify-center items-center h-64 bg-gray-900">
        <div className="text-lg text-cyan-300 font-mono">&gt; Redirecting to login...</div>
      </div>
    );
  }

  // For dashboard sub-pages, show sidebar; for main dashboard page, just render children
  const isMainDashboard = pathname === '/dashboard';

  if (isMainDashboard) {
    // For main dashboard page, just render children without sidebar
    return <div className="bg-gray-900 min-h-screen">{children}</div>;
  }

  // For sub-pages like /dashboard/todos or /dashboard/categories, show sidebar
  return (
    <div className="min-h-screen bg-gray-900">
      {/* Mobile sidebar toggle */}
      <div className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:hidden fixed inset-y-0 z-40 w-64 bg-gradient-to-b from-gray-900 to-gray-800 shadow-[0_0_40px_rgba(139,92,246,0.3)] border-r-2 border-purple-500/50 transform transition-transform duration-300 ease-in-out`}>
        <div className="flex items-center justify-between p-4 border-b-2 border-cyan-500/30">
          <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent font-mono">
            TODO_APP
          </h1>
          <button
            onClick={() => setSidebarOpen(false)}
            className="p-2 rounded-md text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/20 transition-all duration-300 border border-transparent hover:border-cyan-500/50"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <nav className="mt-5 px-2 space-y-2">
          <Link
            href="/dashboard"
            className={`flex items-center px-4 py-3 text-base font-bold font-mono ${
              pathname === '/dashboard' 
                ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300 border-l-4 border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.3)]' 
                : 'text-gray-400 hover:bg-purple-500/10 hover:text-cyan-300 border-l-4 border-transparent hover:border-purple-500/50'
            } rounded-lg transition-all duration-300`}
          >
            <svg className="mr-3 h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            DASHBOARD
          </Link>
          <Link
            href="/dashboard/todos"
            className={`flex items-center px-4 py-3 text-base font-bold font-mono ${
              pathname === '/dashboard/todos' 
                ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300 border-l-4 border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.3)]' 
                : 'text-gray-400 hover:bg-purple-500/10 hover:text-cyan-300 border-l-4 border-transparent hover:border-purple-500/50'
            } rounded-lg transition-all duration-300`}
          >
            <svg className="mr-3 h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            TODOS
          </Link>
          <Link
            href="/dashboard/categories"
            className={`flex items-center px-4 py-3 text-base font-bold font-mono ${
              pathname === '/dashboard/categories' 
                ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300 border-l-4 border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.3)]' 
                : 'text-gray-400 hover:bg-purple-500/10 hover:text-cyan-300 border-l-4 border-transparent hover:border-purple-500/50'
            } rounded-lg transition-all duration-300`}
          >
            <svg className="mr-3 h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            CATEGORIES
          </Link>
        </nav>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0">
        <div className="flex-1 flex flex-col min-h-0 border-r-2 border-purple-500/50 bg-gradient-to-b from-gray-900 to-gray-800 shadow-[0_0_40px_rgba(139,92,246,0.3)]">
          <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
            <div className="flex items-center flex-shrink-0 px-4 pb-4 border-b-2 border-cyan-500/30">
              <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent font-mono animate-pulse">
                TODO_APP
              </h1>
            </div>
            <nav className="mt-8 flex-1 px-2 space-y-2">
              <Link
                href="/dashboard"
                className={`flex items-center px-4 py-3 text-base font-bold font-mono ${
                  pathname === '/dashboard' 
                    ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300 border-l-4 border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.3)]' 
                    : 'text-gray-400 hover:bg-purple-500/10 hover:text-cyan-300 border-l-4 border-transparent hover:border-purple-500/50'
                } rounded-lg transition-all duration-300`}
              >
                <svg className="mr-3 h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                DASHBOARD
              </Link>
              <Link
                href="/dashboard/todos"
                className={`flex items-center px-4 py-3 text-base font-bold font-mono ${
                  pathname === '/dashboard/todos' 
                    ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300 border-l-4 border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.3)]' 
                    : 'text-gray-400 hover:bg-purple-500/10 hover:text-cyan-300 border-l-4 border-transparent hover:border-purple-500/50'
                } rounded-lg transition-all duration-300`}
              >
                <svg className="mr-3 h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                TODOS
              </Link>
              <Link
                href="/dashboard/categories"
                className={`flex items-center px-4 py-3 text-base font-bold font-mono ${
                  pathname === '/dashboard/categories' 
                    ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300 border-l-4 border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.3)]' 
                    : 'text-gray-400 hover:bg-purple-500/10 hover:text-cyan-300 border-l-4 border-transparent hover:border-purple-500/50'
                } rounded-lg transition-all duration-300`}
              >
                <svg className="mr-3 h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
                CATEGORIES
              </Link>
            </nav>
          </div>
          <div className="flex-shrink-0 flex flex-col border-t-2 border-cyan-500/30 p-4 space-y-3 bg-gray-900/50">
            <div className="flex items-center px-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border-2 border-cyan-400/50 flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.2)]">
                <svg className="w-6 h-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm font-bold text-cyan-300 font-mono">
                  {user?.first_name || user?.email}
                </p>
                <p className="text-xs font-medium text-purple-400 font-mono">MEMBER_ACCESS</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full px-4 py-2 text-sm font-bold text-red-400 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-all duration-300 text-left border-2 border-red-500/50 hover:border-red-400 shadow-[0_0_15px_rgba(239,68,68,0.2)] hover:shadow-[0_0_25px_rgba(239,68,68,0.4)] font-mono"
            >
              &gt; LOGOUT
            </button>
          </div>
        </div>
      </div>

      <div className="lg:pl-64 flex flex-col flex-1 bg-gray-900">
        {/* Mobile menu button */}
        <div className="lg:hidden fixed top-0 left-0 right-0 z-30 bg-gradient-to-r from-gray-900 to-gray-800 border-b-2 border-purple-500/50 shadow-[0_0_20px_rgba(139,92,246,0.2)]">
          <div className="flex items-center justify-between p-4">
            <h1 className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent font-mono">
              TODO_APP
            </h1>
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-md text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/20 transition-all duration-300 border border-transparent hover:border-cyan-500/50"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Main content - adjusted padding to account for the header */}
        <main className="flex-1 pt-16 lg:pt-0">
          <div className="py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
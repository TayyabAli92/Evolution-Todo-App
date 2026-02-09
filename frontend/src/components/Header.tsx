'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useState, useEffect } from 'react';

export default function Header() {
  const pathname = usePathname();
  const { user, loading, isAuthenticated, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleLogout = async () => {
    await logout();
  };

  // Define navigation items based on authentication status
  // Use isMounted to prevent hydration mismatches
  // During SSR, show unauthenticated items first to prevent mismatches
  const navItems = !isMounted
    ? [
        { name: 'Home', href: '/' },
        { name: 'Features', href: '/features' },
        { name: 'About', href: '/about' },
      ] // Show default items during SSR to prevent mismatches
    : isAuthenticated
      ? [
          { name: 'Dashboard', href: '/dashboard' },
          { name: 'Todos', href: '/todos' },
          { name: 'Categories', href: '/categories' },
        ]
      : [
          { name: 'Home', href: '/' },
          { name: 'Features', href: '/features' },
          { name: 'About', href: '/about' },
        ];

  const authNavItems = !isMounted
    ? [
        { name: 'Sign In', href: '/auth/login' },
        { name: 'Sign Up', href: '/auth/register' },
      ] // Show default items during SSR to prevent mismatches
    : isAuthenticated
      ? [
          { name: `Hi, ${user?.first_name || user?.email || 'User'}`, href: '/profile' },
          { name: 'Logout', onClick: handleLogout, href: '#' },
        ]
      : [
          { name: 'Sign In', href: '/auth/login' },
          { name: 'Sign Up', href: '/auth/register' },
        ];

  return (
    <header className="sticky top-0 z-50 transition-all duration-300">
      {/* Cyberpunk backdrop with blur */}
      <div className="absolute inset-0 bg-slate-900/95 backdrop-blur-xl border-b-2 border-cyan-500/30">
        {/* Animated scanline effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent animate-scanline-header pointer-events-none"></div>
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-10" 
             style={{
               backgroundImage: `
                 linear-gradient(rgba(6, 182, 212, 0.3) 1px, transparent 1px),
                 linear-gradient(90deg, rgba(6, 182, 212, 0.3) 1px, transparent 1px)
               `,
               backgroundSize: '20px 20px'
             }}>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center group">
              <div className="relative">
                {/* Glowing icon */}
                <div className="absolute inset-0 bg-cyan-500/30 blur-xl rounded-full scale-0 group-hover:scale-150 transition-all duration-500"></div>
                <svg xmlns="http://www.w3.org/2000/svg" 
                     className="h-10 w-10 text-cyan-400 mr-3 transition-all duration-300 group-hover:scale-110 group-hover:rotate-12 relative z-10" 
                     fill="none" 
                     viewBox="0 0 24 24" 
                     stroke="currentColor"
                     style={{ filter: 'drop-shadow(0 0 8px rgba(6, 182, 212, 0.8))' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 tracking-tight group-hover:from-cyan-300 group-hover:to-blue-300 transition-all duration-300"
                      style={{ textShadow: '0 0 20px rgba(6, 182, 212, 0.5)' }}>
                  Evolution Todo
                </span>
                <span className="text-xs text-cyan-500/70 font-mono tracking-wider">v2.0.0 QUANTUM</span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="relative group px-5 py-2.5 overflow-hidden"
              >
                {/* Active state background */}
                {isMounted && pathname === item.href && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-lg"></div>
                    <div className="absolute inset-0 border-2 border-cyan-500/50 rounded-lg"></div>
                    <div className="absolute inset-0 bg-cyan-500/10 blur-md rounded-lg"></div>
                  </>
                )}
                
                {/* Hover effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/20 to-cyan-500/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 rounded-lg"></div>
                
                <span className={`relative z-10 text-sm font-bold uppercase tracking-wider transition-all duration-300 ${
                  isMounted && pathname === item.href
                    ? 'text-cyan-400'
                    : 'text-cyan-100 group-hover:text-cyan-400'
                }`}
                      style={isMounted && pathname === item.href ? { textShadow: '0 0 10px rgba(6, 182, 212, 0.8)' } : {}}>
                  {item.name}
                </span>

                {/* Bottom neon line on active */}
                {isMounted && pathname === item.href && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-500 to-transparent animate-neon-flow"></div>
                )}
              </Link>
            ))}
          </nav>

          {/* Auth and User Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {isMounted && isAuthenticated ? (
              <div className="flex items-center space-x-4">
                {/* Welcome message with neon effect */}
                <span className="text-sm text-cyan-400 font-mono px-4 py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30"
                      style={{ textShadow: '0 0 10px rgba(6, 182, 212, 0.5)' }}>
                  ⚡ {user?.first_name || user?.email}
                </span>
                
                {/* Dashboard button */}
                <Link href="/dashboard" className="group relative">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg blur opacity-60 group-hover:opacity-100 transition duration-500"></div>
                  <button className="relative px-6 py-2.5 bg-slate-900 rounded-lg border border-cyan-500/50 group-hover:border-cyan-400 transition-all duration-300 flex items-center space-x-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                    <span className="text-cyan-400 font-bold text-sm uppercase tracking-wider">Dashboard</span>
                  </button>
                </Link>
                
                {/* Logout button */}
                <button
                  onClick={handleLogout}
                  className="group relative px-5 py-2.5 rounded-lg border border-red-500/50 hover:border-red-400 bg-red-500/10 hover:bg-red-500/20 transition-all duration-300 flex items-center space-x-2"
                >
                  <span className="text-red-400 font-bold text-sm uppercase tracking-wider">Logout</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-red-400 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                </button>
              </div>
            ) : (
              <div className="flex space-x-3">
                {/* Sign In button */}
                <Link href="/auth/login" className="group relative">
                  <button className="relative px-6 py-2.5 rounded-lg border border-cyan-500/50 hover:border-cyan-400 bg-cyan-500/10 hover:bg-cyan-500/20 transition-all duration-300 flex items-center space-x-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                    </svg>
                    <span className="text-cyan-400 font-bold text-sm uppercase tracking-wider">Sign In</span>
                  </button>
                </Link>
                
                {/* Sign Up button with premium glow */}
                <Link href="/auth/register" className="group relative">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-lg blur opacity-60 group-hover:opacity-100 transition duration-500 animate-tilt"></div>
                  <button className="relative px-6 py-2.5 bg-slate-900 rounded-lg flex items-center space-x-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                    </svg>
                    <span className="text-cyan-400 group-hover:text-cyan-300 font-bold text-sm uppercase tracking-wider transition-colors duration-300">Sign Up</span>
                  </button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center">
            <button
              type="button"
              className="relative inline-flex items-center justify-center p-3 rounded-lg border border-cyan-500/50 hover:border-cyan-400 bg-cyan-500/10 hover:bg-cyan-500/20 transition-all duration-300"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className="sr-only">Open main menu</span>
              {/* Animated cyberpunk hamburger icon */}
              <div className="relative w-6 h-6">
                <div className={`absolute top-1 left-0 w-full h-0.5 bg-cyan-400 rounded-full transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2.5 bg-red-400' : ''}`}
                     style={{ boxShadow: '0 0 10px rgba(6, 182, 212, 0.8)' }}></div>
                <div className={`absolute top-3 left-0 w-full h-0.5 bg-cyan-400 rounded-full transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}
                     style={{ boxShadow: '0 0 10px rgba(6, 182, 212, 0.8)' }}></div>
                <div className={`absolute top-5 left-0 w-full h-0.5 bg-cyan-400 rounded-full transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2.5 bg-red-400' : ''}`}
                     style={{ boxShadow: '0 0 10px rgba(6, 182, 212, 0.8)' }}></div>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden animate-fade-in-down">
            <div className="pt-4 pb-3 space-y-2 backdrop-blur-xl bg-slate-900/95 border-2 border-cyan-500/30 rounded-2xl m-2 mt-4 p-4 relative overflow-hidden">
              {/* Scanline effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent animate-scanline-fast pointer-events-none"></div>
              
              {navItems.map((item, index) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`relative block pl-4 pr-4 py-3 border-l-4 text-base font-bold uppercase tracking-wider transition-all duration-300 rounded-r-lg overflow-hidden group ${
                    isMounted && pathname === item.href
                      ? 'border-cyan-500 bg-cyan-500/20 text-cyan-400'
                      : 'border-transparent text-cyan-100 hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:text-cyan-400'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{
                    animationDelay: `${index * 50}ms`,
                    textShadow: isMounted && pathname === item.href ? '0 0 10px rgba(6, 182, 212, 0.8)' : 'none'
                  }}
                >
                  {/* Hover sweep effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  <span className="relative z-10">{item.name}</span>
                </Link>
              ))}
            </div>
            
            <div className="pt-4 pb-3 backdrop-blur-xl bg-slate-900/95 border-2 border-cyan-500/30 rounded-2xl m-2 mb-4 p-4 relative overflow-hidden">
              {/* Scanline effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent animate-scanline-fast pointer-events-none"></div>
              
              <div className="flex flex-col space-y-3">
                {authNavItems.map((item, index) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={(e) => {
                      if (item.onClick) {
                        e.preventDefault();
                        item.onClick();
                      }
                      setMobileMenuOpen(false);
                    }}
                    className="group relative px-4 py-3 rounded-lg border border-cyan-500/50 hover:border-cyan-400 bg-cyan-500/10 hover:bg-cyan-500/20 text-center font-bold uppercase tracking-wider transition-all duration-300 overflow-hidden"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {/* Hover sweep */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                    
                    <span className="relative text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300 text-sm">
                      {item.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx global>{`
        @keyframes scanline-header {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(100%);
          }
        }

        @keyframes neon-flow {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        @keyframes fade-in-down {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes scanline-fast {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(100%);
          }
        }

        @keyframes tilt {
          0%, 100% {
            transform: rotate(0deg);
          }
          25% {
            transform: rotate(1deg);
          }
          75% {
            transform: rotate(-1deg);
          }
        }

        .animate-scanline-header {
          animation: scanline-header 8s linear infinite;
        }

        .animate-neon-flow {
          animation: neon-flow 3s linear infinite;
        }

        .animate-fade-in-down {
          animation: fade-in-down 0.3s ease-out forwards;
        }

        .animate-scanline-fast {
          animation: scanline-fast 3s linear infinite;
        }

        .animate-tilt {
          animation: tilt 10s ease-in-out infinite;
        }
      `}</style>
    </header>
  );
}
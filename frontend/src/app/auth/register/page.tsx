'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { UserRegistration } from '../../../types';
import { useAuth } from '../../../context/AuthContext';
import Link from 'next/link';
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';

const RegisterPage: React.FC = () => {
  const { register, loading: authLoading } = useAuth();
  const [formData, setFormData] = useState<UserRegistration>({
    email: '',
    password: '',
    confirmPassword: '',
    username: '',
    first_name: '',
    last_name: ''
  });
  const [fullName, setFullName] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [passwordVisible, setPasswordVisible] = useState<boolean>(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState<boolean>(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === 'fullName') {
      setFullName(value);
    } else {
      setFormData(prev => {
        const updatedFormData = {
          ...prev,
          [name]: value
        };

        if (name === 'password' || name === 'confirmPassword') {
          const trimmedPassword = updatedFormData.password.trim();
          const trimmedConfirmPassword = updatedFormData.confirmPassword.trim();

          if (trimmedPassword && trimmedConfirmPassword && trimmedPassword !== trimmedConfirmPassword) {
            setError('Passwords do not match');
          } else if (trimmedPassword === trimmedConfirmPassword && error === 'Passwords do not match') {
            setError(null);
          }
        }

        return updatedFormData;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (formData.password.trim() !== formData.confirmPassword.trim()) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      const firstName = fullName.split(' ')[0] || '';
      const lastName = fullName.split(' ').slice(1).join(' ') || '';

      await register(formData.email, formData.password.trim(), firstName, lastName);

      // Store token in localStorage (this is done in the authUtils)
      // The auth context should already be updated with the user data

      // Navigate to dashboard
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Cyberpunk Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900"></div>
        
        {/* Animated grid */}
        <div className="absolute inset-0 opacity-10" 
             style={{
               backgroundImage: `
                 linear-gradient(rgba(6, 182, 212, 0.3) 1px, transparent 1px),
                 linear-gradient(90deg, rgba(6, 182, 212, 0.3) 1px, transparent 1px)
               `,
               backgroundSize: '50px 50px',
               animation: 'gridMove 20s linear infinite'
             }}>
        </div>

        {/* Holographic orbs */}
        <div className="absolute top-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px] animate-float-1"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px] animate-float-2"></div>
        
        {/* Scanline effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent animate-scanline pointer-events-none"></div>
      </div>

      <div className="max-w-md w-full space-y-8 relative z-10 animate-fade-in-up">
        {/* Cyberpunk Card */}
        <div className="relative group">
          {/* Outer glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 via-cyan-500 to-blue-500 rounded-3xl blur-lg opacity-30 group-hover:opacity-50 transition duration-500"></div>
          
          {/* Main card */}
          <div className="relative backdrop-blur-xl bg-slate-900/90 border-2 border-cyan-500/30 rounded-3xl overflow-hidden">
            {/* Scanline on card */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent animate-scanline-fast pointer-events-none"></div>

            {/* Header Section */}
            <div className="relative p-10 text-center overflow-hidden border-b-2 border-cyan-500/30">
              {/* Background glow */}
              <div className="absolute inset-0 bg-gradient-to-b from-purple-500/10 to-transparent"></div>
              
              {/* Icon with glow */}
              <div className="relative z-10 mx-auto h-20 w-20 rounded-2xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border-2 border-purple-500/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <div className="absolute inset-0 bg-purple-500/20 rounded-2xl blur-xl animate-pulse-slow"></div>
                <svg xmlns="http://www.w3.org/2000/svg" 
                     className="h-10 w-10 text-purple-400 relative z-10" 
                     fill="none" 
                     viewBox="0 0 24 24" 
                     stroke="currentColor"
                     style={{ filter: 'drop-shadow(0 0 8px rgba(168, 85, 247, 0.8))' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
              </div>

              <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-3 animate-neon-pulse"
                  style={{ textShadow: '0 0 20px rgba(168, 85, 247, 0.5)' }}>
                Create Account
              </h2>
              
              <div className="h-1 w-32 mx-auto bg-gradient-to-r from-transparent via-purple-500 to-transparent rounded-full mb-4"></div>
              
              <p className="text-cyan-100/70 font-mono text-sm tracking-wider">
                NEW USER REGISTRATION PROTOCOL
              </p>
            </div>

            {/* Form Section */}
            <div className="px-10 pb-10 pt-8 relative">
              <form className="space-y-5" onSubmit={handleSubmit}>
                {/* Error Message */}
                {error && (
                  <div className="relative rounded-xl bg-red-500/10 border-2 border-red-500/50 p-4 backdrop-blur-sm animate-shake">
                    <div className="absolute inset-0 bg-red-500/5 blur-xl"></div>
                    <div className="relative flex items-center text-red-400 font-mono text-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span style={{ textShadow: '0 0 10px rgba(239, 68, 68, 0.8)' }}>
                        {error}
                      </span>
                    </div>
                  </div>
                )}

                {/* Full Name Field */}
                <div className="space-y-2">
                  <label htmlFor="fullName" className="block text-sm font-bold text-cyan-400 uppercase tracking-wider mb-2"
                         style={{ textShadow: '0 0 10px rgba(6, 182, 212, 0.5)' }}>
                    <span className="inline-block w-2 h-2 bg-cyan-500 rounded-full mr-2 animate-pulse-fast"
                          style={{ boxShadow: '0 0 8px rgba(6, 182, 212, 0.8)' }}></span>
                    Full Name
                  </label>
                  <div className="relative group/input">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <svg xmlns="http://www.w3.org/2000/svg" 
                           className="h-5 w-5 text-cyan-400/70" 
                           fill="none" 
                           viewBox="0 0 24 24" 
                           stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    
                    <div className="absolute -inset-0.5 rounded-xl blur opacity-0 group-hover/input:opacity-100 transition duration-500 bg-cyan-500/30"></div>
                    
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      className="relative block w-full pl-12 pr-4 py-3 border-2 border-cyan-500/30 bg-slate-800/50 text-cyan-100 placeholder-cyan-500/30 rounded-xl focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/50 transition duration-300 text-sm backdrop-blur-sm font-mono"
                      placeholder="enter.full.name"
                      value={fullName}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Email Field */}
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-sm font-bold text-cyan-400 uppercase tracking-wider mb-2"
                         style={{ textShadow: '0 0 10px rgba(6, 182, 212, 0.5)' }}>
                    <span className="inline-block w-2 h-2 bg-cyan-500 rounded-full mr-2 animate-pulse-fast"
                          style={{ boxShadow: '0 0 8px rgba(6, 182, 212, 0.8)' }}></span>
                    Email Address
                  </label>
                  <div className="relative group/input">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <svg xmlns="http://www.w3.org/2000/svg" 
                           className="h-5 w-5 text-cyan-400/70" 
                           fill="none" 
                           viewBox="0 0 24 24" 
                           stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    
                    <div className="absolute -inset-0.5 rounded-xl blur opacity-0 group-hover/input:opacity-100 transition duration-500 bg-cyan-500/30"></div>
                    
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      className="relative block w-full pl-12 pr-4 py-3 border-2 border-cyan-500/30 bg-slate-800/50 text-cyan-100 placeholder-cyan-500/30 rounded-xl focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/50 transition duration-300 text-sm backdrop-blur-sm font-mono"
                      placeholder="user@quantum.net"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div className="space-y-2">
                  <label htmlFor="password" className="block text-sm font-bold text-cyan-400 uppercase tracking-wider mb-2"
                         style={{ textShadow: '0 0 10px rgba(6, 182, 212, 0.5)' }}>
                    <span className="inline-block w-2 h-2 bg-cyan-500 rounded-full mr-2 animate-pulse-fast"
                          style={{ boxShadow: '0 0 8px rgba(6, 182, 212, 0.8)' }}></span>
                    Password
                  </label>
                  <div className="relative group/input">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <svg xmlns="http://www.w3.org/2000/svg" 
                           className="h-5 w-5 text-cyan-400/70" 
                           fill="none" 
                           viewBox="0 0 24 24" 
                           stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    
                    <div className="absolute -inset-0.5 rounded-xl blur opacity-0 group-hover/input:opacity-100 transition duration-500 bg-cyan-500/30"></div>
                    
                    <input
                      id="password"
                      name="password"
                      type={passwordVisible ? "text" : "password"}
                      autoComplete="current-password"
                      required
                      className="relative block w-full pl-12 pr-14 py-3 border-2 border-cyan-500/30 bg-slate-800/50 text-cyan-100 placeholder-cyan-500/30 rounded-xl focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/50 transition duration-300 text-sm backdrop-blur-sm font-mono"
                      placeholder="••••••••••••"
                      value={formData.password}
                      onChange={handleChange}
                    />
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 pr-4 flex items-center text-cyan-400/70 hover:text-cyan-300 transition-colors duration-300"
                      onClick={() => setPasswordVisible(!passwordVisible)}
                    >
                      {passwordVisible ? (
                        <EyeSlashIcon className="h-5 w-5" />
                      ) : (
                        <EyeIcon className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Confirm Password Field */}
                <div className="space-y-2">
                  <label htmlFor="confirmPassword" className="block text-sm font-bold text-cyan-400 uppercase tracking-wider mb-2"
                         style={{ textShadow: '0 0 10px rgba(6, 182, 212, 0.5)' }}>
                    <span className="inline-block w-2 h-2 bg-cyan-500 rounded-full mr-2 animate-pulse-fast"
                          style={{ boxShadow: '0 0 8px rgba(6, 182, 212, 0.8)' }}></span>
                    Confirm Password
                  </label>
                  <div className="relative group/input">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <svg xmlns="http://www.w3.org/2000/svg" 
                           className="h-5 w-5 text-cyan-400/70" 
                           fill="none" 
                           viewBox="0 0 24 24" 
                           stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    
                    <div className="absolute -inset-0.5 rounded-xl blur opacity-0 group-hover/input:opacity-100 transition duration-500 bg-cyan-500/30"></div>
                    
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={confirmPasswordVisible ? "text" : "password"}
                      className="relative block w-full pl-12 pr-14 py-3 border-2 border-cyan-500/30 bg-slate-800/50 text-cyan-100 placeholder-cyan-500/30 rounded-xl focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/50 transition duration-300 text-sm backdrop-blur-sm font-mono"
                      placeholder="••••••••••••"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                    />
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 pr-4 flex items-center text-cyan-400/70 hover:text-cyan-300 transition-colors duration-300"
                      onClick={() => setConfirmPasswordVisible(!confirmPasswordVisible)}
                    >
                      {confirmPasswordVisible ? (
                        <EyeSlashIcon className="h-5 w-5" />
                      ) : (
                        <EyeIcon className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className="group/btn relative w-full overflow-hidden"
                  >
                    {/* Outer glow */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 via-cyan-500 to-blue-500 rounded-xl blur opacity-60 group-hover/btn:opacity-100 transition duration-500"></div>
                    
                    {/* Button */}
                    <div className="relative flex justify-center items-center py-4 px-4 border-2 border-purple-500/50 text-base font-bold rounded-xl text-purple-400 bg-slate-900 hover:bg-purple-500/10 hover:border-purple-400 focus:outline-none transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-widest">
                      {/* Shine effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000"></div>
                      
                      {loading ? (
                        <span className="flex items-center relative z-10">
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-purple-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Initializing...
                        </span>
                      ) : (
                        <span className="flex items-center relative z-10">
                          <span style={{ textShadow: '0 0 10px rgba(168, 85, 247, 0.8)' }}>
                            🚀 Create Account
                          </span>
                          <svg xmlns="http://www.w3.org/2000/svg" 
                               className="h-5 w-5 ml-2 group-hover/btn:translate-x-1 transition-transform duration-300" 
                               fill="none" 
                               viewBox="0 0 24 24" 
                               stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                          </svg>
                        </span>
                      )}
                    </div>
                  </button>
                </div>
              </form>

              {/* Login Link */}
              <div className="text-center text-sm mt-8 pt-8 border-t border-cyan-500/20 relative">
                {/* Animated line */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-24 bg-gradient-to-r from-transparent via-cyan-500 to-transparent"></div>
                
                <p className="text-cyan-100/60 font-mono mb-3">
                  Already registered?
                </p>
                <Link href="/auth/login" className="group/link relative inline-flex items-center">
                  <div className="absolute -inset-2 bg-cyan-500/20 rounded-lg blur opacity-0 group-hover/link:opacity-100 transition duration-500"></div>
                  <span className="relative text-cyan-400 font-bold uppercase tracking-wider text-sm hover:text-cyan-300 transition duration-300 flex items-center">
                    <span className="relative">
                      Access Existing Account
                      <span className="absolute bottom-0 left-0 w-0 h-px bg-gradient-to-r from-cyan-500 to-blue-500 group-hover/link:w-full transition-all duration-300"></span>
                    </span>
                    <svg xmlns="http://www.w3.org/2000/svg" 
                         className="h-4 w-4 ml-2 group-hover/link:translate-x-1 transition-transform duration-300" 
                         fill="none" 
                         viewBox="0 0 24 24" 
                         stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                    </svg>
                  </span>
                </Link>
              </div>

              {/* Status Indicator */}
              <div className="mt-6 text-center">
                <div className="inline-flex items-center space-x-2 px-4 py-2 bg-slate-800/50 border border-purple-500/20 rounded-full">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
                  </span>
                  <span className="text-purple-400/70 text-xs font-mono uppercase tracking-wider">
                    Registration Portal Online
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes gridMove {
          0% { transform: translateY(0); }
          100% { transform: translateY(50px); }
        }

        @keyframes float-1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-30px, 30px) scale(1.1); }
        }

        @keyframes float-2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, -30px) scale(1.1); }
        }

        @keyframes scanline {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }

        @keyframes scanline-fast {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes neon-pulse {
          0%, 100% { filter: drop-shadow(0 0 10px rgba(168, 85, 247, 0.5)); }
          50% { filter: drop-shadow(0 0 20px rgba(168, 85, 247, 0.8)); }
        }

        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }

        @keyframes pulse-fast {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }

        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }

        .animate-float-1 {
          animation: float-1 15s ease-in-out infinite;
        }

        .animate-float-2 {
          animation: float-2 18s ease-in-out infinite;
        }

        .animate-scanline {
          animation: scanline 8s linear infinite;
        }

        .animate-scanline-fast {
          animation: scanline-fast 3s linear infinite;
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }

        .animate-neon-pulse {
          animation: neon-pulse 2s ease-in-out infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }

        .animate-pulse-fast {
          animation: pulse-fast 2s ease-in-out infinite;
        }

        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default RegisterPage;
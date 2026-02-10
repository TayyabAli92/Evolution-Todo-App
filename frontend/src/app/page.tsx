'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { apiClient } from '@/lib/api';
import { Task, Todo } from '@/types';

export default function HomePage() {
  const { isAuthenticated } = useAuth();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isAuthenticated) {
      const fetchTodos = async () => {
        try {
          const tasks = await apiClient.getTodos(0, 5);
          const sortedTodos = [...tasks].sort((a, b) => {
            const priorityOrder = { High: 3, Medium: 2, Low: 1 };
            if (priorityOrder[b.priority] !== priorityOrder[a.priority]) {
              return priorityOrder[b.priority] - priorityOrder[a.priority];
            }

            if (a.due_date && b.due_date) {
              return new Date(a.due_date).getTime() - new Date(b.due_date).getTime();
            }
            if (a.due_date) return -1;
            if (b.due_date) return 1;
            return 0;
          });

          setTodos(sortedTodos);
        } catch (error) {
          console.error('Error fetching todos:', error);
        } finally {
          setLoading(false);
        }
      };

      fetchTodos();
    } else {
      setLoading(false);
    }
  }, [isAuthenticated]);

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Cyberpunk Grid Background */}
      <div className="fixed inset-0 -z-10">
        {/* Animated cyberpunk grid */}
        <div className="absolute inset-0" 
             style={{
               backgroundImage: `
                 linear-gradient(rgba(0, 229, 255, 0.1) 2px, transparent 2px),
                 linear-gradient(90deg, rgba(0, 229, 255, 0.1) 2px, transparent 2px)
               `,
               backgroundSize: '50px 50px',
               animation: 'gridMove 20s linear infinite'
             }}>
        </div>

        {/* Neon light beams */}
        <div className="absolute top-0 left-1/4 w-1 h-full bg-gradient-to-b from-cyan-500/0 via-cyan-500/50 to-cyan-500/0 animate-beam-1"></div>
        <div className="absolute top-0 left-2/4 w-1 h-full bg-gradient-to-b from-blue-500/0 via-blue-500/50 to-blue-500/0 animate-beam-2"></div>
        <div className="absolute top-0 left-3/4 w-1 h-full bg-gradient-to-b from-purple-500/0 via-purple-500/50 to-purple-500/0 animate-beam-3"></div>

        {/* Holographic orbs */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px] animate-hologram-1"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px] animate-hologram-2"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[150px] animate-hologram-3"></div>

        {/* Scanline effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent animate-scanline pointer-events-none"></div>
      </div>

      <main>
        {/* Hero Section */}
        <section className="relative py-32 overflow-hidden">
          {/* Floating tech elements */}
          <div className="absolute top-20 left-10 w-20 h-20 border-2 border-cyan-500/30 rounded-lg animate-float-tech-1" 
               style={{ transform: 'rotate(45deg)' }}></div>
          <div className="absolute top-40 right-20 w-16 h-16 border-2 border-blue-500/30 rounded-full animate-float-tech-2"></div>
          <div className="absolute bottom-40 left-1/3 w-12 h-12 border-2 border-purple-500/30 animate-float-tech-3"
               style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center">
              {/* Cyberpunk Title */}
              <div className="relative mb-12 animate-glitch-in">
                <h1 className="text-7xl md:text-9xl font-black mb-4 relative inline-block">
                  <span className="relative">
                    {/* Glitch layers */}
                    <span className="absolute inset-0 text-cyan-500 opacity-70 animate-glitch-1" 
                          style={{ clipPath: 'polygon(0 0, 100% 0, 100% 45%, 0 45%)' }}>
                      Transform Your Productivity
                    </span>
                    <span className="absolute inset-0 text-blue-500 opacity-70 animate-glitch-2"
                          style={{ clipPath: 'polygon(0 55%, 100% 55%, 100% 100%, 0 100%)' }}>
                      Transform Your Productivity
                    </span>
                    
                    {/* Main text */}
                    <span className="relative bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 text-transparent bg-clip-text animate-neon-pulse"
                          style={{
                            textShadow: '0 0 20px rgba(6, 182, 212, 0.5), 0 0 40px rgba(59, 130, 246, 0.3), 0 0 60px rgba(147, 51, 234, 0.2)',
                            filter: 'drop-shadow(0 0 30px rgba(6, 182, 212, 0.8))'
                          }}>
                      Transform Your Productivity
                    </span>
                  </span>
                </h1>

                {/* Neon underline */}
                <div className="h-2 w-3/4 mx-auto mt-6 relative overflow-hidden rounded-full">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 opacity-30"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 animate-neon-flow"></div>
                </div>
              </div>
              
              <p className="text-xl md:text-2xl text-cyan-100 max-w-4xl mx-auto mb-16 leading-relaxed animate-fade-in-up animation-delay-200"
                 style={{
                   textShadow: '0 0 10px rgba(6, 182, 212, 0.5)'
                 }}>
                Enter the <span className="text-cyan-400 font-bold animate-neon-text">next dimension</span> of task management.
                <br />
                Powered by <span className="text-blue-400 font-bold">Evolution Todo</span> - Where efficiency meets innovation.
              </p>

              {/* Cyberpunk Buttons */}
              <div className="flex flex-col sm:flex-row gap-8 justify-center items-center animate-fade-in-up animation-delay-400">
                {!isAuthenticated ? (
                  <>
                    <Link href="/auth/register" className="group relative">
                      <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-lg blur-lg opacity-75 group-hover:opacity-100 transition duration-500 animate-tilt"></div>
                      <button className="relative px-10 py-5 bg-slate-900 rounded-lg leading-none flex items-center">
                        <span className="flex items-center space-x-3">
                          <span className="text-cyan-400 group-hover:text-cyan-300 transition duration-300 text-lg font-bold">
                            ⚡ START FREE TRIAL
                          </span>
                          <svg className="w-6 h-6 text-cyan-400 group-hover:text-cyan-300 group-hover:translate-x-2 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </svg>
                        </span>
                      </button>
                    </Link>
                    
                    <Link href="/auth/login" className="group relative">
                      <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg opacity-30 group-hover:opacity-60 transition duration-500"></div>
                      <button className="relative px-10 py-5 bg-slate-900/80 backdrop-blur-sm border border-cyan-500/50 rounded-lg group-hover:border-cyan-400 transition duration-300">
                        <span className="text-cyan-400 group-hover:text-cyan-300 transition duration-300 text-lg font-bold">
                          SIGN IN
                        </span>
                      </button>
                    </Link>
                  </>
                ) : (
                  <Link href="/dashboard" className="group relative">
                    <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-lg blur-lg opacity-75 group-hover:opacity-100 transition duration-500 animate-tilt"></div>
                    <button className="relative px-10 py-5 bg-slate-900 rounded-lg leading-none flex items-center">
                      <span className="flex items-center space-x-3">
                        <span className="text-cyan-400 group-hover:text-cyan-300 transition duration-300 text-lg font-bold">
                          🚀 GO TO DASHBOARD
                        </span>
                        <svg className="w-6 h-6 text-cyan-400 group-hover:text-cyan-300 group-hover:translate-x-2 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </span>
                    </button>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Todo Cards Section */}
        {isAuthenticated && (
          <section className="py-24 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Section Header */}
              <div className="text-center mb-20">
                <h2 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 mb-4 animate-neon-pulse"
                    style={{
                      textShadow: '0 0 20px rgba(6, 182, 212, 0.5)',
                      filter: 'drop-shadow(0 0 20px rgba(6, 182, 212, 0.6))'
                    }}>
                  Your Recent Tasks
                </h2>
                <div className="h-1 w-48 mx-auto bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full animate-neon-flow"></div>
                <p className="text-cyan-100 mt-6 text-xl" style={{ textShadow: '0 0 10px rgba(6, 182, 212, 0.3)' }}>
                  Mission Control Center
                </p>
              </div>

              {loading ? (
                <div className="flex justify-center items-center h-60">
                  <div className="relative w-32 h-32">
                    {/* Cyberpunk loader */}
                    <div className="absolute inset-0 border-4 border-cyan-500/20 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-t-cyan-500 border-r-blue-500 rounded-full animate-spin-fast"></div>
                    <div className="absolute inset-3 border-4 border-b-blue-500 border-l-purple-500 rounded-full animate-spin-reverse-fast"></div>
                    <div className="absolute inset-0 bg-cyan-500/10 rounded-full blur-xl animate-pulse-fast"></div>
                  </div>
                </div>
              ) : todos.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {todos.slice(0, 6).map((todo, index) => (
                    <div
                      key={todo.id}
                      className="group relative animate-fade-in-up"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      {/* Holographic card effect */}
                      <div className={`absolute -inset-0.5 rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition duration-500 ${
                        todo.is_completed
                          ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                          : todo.priority === 'High'
                            ? 'bg-gradient-to-r from-red-500 via-pink-500 to-orange-500'
                            : todo.priority === 'Medium'
                              ? 'bg-gradient-to-r from-yellow-500 to-orange-500'
                              : 'bg-gradient-to-r from-cyan-500 to-blue-500'
                      } animate-tilt`}></div>
                      
                      {/* Card */}
                      <div className={`relative rounded-2xl p-6 backdrop-blur-xl border-2 transition-all duration-500 group-hover:scale-105 ${
                        todo.is_completed
                          ? 'bg-slate-900/50 border-green-500/50'
                          : todo.priority === 'High'
                            ? 'bg-slate-900/50 border-red-500/50'
                            : todo.priority === 'Medium'
                              ? 'bg-slate-900/50 border-yellow-500/50'
                              : 'bg-slate-900/50 border-cyan-500/50'
                      }`}>
                        
                        {/* Scanline effect on card */}
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent animate-scanline-fast rounded-2xl pointer-events-none"></div>

                        <div className="flex items-start space-x-4 relative">
                          {/* Cyberpunk Checkbox */}
                          <div className="relative mt-1">
                            <input type="checkbox" checked={todo.is_completed} readOnly className="peer sr-only" />
                            <div className={`relative w-7 h-7 rounded border-2 transition-all duration-300 flex items-center justify-center ${
                              todo.is_completed 
                                ? 'bg-green-500/30 border-green-400 shadow-[0_0_20px_rgba(34,197,94,0.6)]' 
                                : 'border-cyan-500/50 bg-slate-800/50 group-hover:border-cyan-400'
                            }`}>
                              {todo.is_completed && (
                                <svg className="w-5 h-5 text-green-400 animate-scale-in" fill="none" viewBox="0 0 24 24" stroke="currentColor"
                                     style={{ filter: 'drop-shadow(0 0 6px rgba(34, 197, 94, 0.8))' }}>
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                                </svg>
                              )}
                            </div>
                          </div>

                          <div className="flex-1 min-w-0">
                            <h3 className={`font-bold text-lg mb-3 transition-all duration-300 ${
                              todo.is_completed
                                ? 'text-gray-400 line-through'
                                : todo.priority === 'High'
                                  ? 'text-red-400'
                                  : todo.priority === 'Medium'
                                    ? 'text-yellow-400'
                                    : 'text-cyan-400'
                            }`} style={{
                              textShadow: todo.is_completed ? 'none' : '0 0 10px currentColor'
                            }}>
                              {todo.title}
                            </h3>
                            
                            <p className="text-sm text-slate-300 mb-4 line-clamp-2">{todo.description}</p>
                            
                            <div className="flex flex-wrap items-center gap-3">
                              {/* Priority Badge */}
                              <span className={`relative px-3 py-1.5 rounded text-xs font-bold uppercase tracking-wider ${
                                todo.priority === 'High'
                                  ? 'bg-red-500/20 text-red-400 border border-red-500/50' :
                                todo.priority === 'Medium'
                                  ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/50' :
                                  'bg-green-500/20 text-green-400 border border-green-500/50'
                              }`} style={{
                                boxShadow: todo.priority === 'High'
                                  ? '0 0 15px rgba(239, 68, 68, 0.4)'
                                  : todo.priority === 'Medium'
                                    ? '0 0 15px rgba(234, 179, 8, 0.4)'
                                    : '0 0 15px rgba(34, 197, 94, 0.4)'
                              }}>
                                {todo.priority}
                              </span>
                              
                              {todo.due_date && (
                                <span className="text-xs text-cyan-300 bg-slate-800/50 border border-cyan-500/30 px-3 py-1.5 rounded">
                                  📅 {new Date(todo.due_date).toLocaleDateString()}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-24 relative">
                  {/* Empty state */}
                  <div className="max-w-lg mx-auto backdrop-blur-xl bg-slate-900/50 border-2 border-cyan-500/30 rounded-3xl p-16 relative overflow-hidden group hover:scale-105 transition-all duration-500">
                    
                    <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition duration-500"></div>
                    
                    <div className="relative">
                      <div className="mx-auto h-32 w-32 text-cyan-400/40 flex items-center justify-center mb-8">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-full w-full animate-float-slow" fill="none" viewBox="0 0 24 24" stroke="currentColor"
                             style={{ filter: 'drop-shadow(0 0 20px rgba(6, 182, 212, 0.4))' }}>
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                      </div>
                      
                      <h3 className="text-3xl font-bold text-cyan-400 mb-4 animate-neon-pulse"
                          style={{ textShadow: '0 0 20px rgba(6, 182, 212, 0.5)' }}>
                        No Tasks Yet
                      </h3>
                      <p className="text-slate-300 mb-10 text-lg">Initialize your productivity matrix</p>
                      
                      <Link href="/dashboard" className="group/btn relative inline-block">
                        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg blur-lg opacity-75 group-hover/btn:opacity-100 transition duration-500"></div>
                        <button className="relative px-8 py-4 bg-slate-900 rounded-lg flex items-center space-x-3">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                          </svg>
                          <span className="text-cyan-400 font-bold text-lg">Create First Task</span>
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Features Section */}
        <section className="py-32 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="text-center mb-24">
              <h2 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 mb-4 animate-neon-pulse"
                  style={{
                    textShadow: '0 0 20px rgba(6, 182, 212, 0.5)',
                    filter: 'drop-shadow(0 0 20px rgba(6, 182, 212, 0.6))'
                  }}>
                Powerful Features
              </h2>
              <div className="h-1 w-48 mx-auto bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full animate-neon-flow"></div>
              <p className="text-cyan-100 mt-6 text-xl" style={{ textShadow: '0 0 10px rgba(6, 182, 212, 0.3)' }}>
                Advanced productivity systems
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {[
                {
                  icon: '📋',
                  title: 'Smart Task Management',
                  description: 'Organize your tasks with priorities, due dates, and categories. Smart sorting keeps important tasks visible.',
                  color: 'cyan'
                },
                {
                  icon: '⏱️',
                  title: 'Time Tracking',
                  description: 'Track time spent on tasks and gain insights into your productivity patterns with detailed analytics.',
                  color: 'blue'
                },
                {
                  icon: '👥',
                  title: 'Team Collaboration',
                  description: 'Share tasks and collaborate with your team. Real-time updates keep everyone on the same page.',
                  color: 'purple'
                },
                {
                  icon: '🔔',
                  title: 'Smart Notifications',
                  description: 'Get timely reminders and notifications tailored to your schedule and task priorities.',
                  color: 'cyan'
                },
                {
                  icon: '🔒',
                  title: 'Secure & Private',
                  description: 'Enterprise-grade security with end-to-end encryption. Your data is protected with industry best practices.',
                  color: 'blue'
                },
                {
                  icon: '🔄',
                  title: 'Cross-Platform Sync',
                  description: 'Access your tasks anywhere, anytime. Seamless synchronization across all your devices.',
                  color: 'purple'
                }
              ].map((feature, index) => (
                <div
                  key={index}
                  className="group relative animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Feature Card */}
                  <div className={`absolute -inset-0.5 bg-gradient-to-r ${
                    feature.color === 'cyan' ? 'from-cyan-500 to-blue-500' :
                    feature.color === 'blue' ? 'from-blue-500 to-purple-500' :
                    'from-purple-500 to-pink-500'
                  } rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition duration-500`}></div>
                  
                  <div className="relative h-full backdrop-blur-xl bg-slate-900/50 border-2 border-cyan-500/30 rounded-2xl p-8 group-hover:border-cyan-400/50 transition-all duration-500 group-hover:scale-105">
                    
                    {/* Scanline */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent animate-scanline-slow rounded-2xl pointer-events-none"></div>

                    {/* Icon */}
                    <div className={`relative w-20 h-20 rounded-xl bg-gradient-to-br ${
                      feature.color === 'cyan' ? 'from-cyan-500/20 to-blue-500/20 border-cyan-500/50' :
                      feature.color === 'blue' ? 'from-blue-500/20 to-purple-500/20 border-blue-500/50' :
                      'from-purple-500/20 to-pink-500/20 border-purple-500/50'
                    } border-2 flex items-center justify-center mb-6 text-4xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}
                         style={{
                           boxShadow: `0 10px 30px -10px ${
                             feature.color === 'cyan' ? 'rgba(6, 182, 212, 0.5)' :
                             feature.color === 'blue' ? 'rgba(59, 130, 246, 0.5)' :
                             'rgba(147, 51, 234, 0.5)'
                           }`
                         }}>
                      {feature.icon}
                    </div>

                    <h3 className="text-2xl font-bold text-cyan-400 mb-4 group-hover:text-cyan-300 transition duration-300"
                        style={{ textShadow: '0 0 10px rgba(6, 182, 212, 0.5)' }}>
                      {feature.title}
                    </h3>
                    <p className="text-slate-300 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <style jsx global>{`
        @keyframes gridMove {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(50px);
          }
        }

        @keyframes beam-1 {
          0%, 100% {
            opacity: 0.3;
            transform: translateY(0);
          }
          50% {
            opacity: 0.7;
            transform: translateY(20px);
          }
        }

        @keyframes beam-2 {
          0%, 100% {
            opacity: 0.4;
            transform: translateY(0);
          }
          50% {
            opacity: 0.8;
            transform: translateY(-20px);
          }
        }

        @keyframes beam-3 {
          0%, 100% {
            opacity: 0.3;
            transform: translateY(0);
          }
          50% {
            opacity: 0.6;
            transform: translateY(15px);
          }
        }

        @keyframes hologram-1 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.3;
          }
          50% {
            transform: translate(30px, -30px) scale(1.2);
            opacity: 0.5;
          }
        }

        @keyframes hologram-2 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.3;
          }
          50% {
            transform: translate(-30px, 30px) scale(1.1);
            opacity: 0.5;
          }
        }

        @keyframes hologram-3 {
          0%, 100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0.2;
          }
          50% {
            transform: translate(-50%, -50%) scale(1.15);
            opacity: 0.4;
          }
        }

        @keyframes scanline {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(100%);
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

        @keyframes scanline-slow {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(100%);
          }
        }

        @keyframes glitch-in {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes glitch-1 {
          0%, 100% {
            transform: translateX(0);
          }
          20% {
            transform: translateX(-3px);
          }
          40% {
            transform: translateX(3px);
          }
          60% {
            transform: translateX(-3px);
          }
          80% {
            transform: translateX(3px);
          }
        }

        @keyframes glitch-2 {
          0%, 100% {
            transform: translateX(0);
          }
          20% {
            transform: translateX(3px);
          }
          40% {
            transform: translateX(-3px);
          }
          60% {
            transform: translateX(3px);
          }
          80% {
            transform: translateX(-3px);
          }
        }

        @keyframes neon-pulse {
          0%, 100% {
            filter: drop-shadow(0 0 20px rgba(6, 182, 212, 0.6));
          }
          50% {
            filter: drop-shadow(0 0 40px rgba(6, 182, 212, 1));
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

        @keyframes neon-text {
          0%, 100% {
            text-shadow: 0 0 10px rgba(6, 182, 212, 0.8);
          }
          50% {
            text-shadow: 0 0 20px rgba(6, 182, 212, 1);
          }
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

        @keyframes float-tech-1 {
          0%, 100% {
            transform: translateY(0) rotate(45deg);
          }
          50% {
            transform: translateY(-20px) rotate(45deg);
          }
        }

        @keyframes float-tech-2 {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-25px);
          }
        }

        @keyframes float-tech-3 {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-15px);
          }
        }

        @keyframes float-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes spin-fast {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes spin-reverse-fast {
          from {
            transform: rotate(360deg);
          }
          to {
            transform: rotate(0deg);
          }
        }

        @keyframes pulse-fast {
          0%, 100% {
            opacity: 0.3;
          }
          50% {
            opacity: 0.8;
          }
        }

        @keyframes scale-in {
          from {
            transform: scale(0);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }

        .animate-beam-1 {
          animation: beam-1 4s ease-in-out infinite;
        }

        .animate-beam-2 {
          animation: beam-2 5s ease-in-out infinite;
        }

        .animate-beam-3 {
          animation: beam-3 6s ease-in-out infinite;
        }

        .animate-hologram-1 {
          animation: hologram-1 15s ease-in-out infinite;
        }

        .animate-hologram-2 {
          animation: hologram-2 18s ease-in-out infinite;
        }

        .animate-hologram-3 {
          animation: hologram-3 20s ease-in-out infinite;
        }

        .animate-scanline {
          animation: scanline 8s linear infinite;
        }

        .animate-scanline-fast {
          animation: scanline-fast 3s linear infinite;
        }

        .animate-scanline-slow {
          animation: scanline-slow 10s linear infinite;
        }

        .animate-glitch-in {
          animation: glitch-in 1s ease-out;
        }

        .animate-glitch-1 {
          animation: glitch-1 2s infinite;
        }

        .animate-glitch-2 {
          animation: glitch-2 2.5s infinite;
        }

        .animate-neon-pulse {
          animation: neon-pulse 2s ease-in-out infinite;
        }

        .animate-neon-flow {
          animation: neon-flow 3s linear infinite;
        }

        .animate-neon-text {
          animation: neon-text 2s ease-in-out infinite;
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }

        .animate-tilt {
          animation: tilt 10s ease-in-out infinite;
        }

        .animate-float-tech-1 {
          animation: float-tech-1 6s ease-in-out infinite;
        }

        .animate-float-tech-2 {
          animation: float-tech-2 7s ease-in-out infinite;
        }

        .animate-float-tech-3 {
          animation: float-tech-3 8s ease-in-out infinite;
        }

        .animate-float-slow {
          animation: float-slow 4s ease-in-out infinite;
        }

        .animate-spin-fast {
          animation: spin-fast 1s linear infinite;
        }

        .animate-spin-reverse-fast {
          animation: spin-reverse-fast 1.5s linear infinite;
        }

        .animate-pulse-fast {
          animation: pulse-fast 1.5s ease-in-out infinite;
        }

        .animate-scale-in {
          animation: scale-in 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .animation-delay-200 {
          animation-delay: 200ms;
        }

        .animation-delay-400 {
          animation-delay: 400ms;
        }
      `}</style>
    </div>
  );
}
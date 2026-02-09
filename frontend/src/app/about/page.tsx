'use client';

import React from 'react';

const AboutPage = () => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Cyberpunk Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900"></div>
        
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
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent animate-scanline pointer-events-none"></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-20 animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-black mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-400 to-blue-400 animate-neon-pulse"
                  style={{ textShadow: '0 0 30px rgba(168, 85, 247, 0.5)' }}>
              About Evolution Todo
            </span>
          </h1>
          <div className="h-1 w-48 mx-auto bg-gradient-to-r from-transparent via-purple-500 to-transparent rounded-full mb-8"></div>
          <p className="text-xl md:text-2xl text-cyan-100/70 max-w-3xl mx-auto font-mono">
            A <span className="text-purple-400 font-bold">next-generation</span> task management solution
          </p>
        </div>

        {/* Problem Section */}
        <div className="relative group mb-12 animate-fade-in-up animation-delay-200">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition duration-500"></div>
          
          <div className="relative backdrop-blur-xl bg-slate-900/50 border-2 border-purple-500/30 rounded-2xl p-10 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent animate-scanline-slow pointer-events-none"></div>
            
            <div className="relative z-10">
              <h2 className="text-3xl font-bold text-purple-400 mb-6 flex items-center"
                  style={{ textShadow: '0 0 15px rgba(168, 85, 247, 0.5)' }}>
                <span className="inline-block w-2 h-2 bg-purple-500 rounded-full mr-3 animate-pulse-fast"
                      style={{ boxShadow: '0 0 8px rgba(168, 85, 247, 0.8)' }}></span>
                What Problem We Solve
              </h2>
              <p className="text-cyan-100/70 leading-relaxed mb-6 font-light">
                In today's fast-paced world, keeping track of tasks, deadlines, and responsibilities can be overwhelming.
                Traditional pen-and-paper methods or scattered digital notes often lead to missed deadlines, forgotten tasks,
                and reduced productivity. <span className="text-cyan-400 font-semibold">Evolution Todo</span> addresses these challenges by providing a centralized,
                intuitive platform for managing all your tasks efficiently.
              </p>
              <p className="text-cyan-100/70 leading-relaxed font-light">
                Our platform eliminates the chaos of scattered to-do lists by offering a <span className="text-purple-400 font-semibold">unified workspace</span> where you can
                organize, prioritize, and track your tasks with ease. Whether you're managing personal responsibilities,
                work projects, or academic assignments, Evolution Todo streamlines your workflow and helps you stay on top of everything.
              </p>
            </div>
          </div>
        </div>

        {/* Productivity Section */}
        <div className="relative group mb-12 animate-fade-in-up animation-delay-400">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition duration-500"></div>
          
          <div className="relative backdrop-blur-xl bg-slate-900/50 border-2 border-cyan-500/30 rounded-2xl p-10 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent animate-scanline-slow pointer-events-none"></div>
            
            <div className="relative z-10">
              <h2 className="text-3xl font-bold text-cyan-400 mb-8 flex items-center"
                  style={{ textShadow: '0 0 15px rgba(6, 182, 212, 0.5)' }}>
                <span className="inline-block w-2 h-2 bg-cyan-500 rounded-full mr-3 animate-pulse-fast"
                      style={{ boxShadow: '0 0 8px rgba(6, 182, 212, 0.8)' }}></span>
                How We Help With Productivity
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    title: 'Task Organization',
                    description: 'Categorize and prioritize tasks to focus on what matters most, ensuring important items don\'t slip through the cracks.',
                    gradient: 'from-cyan-500 to-blue-500'
                  },
                  {
                    title: 'Visual Progress Tracking',
                    description: 'See your progress at a glance with completion indicators and statistics that motivate continued productivity.',
                    gradient: 'from-blue-500 to-purple-500'
                  },
                  {
                    title: 'Time Management',
                    description: 'Set due dates and deadlines to manage your time effectively and avoid procrastination.',
                    gradient: 'from-green-500 to-emerald-500'
                  },
                  {
                    title: 'Reduced Cognitive Load',
                    description: 'Free up mental space by storing tasks digitally, allowing you to focus on execution rather than remembering.',
                    gradient: 'from-purple-500 to-pink-500'
                  }
                ].map((item, index) => (
                  <div key={index} className="group/card relative">
                    <div className={`absolute -inset-0.5 rounded-xl blur opacity-0 group-hover/card:opacity-100 transition duration-500 bg-gradient-to-r ${item.gradient}`}></div>
                    
                    <div className={`relative backdrop-blur-sm bg-slate-800/50 border border-cyan-500/20 rounded-xl p-6 overflow-hidden`}>
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent animate-scanline-fast pointer-events-none"></div>
                      
                      <div className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl ${item.gradient} opacity-10 rounded-xl`}></div>
                      
                      <h3 className="text-lg font-bold text-cyan-400 mb-3 relative z-10">{item.title}</h3>
                      <p className="text-cyan-100/60 text-sm relative z-10 font-light">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Target Audience Section */}
        <div className="relative group mb-12 animate-fade-in-up animation-delay-600">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition duration-500"></div>
          
          <div className="relative backdrop-blur-xl bg-slate-900/50 border-2 border-blue-500/30 rounded-2xl p-10 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent animate-scanline-slow pointer-events-none"></div>
            
            <div className="relative z-10">
              <h2 className="text-3xl font-bold text-blue-400 mb-8 flex items-center"
                  style={{ textShadow: '0 0 15px rgba(59, 130, 246, 0.5)' }}>
                <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mr-3 animate-pulse-fast"
                      style={{ boxShadow: '0 0 8px rgba(59, 130, 246, 0.8)' }}></span>
                Who Is It For
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    title: 'Students',
                    description: 'Manage assignments, study schedules, and exam preparation with ease',
                    icon: (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path d="M12 14l9-5-9-5-9 5 9 5z" />
                        <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                      </svg>
                    ),
                    gradient: 'from-cyan-500 to-blue-500'
                  },
                  {
                    title: 'Developers',
                    description: 'Track project milestones, bug fixes, and feature development efficiently',
                    icon: (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    ),
                    gradient: 'from-purple-500 to-pink-500'
                  },
                  {
                    title: 'Professionals',
                    description: 'Organize work tasks, meetings, and project deliverables for optimal performance',
                    icon: (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    ),
                    gradient: 'from-blue-500 to-cyan-500'
                  }
                ].map((user, index) => (
                  <div key={index} className="group/card text-center relative">
                    <div className={`absolute -inset-0.5 rounded-xl blur opacity-0 group-hover/card:opacity-100 transition duration-500 bg-gradient-to-r ${user.gradient}`}></div>
                    
                    <div className="relative backdrop-blur-sm bg-slate-800/50 border border-blue-500/20 rounded-xl p-8 overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent animate-scanline-fast pointer-events-none"></div>
                      
                      <div className={`w-20 h-20 rounded-xl bg-gradient-to-br ${user.gradient} opacity-20 flex items-center justify-center mx-auto mb-6 transition-all duration-500 group-hover/card:scale-110 group-hover/card:opacity-30 relative`}>
                        <div className="absolute inset-0 flex items-center justify-center">
                          {user.icon}
                        </div>
                        <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${user.gradient} blur-xl opacity-50`}></div>
                      </div>
                      
                      <h3 className="text-xl font-bold text-cyan-400 mb-3 relative z-10">{user.title}</h3>
                      <p className="text-cyan-100/60 text-sm relative z-10 font-light">{user.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mission Section */}
        <div className="relative group animate-fade-in-up animation-delay-800">
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 via-cyan-500 to-blue-500 rounded-3xl blur-lg opacity-40 group-hover:opacity-60 transition duration-500"></div>
          
          <div className="relative backdrop-blur-xl bg-slate-900/90 border-2 border-purple-500/30 rounded-3xl p-12 text-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent animate-scanline-fast pointer-events-none"></div>
            
            <div className="absolute inset-0 bg-gradient-to-b from-purple-500/10 to-transparent"></div>

            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-6 animate-neon-pulse"
                  style={{ textShadow: '0 0 20px rgba(168, 85, 247, 0.5)' }}>
                Our Mission
              </h2>
              
              <div className="h-1 w-32 mx-auto bg-gradient-to-r from-transparent via-purple-500 to-transparent rounded-full mb-8"></div>
              
              <p className="text-xl md:text-2xl text-cyan-100/80 mb-6 max-w-3xl mx-auto font-light">
                To empower individuals and teams to achieve their goals through <span className="text-purple-400 font-bold">intuitive task management tools</span> that simplify complexity and enhance focus.
              </p>
              <p className="text-cyan-100/60 font-mono text-sm uppercase tracking-wider">
                We believe everyone deserves a <span className="text-cyan-400 font-bold">clutter-free mind</span> and a clear path to productivity
              </p>

              {/* Status indicator */}
              <div className="mt-8 inline-flex items-center space-x-2 px-4 py-2 bg-slate-800/50 border border-purple-500/20 rounded-full">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
                </span>
                <span className="text-purple-400/70 text-xs font-mono uppercase tracking-wider">
                  Mission Active • Empowering Users
                </span>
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

        @keyframes scanline-slow {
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
          0%, 100% { filter: drop-shadow(0 0 20px rgba(168, 85, 247, 0.5)); }
          50% { filter: drop-shadow(0 0 40px rgba(168, 85, 247, 0.8)); }
        }

        @keyframes pulse-fast {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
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

        .animate-scanline-slow {
          animation: scanline-slow 10s linear infinite;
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

        .animate-pulse-fast {
          animation: pulse-fast 2s ease-in-out infinite;
        }

        .animation-delay-200 {
          animation-delay: 200ms;
        }

        .animation-delay-400 {
          animation-delay: 400ms;
        }

        .animation-delay-600 {
          animation-delay: 600ms;
        }

        .animation-delay-800 {
          animation-delay: 800ms;
        }
      `}</style>
    </div>
  );
};

export default AboutPage;
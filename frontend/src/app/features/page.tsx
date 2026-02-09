'use client';

import React from 'react';

const FeaturesPage = () => {
  const features = [
    {
      id: 1,
      title: 'Task Creation & Editing',
      description: 'Quickly create new tasks with titles, descriptions, due dates, and priority levels. Edit tasks anytime to keep your to-do list accurate and up-to-date.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      ),
      gradient: 'from-cyan-500 to-blue-500'
    },
    {
      id: 2,
      title: 'Task Completion & Status',
      description: 'Track your progress by marking tasks as complete. Visual indicators show your completion rate and help you stay motivated to reach your goals.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      id: 3,
      title: 'Tags & Categories',
      description: 'Organize your tasks with customizable tags and categories. Group related tasks together for better project management and organization.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
        </svg>
      ),
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      id: 4,
      title: 'Advanced Filters',
      description: 'Sort and filter your tasks by status (All, Completed, Pending), priority, due date, or category. Find exactly what you need in seconds.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
        </svg>
      ),
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      id: 5,
      title: 'Responsive Design',
      description: 'Access your tasks from any device. Our responsive design works seamlessly on desktop, tablet, and mobile devices for maximum convenience.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
      gradient: 'from-yellow-500 to-orange-500'
    },
    {
      id: 6,
      title: 'Fast & Clean UI',
      description: 'Enjoy a distraction-free interface designed for productivity. Smooth animations and intuitive controls make task management effortless.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      ),
      gradient: 'from-pink-500 to-rose-500'
    }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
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
        <div className="absolute top-20 left-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px] animate-float-1"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px] animate-float-2"></div>
        
        {/* Scanline effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent animate-scanline pointer-events-none"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-20 animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-black mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 animate-neon-pulse"
                  style={{ textShadow: '0 0 30px rgba(6, 182, 212, 0.5)' }}>
              Powerful Features
            </span>
          </h1>
          <div className="h-1 w-48 mx-auto bg-gradient-to-r from-transparent via-cyan-500 to-transparent rounded-full mb-8"></div>
          <p className="text-xl md:text-2xl text-cyan-100/70 max-w-3xl mx-auto font-mono">
            Advanced capabilities for <span className="text-cyan-400 font-bold">maximum productivity</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <div
              key={feature.id}
              className="group relative animate-fade-in-up"
              style={{
                animationDelay: `${index * 100}ms`,
                perspective: '1000px'
              }}
            >
              {/* Feature Card with 3D effect */}
              <div className="relative h-full transition-all duration-500 hover:scale-105 hover:-rotate-1"
                   style={{ transformStyle: 'preserve-3d' }}>
                
                {/* Multi-layer glow */}
                <div className={`absolute -inset-0.5 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-all duration-500 bg-gradient-to-r ${feature.gradient}`}></div>
                
                {/* Card content */}
                <div className="relative h-full backdrop-blur-xl bg-slate-900/50 border-2 border-cyan-500/30 rounded-2xl p-8 group-hover:border-cyan-400/50 transition-all duration-500 overflow-hidden">
                  
                  {/* Scanline effect */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent animate-scanline-slow rounded-2xl pointer-events-none"></div>

                  {/* Icon with 3D effect */}
                  <div className={`relative w-20 h-20 rounded-xl bg-gradient-to-br ${feature.gradient} opacity-20 flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:opacity-30`}
                       style={{
                         boxShadow: '0 10px 30px -10px rgba(0,0,0,0.5)',
                         transform: 'translateZ(20px)'
                       }}>
                    <div className="absolute inset-0 flex items-center justify-center">
                      {feature.icon}
                    </div>
                    
                    {/* Icon glow */}
                    <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${feature.gradient} blur-xl opacity-50`}></div>
                  </div>

                  <h3 className="text-2xl font-bold text-cyan-400 mb-4 relative z-10 group-hover:text-cyan-300 transition duration-300"
                      style={{ textShadow: '0 0 10px rgba(6, 182, 212, 0.5)' }}>
                    {feature.title}
                  </h3>
                  <p className="text-cyan-100/70 leading-relaxed relative z-10 font-light">
                    {feature.description}
                  </p>

                  {/* Decorative corner */}
                  <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl ${feature.gradient} opacity-10 rounded-2xl`}></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="relative group animate-fade-in-up animation-delay-600">
          {/* Outer glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-3xl blur-lg opacity-30 group-hover:opacity-50 transition duration-500"></div>
          
          {/* CTA Card */}
          <div className="relative backdrop-blur-xl bg-slate-900/90 border-2 border-cyan-500/30 rounded-3xl p-12 text-center overflow-hidden">
            {/* Scanline */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent animate-scanline-fast pointer-events-none"></div>
            
            {/* Background glow */}
            <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/10 to-transparent"></div>

            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 mb-6 animate-neon-pulse"
                  style={{ textShadow: '0 0 20px rgba(6, 182, 212, 0.5)' }}>
                Ready to Boost Your Productivity?
              </h2>
              
              <div className="h-1 w-40 mx-auto bg-gradient-to-r from-transparent via-cyan-500 to-transparent rounded-full mb-6"></div>
              
              <p className="text-cyan-100/70 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-mono">
                Join thousands of users who have <span className="text-cyan-400 font-bold">transformed</span> their task management
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <a href="/auth/register" className="group/btn relative">
                  <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl blur opacity-60 group-hover/btn:opacity-100 transition duration-500"></div>
                  <button className="relative px-10 py-5 bg-slate-900 rounded-xl border-2 border-cyan-500/50 hover:border-cyan-400 transition-all duration-300 flex items-center justify-center">
                    <span className="text-cyan-400 font-bold text-lg uppercase tracking-wider flex items-center"
                          style={{ textShadow: '0 0 10px rgba(6, 182, 212, 0.8)' }}>
                      ⚡ Get Started Free
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 group-hover/btn:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </span>
                  </button>
                </a>
                
                <a href="/dashboard" className="group/btn relative">
                  <button className="relative px-10 py-5 rounded-xl border-2 border-purple-500/50 bg-purple-500/10 hover:bg-purple-500/20 hover:border-purple-400 transition-all duration-300">
                    <span className="text-purple-400 font-bold text-lg uppercase tracking-wider">
                      View Demo
                    </span>
                  </button>
                </a>
              </div>

              {/* Status indicator */}
              <div className="mt-8 inline-flex items-center space-x-2 px-4 py-2 bg-slate-800/50 border border-cyan-500/20 rounded-full">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                </span>
                <span className="text-cyan-400/70 text-xs font-mono uppercase tracking-wider">
                  All Systems Operational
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
          50% { transform: translate(30px, -30px) scale(1.1); }
        }

        @keyframes float-2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-30px, 30px) scale(1.1); }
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
          0%, 100% { filter: drop-shadow(0 0 20px rgba(6, 182, 212, 0.5)); }
          50% { filter: drop-shadow(0 0 40px rgba(6, 182, 212, 0.8)); }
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

        .animation-delay-600 {
          animation-delay: 600ms;
        }
      `}</style>
    </div>
  );
};

export default FeaturesPage;
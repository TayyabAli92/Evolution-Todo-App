'use client';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t-2 border-cyan-500/30">
      {/* Cyberpunk Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900">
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

        {/* Scanline effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent animate-scanline-footer pointer-events-none"></div>

        {/* Holographic glow spots */}
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px] animate-pulse-slow"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] animate-pulse-slower"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="space-y-6">
            <div className="group">
              <h3 className="text-2xl font-black mb-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 animate-neon-pulse"
                  style={{ textShadow: '0 0 20px rgba(6, 182, 212, 0.5)' }}>
                Evolution Todo
              </h3>
              <div className="h-1 w-24 bg-gradient-to-r from-cyan-500 to-transparent rounded-full mb-4"></div>
            </div>
            
            <p className="text-cyan-100/70 text-sm leading-relaxed font-light">
              A <span className="text-cyan-400 font-semibold">quantum-powered</span> todo application with advanced task management and neural authentication.
            </p>
            
            {/* Social Icons */}
            <div className="flex space-x-4 pt-2">
              <a href="#" className="group relative">
                <div className="absolute -inset-2 bg-cyan-500/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
                <div className="relative p-3 bg-slate-800/50 border border-cyan-500/30 rounded-lg hover:border-cyan-400/50 hover:bg-cyan-500/10 transition-all duration-300">
                  <svg className="h-5 w-5 text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300" 
                       fill="currentColor" 
                       viewBox="0 0 24 24"
                       style={{ filter: 'drop-shadow(0 0 4px rgba(6, 182, 212, 0.5))' }}>
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                  </svg>
                </div>
              </a>
              
              <a href="#" className="group relative">
                <div className="absolute -inset-2 bg-cyan-500/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
                <div className="relative p-3 bg-slate-800/50 border border-cyan-500/30 rounded-lg hover:border-cyan-400/50 hover:bg-cyan-500/10 transition-all duration-300">
                  <svg className="h-5 w-5 text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300" 
                       fill="currentColor" 
                       viewBox="0 0 24 24"
                       style={{ filter: 'drop-shadow(0 0 4px rgba(6, 182, 212, 0.5))' }}>
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                </div>
              </a>

              <a href="#" className="group relative">
                <div className="absolute -inset-2 bg-cyan-500/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
                <div className="relative p-3 bg-slate-800/50 border border-cyan-500/30 rounded-lg hover:border-cyan-400/50 hover:bg-cyan-500/10 transition-all duration-300">
                  <svg className="h-5 w-5 text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300"
                       fill="currentColor"
                       viewBox="0 0 24 24"
                       style={{ filter: 'drop-shadow(0 0 4px rgba(6, 182, 212, 0.5))' }}>
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </div>
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-cyan-400 flex items-center"
                style={{ textShadow: '0 0 10px rgba(6, 182, 212, 0.5)' }}>
              <span className="inline-block w-2 h-2 bg-cyan-500 rounded-full mr-2 animate-pulse-fast"
                    style={{ boxShadow: '0 0 8px rgba(6, 182, 212, 0.8)' }}></span>
              Product
            </h4>
            <ul className="space-y-3">
              {[
                { name: 'Features', href: '/features' },
                { name: 'Pricing', href: '/pricing' },
                { name: 'Roadmap', href: '/roadmap' },
              ].map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="group relative inline-flex items-center text-cyan-100/70 hover:text-cyan-400 text-sm transition-all duration-300">
                    <span className="mr-2 text-cyan-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300"
                          style={{ textShadow: '0 0 8px rgba(6, 182, 212, 0.8)' }}>
                      →
                    </span>
                    <span className="relative">
                      {item.name}
                      <span className="absolute bottom-0 left-0 w-0 h-px bg-gradient-to-r from-cyan-500 to-blue-500 group-hover:w-full transition-all duration-300"></span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-cyan-400 flex items-center"
                style={{ textShadow: '0 0 10px rgba(6, 182, 212, 0.5)' }}>
              <span className="inline-block w-2 h-2 bg-cyan-500 rounded-full mr-2 animate-pulse-fast"
                    style={{ boxShadow: '0 0 8px rgba(6, 182, 212, 0.8)' }}></span>
              Resources
            </h4>
            <ul className="space-y-3">
              {[
                { name: 'Documentation', href: '/docs' },
                { name: 'Blog', href: '/blog' },
                { name: 'Support', href: '/support' },
              ].map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="group relative inline-flex items-center text-cyan-100/70 hover:text-cyan-400 text-sm transition-all duration-300">
                    <span className="mr-2 text-cyan-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300"
                          style={{ textShadow: '0 0 8px rgba(6, 182, 212, 0.8)' }}>
                      →
                    </span>
                    <span className="relative">
                      {item.name}
                      <span className="absolute bottom-0 left-0 w-0 h-px bg-gradient-to-r from-cyan-500 to-blue-500 group-hover:w-full transition-all duration-300"></span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-cyan-400 flex items-center"
                style={{ textShadow: '0 0 10px rgba(6, 182, 212, 0.5)' }}>
              <span className="inline-block w-2 h-2 bg-cyan-500 rounded-full mr-2 animate-pulse-fast"
                    style={{ boxShadow: '0 0 8px rgba(6, 182, 212, 0.8)' }}></span>
              Company
            </h4>
            <ul className="space-y-3">
              {[
                { name: 'About', href: '/about' },
                { name: 'Contact', href: '/contact' },
                { name: 'Careers', href: '/careers' },
              ].map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="group relative inline-flex items-center text-cyan-100/70 hover:text-cyan-400 text-sm transition-all duration-300">
                    <span className="mr-2 text-cyan-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300"
                          style={{ textShadow: '0 0 8px rgba(6, 182, 212, 0.8)' }}>
                      →
                    </span>
                    <span className="relative">
                      {item.name}
                      <span className="absolute bottom-0 left-0 w-0 h-px bg-gradient-to-r from-cyan-500 to-blue-500 group-hover:w-full transition-all duration-300"></span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-16 pt-8 border-t border-cyan-500/20 relative">
          {/* Animated line on border */}
          <div className="absolute top-0 left-0 h-px w-32 bg-gradient-to-r from-cyan-500 to-transparent animate-neon-flow"></div>
          
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 flex items-center justify-center">
                <span className="text-cyan-400 text-xs font-mono font-bold">ET</span>
              </div>
              <p className="text-cyan-100/60 text-sm font-mono">
                &copy; {new Date().getFullYear()} <span className="text-cyan-400 font-semibold">Evolution Todo</span>. All rights reserved.
              </p>
            </div>

            {/* Made with love */}
            <div className="flex items-center space-x-2 text-sm">
              <span className="text-cyan-100/60 font-light">Crafted with</span>
              <span className="text-red-500 animate-pulse-heart inline-block transform hover:scale-125 transition-transform duration-300"
                    style={{ filter: 'drop-shadow(0 0 6px rgba(239, 68, 68, 0.6))' }}>
                ❤️
              </span>
              <span className="text-cyan-100/60 font-light">for</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 font-semibold"
                    style={{ textShadow: '0 0 10px rgba(6, 182, 212, 0.5)' }}>
                productivity enthusiasts
              </span>
            </div>
          </div>

          {/* Tech Badge */}
          <div className="mt-6 text-center">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-slate-800/50 border border-cyan-500/20 rounded-full">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              <span className="text-cyan-400/80 text-xs font-mono uppercase tracking-wider">
                System Online • Quantum Core Active
              </span>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes gridMove {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(50px);
          }
        }

        @keyframes scanline-footer {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(100%);
          }
        }

        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.3;
          }
          50% {
            opacity: 0.5;
          }
        }

        @keyframes pulse-slower {
          0%, 100% {
            opacity: 0.2;
          }
          50% {
            opacity: 0.4;
          }
        }

        @keyframes neon-pulse {
          0%, 100% {
            filter: drop-shadow(0 0 10px rgba(6, 182, 212, 0.5));
          }
          50% {
            filter: drop-shadow(0 0 20px rgba(6, 182, 212, 0.8));
          }
        }

        @keyframes neon-flow {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(400%);
          }
        }

        @keyframes pulse-fast {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }

        @keyframes pulse-heart {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.2);
          }
        }

        .animate-scanline-footer {
          animation: scanline-footer 10s linear infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }

        .animate-pulse-slower {
          animation: pulse-slower 6s ease-in-out infinite;
        }

        .animate-neon-pulse {
          animation: neon-pulse 2s ease-in-out infinite;
        }

        .animate-neon-flow {
          animation: neon-flow 4s linear infinite;
        }

        .animate-pulse-fast {
          animation: pulse-fast 2s ease-in-out infinite;
        }

        .animate-pulse-heart {
          animation: pulse-heart 1.5s ease-in-out infinite;
        }
      `}</style>
    </footer>
  );
}
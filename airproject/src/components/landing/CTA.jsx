import React from 'react';
import { Link } from 'react-router-dom';

export default function CTA() {
  return (
    <section className="px-6 py-24 pb-32 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-64 bg-blue-500/5 dark:bg-blue-600/10 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-6xl mx-auto bg-slate-900 dark:bg-[#111827] rounded-[40px] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl dark:shadow-[0_30px_80px_rgba(37,99,235,0.15)] border border-transparent dark:border-[var(--border-subtle)]">
        
        <div className="relative z-10">
          <h2 className="text-4xl md:text-6xl font-[800] tracking-tight text-white dark:text-[#f8fafc] mb-6">
            Ready for cleaner air?
          </h2>
          <p className="text-lg md:text-xl text-slate-300 dark:text-[#cbd5e1] max-w-2xl mx-auto mb-10">
            Join AirIndx today and start making smarter, healthier decisions before you step outside.
          </p>
          
          <Link to="/signup" className="inline-block w-[90%] md:w-auto px-10 py-4 rounded-full bg-white dark:bg-gradient-to-r dark:from-blue-600 dark:to-blue-500 text-slate-900 dark:text-white font-bold text-lg hover:scale-105 transition-transform duration-300 shadow-xl shadow-white/10 dark:shadow-[0_10px_30px_rgba(37,99,235,0.3)] border border-transparent">
            Get Started for Free
          </Link>
        </div>

      </div>
    </section>
  );
}

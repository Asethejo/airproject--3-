import React from 'react';
import { AlertTriangle, MapPin } from 'lucide-react';

export default function Problem() {
  return (
    <section className="section-padding overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* Left Side: Illustration */}
        <div className="order-2 lg:order-1 relative w-full aspect-square max-w-md mx-auto">
          {/* Animated Heatmap Mockup */}
          <div className="absolute inset-0 bg-slate-100 dark:bg-[var(--bg-secondary)] rounded-full border border-slate-200 dark:border-[var(--border-subtle)] overflow-hidden flex items-center justify-center shadow-inner dark:shadow-none">
            
            {/* Heat zones */}
            <div className="absolute w-[120%] h-[120%] bg-gradient-to-tr from-red-500/20 via-orange-500/20 to-transparent blur-3xl animate-soft-pulse" style={{ animationDuration: '4s' }}></div>
            <div className="absolute top-1/4 right-1/4 w-1/2 h-1/2 bg-red-600/30 blur-2xl animate-soft-pulse" style={{ animationDuration: '3s', animationDelay: '1s' }}></div>
            <div className="absolute bottom-1/4 left-1/4 w-1/2 h-1/2 bg-purple-600/20 blur-2xl animate-soft-pulse" style={{ animationDuration: '5s' }}></div>
            
            {/* UI overlay */}
            <div className="relative z-10 flex flex-col items-center gap-4">
              <div className="bg-white/90 dark:bg-[var(--bg-tertiary)] backdrop-blur-md px-4 py-2 rounded-xl shadow-xl border border-slate-200/50 dark:border-[var(--border-subtle)] flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></div>
                <div>
                  <div className="text-[10px] font-bold text-slate-500 dark:text-[var(--text-muted)]">HAZARDOUS ZONE</div>
                  <div className="text-sm font-extrabold text-slate-900 dark:text-white">AQI 342</div>
                </div>
              </div>
              
              <div className="bg-white/90 dark:bg-[var(--bg-tertiary)] backdrop-blur-md px-4 py-2 rounded-xl shadow-xl border border-slate-200/50 dark:border-[var(--border-subtle)] flex items-center gap-3 ml-12">
                <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                <div>
                  <div className="text-[10px] font-bold text-slate-500">UNHEALTHY</div>
                  <div className="text-sm font-extrabold text-slate-900 dark:text-white">AQI 185</div>
                </div>
              </div>
            </div>

            {/* Fake city pins */}
            <MapPin size={16} className="absolute top-1/3 left-1/3 text-slate-400 dark:text-slate-500" />
            <MapPin size={16} className="absolute bottom-1/3 right-1/3 text-slate-400 dark:text-slate-500" />
            
          </div>
        </div>

        {/* Right Side: Text */}
        <div className="order-1 lg:order-2 flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 text-red-600 dark:text-red-400 text-xs font-bold uppercase tracking-widest">
            <AlertTriangle size={16} /> The Reality
          </div>
          <h2 className="text-4xl md:text-5xl font-[800] leading-tight tracking-tight text-slate-900 dark:text-white">
            You are navigating blindly through toxic air.
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            Every day, millions commute through invisible pollution corridors. Without real-time environmental intelligence, you unknowingly expose yourself to severe respiratory and cardiovascular risks.
          </p>
        </div>

      </div>
    </section>
  );
}

import React from 'react';
import { ShieldAlert, TrendingUp, Bell } from 'lucide-react';

export default function Features() {
  return (
    <section id="features" className="section-padding overflow-hidden bg-slate-50 dark:bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-[800] leading-tight tracking-tight text-slate-900 dark:text-white mb-4">
            Core Features.
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-xl">
            AirIndx isn't just an air quality monitor. It's a complete environmental intelligence suite.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 auto-rows-[240px]">
          
          {/* Large: Map */}
          <div className="premium-panel md:col-span-2 lg:col-span-4 row-span-2 p-8 flex flex-col justify-between group relative">
            <div className="absolute inset-0 bg-blue-500/5 dark:bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Interactive Map</h3>
              <p className="text-slate-500 dark:text-[var(--text-muted)]">High-resolution pollution heatmaps for your city.</p>
            </div>
            {/* Map Mini UI */}
            <div className="w-full h-48 bg-slate-100 dark:bg-[var(--bg-elevated)] rounded-xl border border-slate-200 dark:border-[var(--border-subtle)] relative overflow-hidden flex items-center justify-center group-hover:scale-[1.02] transition-transform duration-500 shadow-inner dark:shadow-none z-10">
               <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-500/20 via-transparent to-transparent"></div>
               <div className="bg-white dark:bg-[var(--bg-tertiary)] px-4 py-2 rounded-lg shadow-lg border border-slate-200 dark:border-[var(--border-subtle)] text-center">
                 <div className="text-blue-500 dark:text-blue-400 text-[10px] font-bold">AQI 145</div>
                 <div className="text-sm font-semibold dark:text-white">New Delhi</div>
               </div>
            </div>
          </div>

          {/* Medium: AI Forecast */}
          <div className="premium-panel md:col-span-1 lg:col-span-2 row-span-1 p-6 flex flex-col justify-between group relative">
            <div className="absolute inset-0 bg-blue-500/5 dark:bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">AI Forecast</h3>
            </div>
            <div className="flex items-end justify-between bg-slate-50 dark:bg-[var(--bg-elevated)] p-4 rounded-lg border border-slate-100 dark:border-[var(--border-subtle)] group-hover:scale-[1.02] transition-transform duration-500 z-10 shadow-sm dark:shadow-none">
              <div>
                <div className="text-xs text-slate-500 dark:text-[var(--text-muted)] mb-1">Tomorrow</div>
                <div className="text-xl font-bold text-blue-600 dark:text-blue-400">AQI 110</div>
              </div>
              <TrendingUp size={24} className="text-blue-600 dark:text-blue-400" />
            </div>
          </div>

          {/* Medium: Route Planner */}
          <div className="premium-panel md:col-span-1 lg:col-span-2 row-span-1 p-6 flex flex-col justify-between group relative">
            <div className="absolute inset-0 bg-green-500/5 dark:bg-green-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Route Planner</h3>
            </div>
            <div className="bg-slate-50 dark:bg-[var(--bg-elevated)] p-4 rounded-lg border border-slate-100 dark:border-[var(--border-subtle)] flex flex-col gap-2 group-hover:scale-[1.02] transition-transform duration-500 z-10 shadow-sm dark:shadow-none">
              <div className="flex items-center justify-between text-xs font-semibold dark:text-white">
                <span>HYD</span> <span className="text-slate-300 dark:text-[var(--text-muted)]">→</span> <span>BLR</span>
              </div>
              <div className="text-sm font-bold text-green-500 dark:text-green-400">18% Cleaner Route</div>
            </div>
          </div>

          {/* Small: Health */}
          <div className="premium-panel md:col-span-1 lg:col-span-2 row-span-1 p-6 flex flex-col justify-center items-center text-center gap-3 hover-lift relative group">
            <div className="absolute inset-0 bg-emerald-500/0 dark:bg-emerald-500/0 opacity-0 group-hover:bg-emerald-500/5 dark:group-hover:bg-emerald-500/10 transition-colors duration-500"></div>
            <div className="bg-emerald-100 dark:bg-emerald-500/20 p-3 rounded-full text-emerald-600 dark:text-emerald-400 relative z-10">
              <ShieldAlert size={24} />
            </div>
            <div className="relative z-10">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Moderate Activity</h3>
              <p className="text-xs text-slate-500 dark:text-[var(--text-muted)] mt-1">Mask Recommended</p>
            </div>
          </div>

          {/* Small: Alerts */}
          <div className="premium-panel md:col-span-1 lg:col-span-2 row-span-1 p-6 flex flex-col justify-center items-center text-center gap-3 hover-lift relative group">
            <div className="absolute inset-0 bg-purple-500/0 dark:bg-purple-500/0 opacity-0 group-hover:bg-purple-500/5 dark:group-hover:bg-purple-500/10 transition-colors duration-500"></div>
            <div className="bg-purple-100 dark:bg-purple-500/20 p-3 rounded-full text-purple-600 dark:text-purple-400 relative z-10">
              <Bell size={24} />
            </div>
            <div className="relative z-10">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Smart Alerts</h3>
              <p className="text-xs text-slate-500 dark:text-[var(--text-muted)] mt-1">Push notifications active</p>
            </div>
          </div>

          {/* Small: Trends */}
          <div className="premium-panel md:col-span-2 lg:col-span-2 row-span-1 p-6 flex flex-col justify-center gap-2 hover-lift relative group">
            <div className="absolute inset-0 bg-orange-500/0 dark:bg-orange-500/0 opacity-0 group-hover:bg-orange-500/5 dark:group-hover:bg-orange-500/10 transition-colors duration-500"></div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white relative z-10">AQI Trends</h3>
            <div className="flex items-end gap-1 h-12 mt-2 relative z-10">
              {[30, 50, 40, 70, 90, 60].map((h, i) => (
                <div key={i} className="flex-1 bg-slate-200 dark:bg-[var(--bg-elevated)] rounded-sm" style={{ height: `${h}%` }}></div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

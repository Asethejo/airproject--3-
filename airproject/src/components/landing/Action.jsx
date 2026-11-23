import React from 'react';
import { LayoutDashboard, Map, Route, BellRing } from 'lucide-react';

const steps = [
  { icon: <LayoutDashboard size={24} />, title: "Dashboard", desc: "Unified overview" },
  { icon: <Map size={24} />, title: "AQI Map", desc: "City-wide heatmaps" },
  { icon: <Route size={24} />, title: "Route Planner", desc: "Healthier directions" },
  { icon: <BellRing size={24} />, title: "Health Alerts", desc: "Personalized notifications" }
];

export default function Action() {
  return (
    <section className="section-padding relative overflow-hidden bg-slate-50 dark:bg-[var(--bg-secondary)]">
      {/* Background glow */}
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-[800] tracking-tight text-slate-900 dark:text-white mb-4">
            See AirIndx in Action
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            A seamless journey from opening the app to arriving safely.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 relative">
          
          {/* Connector line */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-slate-200 dark:bg-slate-800 z-0"></div>

          {steps.map((step, index) => (
            <div key={index} className="relative z-10 flex flex-col items-center group">
              <div className="w-24 h-24 rounded-2xl bg-white dark:bg-[var(--bg-elevated)] border border-slate-200 dark:border-[var(--border-subtle)] shadow-sm dark:shadow-none flex items-center justify-center text-slate-700 dark:text-slate-300 mb-6 group-hover:scale-110 group-hover:shadow-xl dark:group-hover:shadow-blue-500/10 transition-all duration-300 group-hover:border-blue-200 dark:group-hover:border-blue-500/30">
                {step.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">{step.title}</h3>
              <p className="text-sm text-slate-500 dark:text-[var(--text-muted)] text-center">{step.desc}</p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

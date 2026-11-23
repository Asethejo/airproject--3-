import React from 'react';

const trustItems = [
  { icon: "🌍", text: "AQI Data" },
  { icon: "🌦️", text: "Weather" },
  { icon: "🚦", text: "Traffic" },
  { icon: "📍", text: "GPS" },
  { icon: "🤖", text: "AI Prediction" }
];

export default function SocialProof() {
  return (
    <section className="py-12 border-y border-slate-100 dark:border-transparent bg-slate-50 dark:bg-[var(--bg-secondary)] relative overflow-hidden">
      {/* Subtle ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[100px] bg-blue-500/5 dark:bg-blue-600/5 blur-[80px] pointer-events-none"></div>
      
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center justify-center gap-6">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            Powered By
          </span>
          <div className="flex flex-wrap justify-center gap-3 md:gap-6">
            {trustItems.map((item, index) => (
              <div 
                key={index} 
                className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-[var(--bg-tertiary)] border border-slate-200 dark:border-white/5 shadow-sm hover-lift cursor-default transition-colors"
              >
                <span className="text-base">{item.icon}</span>
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

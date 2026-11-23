import React from 'react';
import { Clock, LineChart } from 'lucide-react';

export default function WhyPrediction() {
  return (
    <section className="section-padding bg-slate-50 dark:bg-[var(--bg-secondary)] relative">
      <div className="absolute inset-0 bg-slate-50/50 dark:bg-transparent pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* Left Side: Text */}
        <div className="flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest">
            <Clock size={16} /> The Shift
          </div>
          <h2 className="text-4xl md:text-5xl font-[800] leading-tight tracking-tight text-slate-900 dark:text-white">
            Current AQI is already obsolete.
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            Knowing the air quality <em>right now</em> doesn't help if your commute is in two hours. AirIndx uses machine learning to forecast pollution spikes, allowing you to plan ahead instead of reacting too late.
          </p>
        </div>

        {/* Right Side: Mockup UI */}
        <div className="relative w-full max-w-md mx-auto">
          <div className="premium-panel p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <LineChart size={16} className="text-blue-500" />
                Hourly Forecast
              </h3>
              <span className="text-[10px] font-bold bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-400 px-2 py-1 rounded">AI MODEL v2</span>
            </div>
            
            {/* Fake Chart */}
            <div className="relative h-40 flex items-end justify-between gap-2 pt-4 border-b border-slate-200 dark:border-slate-700">
              
              {/* Bars */}
              {[40, 45, 60, 85, 100, 75, 50].map((height, i) => (
                <div key={i} className="relative w-full flex flex-col items-center gap-2 group">
                  <div 
                    className={`w-full rounded-t-sm transition-all duration-500 ${i === 4 ? 'bg-red-500' : i > 2 ? 'bg-orange-400' : 'bg-emerald-400'}`}
                    style={{ height: `${height}%` }}
                  ></div>
                  <span className="text-[10px] font-semibold text-slate-400">{i + 1}pm</span>
                  
                  {/* Tooltip on hover (simulated for the peak) */}
                  {i === 4 && (
                    <div className="absolute -top-10 bg-slate-900 text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg opacity-100 scale-100">
                      AQI 310
                    </div>
                  )}
                </div>
              ))}

              {/* Threshold line */}
              <div className="absolute top-1/3 left-0 right-0 border-t border-dashed border-red-500/50 flex items-center">
                <span className="absolute -top-4 right-0 text-[9px] font-bold text-red-500 uppercase">Hazard Threshold</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

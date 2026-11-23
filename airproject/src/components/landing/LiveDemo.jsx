import React, { useState } from 'react';
import { Play, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LiveDemo() {
  const [step, setStep] = useState(0);

  const startDemo = () => {
    setStep(1);
    setTimeout(() => setStep(2), 1500);
    setTimeout(() => setStep(3), 3000);
    setTimeout(() => setStep(4), 4500);
    setTimeout(() => setStep(0), 7000);
  };

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-64 bg-emerald-500/5 dark:bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        
        <h2 className="text-3xl md:text-4xl font-[800] tracking-tight text-slate-900 dark:text-white mb-4">
          Experience the Intelligence
        </h2>
        <p className="text-slate-600 dark:text-slate-400 mb-12">
          Watch how AirIndx processes your journey in real-time.
        </p>

        <div className="premium-panel p-8 md:p-12 max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[300px]">
          
          <AnimatePresence mode="wait">
            
            {step === 0 && (
              <motion.div key="step0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center gap-6">
                <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 text-lg font-bold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-6 py-3 md:rounded-full rounded-2xl border border-slate-200 dark:border-slate-700 w-full md:w-auto text-center">
                  <span>Hyderabad</span>
                  <ArrowRight size={20} className="text-slate-400 rotate-90 md:rotate-0 my-1 md:my-0" />
                  <span>Bengaluru</span>
                </div>
                <button onClick={startDemo} className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors btn-scale shadow-lg shadow-blue-500/20">
                  <Play size={18} /> Simulate Journey
                </button>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-slate-200 dark:border-slate-700 border-t-blue-500 rounded-full animate-spin"></div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Forecasting AQI...</h3>
                <p className="text-sm text-slate-500">Analyzing historical and weather data</p>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex flex-col items-center gap-4">
                <div className="bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400 p-4 rounded-full">
                  <span className="text-3xl font-extrabold">284</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Standard Route is Hazardous</h3>
                <p className="text-sm text-slate-500">Searching for alternative corridors...</p>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex flex-col items-center gap-4">
                <div className="bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 p-4 rounded-full flex items-center justify-center">
                  <CheckCircle2 size={40} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Cleaner Route Found</h3>
                <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">18% less pollution exposure</p>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div key="step4" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center gap-6 w-full">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Journey Optimized</h3>
                
                <div className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 p-4 rounded-xl flex items-center justify-between text-left">
                  <div>
                    <div className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Health Advice</div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">Moderate Activity Safe</div>
                    <div className="text-xs text-slate-500">Keep windows rolled up during peak traffic.</div>
                  </div>
                  <CheckCircle2 className="text-emerald-500" size={24} />
                </div>
                
                <button onClick={() => setStep(0)} className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline">
                  Run another simulation
                </button>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}

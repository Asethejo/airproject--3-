import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';
import { 
  Wind, Map, Route, TrendingUp, Heart, BellRing, Settings, 
  Search, Bell, User, CloudRain, Sun, Navigation 
} from 'lucide-react';

export default function Showcase() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section id="showcase" className="section-padding relative overflow-hidden" ref={containerRef}>
      {/* Ambient lighting */}
      <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 bg-blue-500/10 dark:bg-blue-600/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-1/3 h-1/3 bg-purple-500/10 dark:bg-purple-600/10 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-24">
          <h2 className="text-4xl md:text-5xl font-[800] leading-tight tracking-tight text-slate-900 dark:text-white mb-6">
            Intelligence at a Glance
          </h2>
          <p className="text-lg text-slate-600 dark:text-[var(--text-body)]">
            A real-time, interactive dashboard that transforms complex environmental data into actionable travel intelligence.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto pb-10" style={{ perspective: "2000px" }}>
          
          {/* MacBook Pro Mockup with 3D Entrance */}
          <motion.div 
            initial={{ opacity: 0, y: 100, rotateX: 30, rotateY: 20, rotateZ: -5, scale: 0.8 }}
            animate={isInView ? { opacity: 1, y: 0, rotateX: 0, rotateY: 0, rotateZ: 0, scale: 1 } : {}}
            transition={{ duration: 1.2, type: "spring", bounce: 0.3 }}
            style={{ transformStyle: "preserve-3d" }}
            className="relative"
          >
            {/* Continuous 3D Floating Animation */}
            <motion.div
              animate={isInView ? { 
                rotateX: [0, 2, -1, 0], 
                rotateY: [0, -3, 3, 0],
                y: [0, -8, 8, 0]
              } : {}}
              transition={{ 
                duration: 8, 
                repeat: Infinity, 
                ease: "easeInOut"
              }}
              style={{ transformStyle: "preserve-3d" }}
              className="relative w-full"
            >

              {/* Floating Callouts - Now inside 3D space for parallax */}
              <Callout label="AQI Forecast" delay={1.2} position="top-[10%] left-[-8%]" lineClass="w-16 h-[1px] -right-16 top-1/2" showOnMobile={true} />
              <Callout label="Live Map" delay={1.4} position="top-[45%] left-[-8%]" lineClass="w-16 h-[1px] -right-16 top-1/2" showOnMobile={true} />
              <Callout label="Health Score" delay={1.6} position="top-[25%] right-[-8%]" lineClass="w-16 h-[1px] -left-16 top-1/2" showOnMobile={false} />
              <Callout label="Smart Alerts" delay={1.8} position="bottom-[35%] right-[-8%]" lineClass="w-16 h-[1px] -left-16 top-1/2" showOnMobile={false} />

              {/* Screen Bezel */}
            <div className="relative bg-[#1a1b1e] dark:bg-[#0a0a0c] rounded-xl md:rounded-t-3xl border-[4px] md:border-[8px] border-[#1a1b1e] dark:border-[#0a0a0c] p-1 shadow-2xl z-10 mx-auto">
              {/* Camera Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-5 bg-[#1a1b1e] dark:bg-[#0a0a0c] rounded-b-xl z-30 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[#0a0a0c] border border-white/10 flex items-center justify-center">
                  <div className="w-1 h-1 rounded-full bg-blue-900/50"></div>
                </div>
              </div>

              {/* Screen Content (The Dashboard) */}
              <div className="relative w-full aspect-[4/5] sm:aspect-square md:aspect-[16/10] bg-slate-50 dark:bg-[#020617] rounded-xl overflow-hidden flex shadow-inner border border-slate-200 dark:border-[var(--border-subtle)]">
                
                {/* Sidebar */}
                <div className="hidden md:block h-full">
                  <Sidebar isInView={isInView} />
                </div>

                {/* Main Content Area */}
                <div className="flex-1 flex flex-col h-full bg-slate-50 dark:bg-[var(--bg-main)]">
                  {/* Top Nav */}
                  <TopNav isInView={isInView} />
                  
                  {/* Dashboard Grid */}
                  <div className="flex-1 p-3 md:p-5 flex flex-col md:grid md:grid-cols-3 md:grid-rows-3 gap-3 md:gap-4 overflow-y-auto md:overflow-hidden">
                    
                    {/* Forecast Chart (Col 1-2, Row 1) */}
                    <div className="md:col-span-2 md:row-span-1 min-h-[140px] md:min-h-0 shrink-0">
                      <ForecastCard isInView={isInView} />
                    </div>

                    {/* Health Score (Col 3, Row 1) */}
                    <div className="md:col-span-1 md:row-span-1 min-h-[140px] md:min-h-0 shrink-0">
                      <HealthCard isInView={isInView} />
                    </div>

                    {/* Map (Col 1-2, Row 2-3) */}
                    <div className="md:col-span-2 md:row-span-2 min-h-[250px] md:min-h-0 shrink-0">
                      <MapCard isInView={isInView} />
                    </div>

                    {/* Right Column Stack (Col 3, Row 2-3) */}
                    <div className="md:col-span-1 md:row-span-2 flex flex-col gap-3 md:gap-4 shrink-0 pb-4 md:pb-0">
                      <WeatherCard isInView={isInView} />
                      <AlertCard isInView={isInView} />
                    </div>

                  </div>
                </div>
              </div>
            </div>

            {/* Laptop Base / Keyboard Deck - Hidden on mobile to act as browser/tablet screen */}
            <div 
              className="hidden md:flex relative w-full bg-gradient-to-b from-[#e5e7eb] to-[#d1d5db] dark:from-[#374151] dark:to-[#1f2937] border-t-2 border-white/60 dark:border-white/10 shadow-[0_50px_60px_-15px_rgba(0,0,0,0.7)] z-0 flex-col items-center pt-5 pb-2 px-6 md:px-10 rounded-b-3xl"
              style={{
                transformOrigin: "top center",
                transform: "rotateX(70deg) translateY(-2px)",
              }}
            >
              {/* Keyboard Well */}
              <div className="w-full h-44 bg-[#1e2024] dark:bg-[#0a0a0c] rounded-lg p-1.5 flex flex-col gap-1 shadow-inner border border-black/20">
                {/* Row 1 (Function keys) */}
                <div className="flex gap-1 h-3">
                   {Array.from({length: 14}).map((_, i) => <div key={i} className="flex-1 bg-[#101114] dark:bg-[#1a1b1e] rounded-[2px] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"></div>)}
                </div>
                {/* Row 2 */}
                <div className="flex gap-1 h-6">
                   {Array.from({length: 14}).map((_, i) => <div key={i} className={`${i===0 || i===13 ? 'flex-[1.5]' : 'flex-1'} bg-[#101114] dark:bg-[#1a1b1e] rounded-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]`}></div>)}
                </div>
                {/* Row 3 */}
                <div className="flex gap-1 h-6">
                   {Array.from({length: 14}).map((_, i) => <div key={i} className={`${i===0 || i===13 ? 'flex-[1.8]' : 'flex-1'} bg-[#101114] dark:bg-[#1a1b1e] rounded-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]`}></div>)}
                </div>
                {/* Row 4 */}
                <div className="flex gap-1 h-6">
                   {Array.from({length: 14}).map((_, i) => <div key={i} className={`${i===0 || i===13 ? 'flex-[2.2]' : 'flex-1'} bg-[#101114] dark:bg-[#1a1b1e] rounded-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]`}></div>)}
                </div>
                {/* Row 5 */}
                <div className="flex gap-1 h-6">
                   {Array.from({length: 14}).map((_, i) => <div key={i} className={`${i===0 || i===13 ? 'flex-[2.8]' : 'flex-1'} bg-[#101114] dark:bg-[#1a1b1e] rounded-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]`}></div>)}
                </div>
                {/* Row 6 (Spacebar row) */}
                <div className="flex gap-1 h-7">
                   <div className="flex-[1.5] bg-[#101114] dark:bg-[#1a1b1e] rounded-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"></div>
                   <div className="flex-[1.5] bg-[#101114] dark:bg-[#1a1b1e] rounded-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"></div>
                   <div className="flex-[1.5] bg-[#101114] dark:bg-[#1a1b1e] rounded-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"></div>
                   <div className="flex-[1.5] bg-[#101114] dark:bg-[#1a1b1e] rounded-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"></div>
                   <div className="flex-[6] bg-[#101114] dark:bg-[#1a1b1e] rounded-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"></div>
                   <div className="flex-[1.5] bg-[#101114] dark:bg-[#1a1b1e] rounded-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"></div>
                   <div className="flex-[1.5] bg-[#101114] dark:bg-[#1a1b1e] rounded-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"></div>
                   <div className="flex-1 flex flex-col gap-0.5">
                      <div className="flex-1 bg-[#101114] dark:bg-[#1a1b1e] rounded-[1px] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"></div>
                      <div className="flex-1 flex gap-0.5">
                         <div className="flex-1 bg-[#101114] dark:bg-[#1a1b1e] rounded-[1px] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"></div>
                         <div className="flex-1 bg-[#101114] dark:bg-[#1a1b1e] rounded-[1px] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"></div>
                         <div className="flex-1 bg-[#101114] dark:bg-[#1a1b1e] rounded-[1px] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"></div>
                      </div>
                   </div>
                </div>
              </div>
              
              {/* Trackpad */}
              <div className="w-1/3 h-28 mt-4 bg-[#d1d5db] dark:bg-[#202226] rounded-md shadow-[inset_0_2px_4px_rgba(0,0,0,0.1),inset_0_-1px_1px_rgba(255,255,255,0.2)] dark:shadow-[inset_0_2px_4px_rgba(0,0,0,0.3),inset_0_-1px_1px_rgba(255,255,255,0.05)] border border-[#9ca3af] dark:border-[#1a1c1f]"></div>
              
              {/* Base Groove */}
              <div className="w-32 h-1.5 mt-3 bg-[#9ca3af] dark:bg-[#111827] rounded-t-lg shadow-inner"></div>
            </div>
            
            {/* Ambient Base Shadow */}
            <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-full h-16 bg-black/30 dark:bg-black/60 blur-2xl rounded-[100%]" style={{ transform: "translateZ(-50px)" }}></div>
            
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

// --- Subcomponents for the Dashboard ---

function Callout({ label, delay, position, lineClass, showOnMobile }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9, z: 80 }}
      whileInView={{ opacity: 1, scale: 1, z: 80 }}
      transition={{ delay, duration: 0.5 }}
      viewport={{ once: true, margin: "-100px" }}
      className={`absolute z-30 ${showOnMobile ? 'flex' : 'hidden md:flex'} items-center ${position}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="bg-white dark:bg-[var(--bg-elevated)] text-slate-900 dark:text-white px-2 md:px-4 py-1.5 md:py-2 rounded-full shadow-2xl border border-slate-200 dark:border-[var(--border-subtle)] font-bold text-[8px] md:text-xs flex items-center gap-2 whitespace-nowrap">
        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></div>
        {label}
      </div>
      <div className={`absolute bg-slate-300 dark:bg-slate-700 shadow-xl ${lineClass} hidden md:block`}></div>
    </motion.div>
  );
}

function Sidebar({ isInView }) {
  const items = [
    { icon: <LayoutDashboard size={14} />, label: "Overview", active: true },
    { icon: <Map size={14} />, label: "AQI Map" },
    { icon: <Route size={14} />, label: "Route Planner" },
    { icon: <TrendingUp size={14} />, label: "Forecast" },
    { icon: <Heart size={14} />, label: "Health" },
    { icon: <BellRing size={14} />, label: "Alerts" },
    { icon: <Settings size={14} />, label: "Settings" },
  ];

  return (
    <div className="w-48 h-full bg-white dark:bg-[#0b1220] border-r border-slate-200 dark:border-[var(--border-subtle)] p-4 flex flex-col z-20 overflow-hidden">
      <div className="flex items-center justify-start gap-2 mb-8 px-2 mt-2">
        <div className="bg-blue-600 text-white p-1 rounded">
          <Wind size={14} />
        </div>
        <span className="text-sm font-bold text-slate-900 dark:text-white">AirIndx</span>
      </div>
      
      <div className="flex flex-col gap-1 flex-1">
        {items.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.5 + (i * 0.1) }}
            className={`flex justify-start items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold cursor-default transition-colors ${
              item.active 
                ? 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400' 
                : 'text-slate-600 dark:text-[var(--text-muted)] hover:bg-slate-50 dark:hover:bg-[var(--bg-elevated)]'
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function TopNav({ isInView }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: -10 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.4 }}
      className="h-12 border-b border-slate-200 dark:border-[var(--border-subtle)] bg-white/50 dark:bg-[#0b1220]/50 backdrop-blur-md flex items-center justify-between px-3 md:px-5 sticky top-0 z-10 shrink-0"
    >
      <div className="flex items-center gap-3">
        {/* Mobile Hamburger (Mock) */}
        <div className="md:hidden text-slate-500 dark:text-[var(--text-muted)]">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </div>
        <div className="flex items-center gap-2 bg-slate-100 dark:bg-[var(--bg-tertiary)] px-2 md:px-3 py-1.5 rounded-md border border-transparent dark:border-[var(--border-subtle)] w-32 md:w-auto">
          <Search size={14} className="text-slate-400 shrink-0" />
          <span className="text-[10px] md:text-xs text-slate-400 truncate">Search locations...</span>
        </div>
      </div>
      <div className="flex items-center gap-4 text-slate-500 dark:text-[var(--text-muted)]">
        <div className="relative">
          <Bell size={16} />
          <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></div>
        </div>
        <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 border border-white dark:border-[var(--border-subtle)]"></div>
      </div>
    </motion.div>
  );
}

function ForecastCard({ isInView }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay: 0.6 }}
      className="w-full h-full bg-white dark:bg-[var(--bg-tertiary)] rounded-xl border border-slate-200 dark:border-[var(--border-subtle)] p-4 flex flex-col shadow-sm dark:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]"
    >
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-xs font-bold text-slate-900 dark:text-white">AQI Forecast</h3>
        <span className="text-[10px] font-semibold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-500/10 px-2 py-0.5 rounded">AI Powered</span>
      </div>
      
      <div className="flex-1 relative flex items-end">
        {/* Graph SVG */}
        <svg className="w-full h-full absolute inset-0" preserveAspectRatio="none" viewBox="0 0 100 100">
          <defs>
            <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>
            <linearGradient id="fillGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </linearGradient>
          </defs>
          
          <motion.path 
            d="M 0 80 Q 20 80, 40 50 T 70 30 T 100 10" 
            fill="none" 
            stroke="url(#lineGrad)" 
            strokeWidth="3"
            initial={{ pathLength: 0 }}
            animate={isInView ? { pathLength: 1 } : {}}
            transition={{ delay: 1, duration: 1.5, ease: "easeOut" }}
          />
          <motion.path 
            d="M 0 80 Q 20 80, 40 50 T 70 30 T 100 10 L 100 100 L 0 100 Z" 
            fill="url(#fillGrad)"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 1.5, duration: 1 }}
          />
        </svg>

        {/* Data points animating */}
        <div className="absolute inset-0 flex justify-between items-end px-2 pb-1">
          <div className="text-[9px] text-slate-400 text-center">Now<br/><span className="font-bold text-emerald-500">178</span></div>
          <div className="text-[9px] text-slate-400 text-center">+2h<br/><span className="font-bold text-orange-500">205</span></div>
          <div className="text-[9px] text-slate-400 text-center">+4h<br/><span className="font-bold text-red-400">268</span></div>
          <div className="text-[9px] text-slate-400 text-center">+6h<br/><span className="font-bold text-red-500">302</span></div>
        </div>
      </div>
    </motion.div>
  );
}

function HealthCard({ isInView }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay: 0.7 }}
      className="w-full h-full bg-white dark:bg-[var(--bg-tertiary)] rounded-xl border border-slate-200 dark:border-[var(--border-subtle)] p-4 flex flex-col items-center justify-center relative shadow-sm dark:shadow-none"
    >
      <h3 className="absolute top-4 left-4 text-xs font-bold text-slate-900 dark:text-white">Health</h3>
      
      <div className="relative w-20 h-20 mt-4 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="8" className="text-slate-100 dark:text-slate-800" />
          <motion.circle 
            cx="50" cy="50" r="40" 
            fill="none" 
            stroke="#10b981" 
            strokeWidth="8" 
            strokeLinecap="round"
            strokeDasharray="251.2"
            initial={{ strokeDashoffset: 251.2 }}
            animate={isInView ? { strokeDashoffset: 251.2 - (251.2 * 0.82) } : {}}
            transition={{ delay: 1.2, duration: 1.5, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <Counter value={82} delay={1.2} />
        </div>
      </div>
      <div className="mt-2 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded">
        Good
      </div>
    </motion.div>
  );
}

function Counter({ value, delay }) {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let startTime;
    let animationFrame;
    const duration = 1500; // ms

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      // Easing function (easeOutExpo)
      const easeProgress = percentage === 1 ? 1 : 1 - Math.pow(2, -10 * percentage);
      
      setCount(Math.floor(easeProgress * value));

      if (progress < duration) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    const timeoutId = setTimeout(() => {
      animationFrame = requestAnimationFrame(animate);
    }, delay * 1000);

    return () => {
      clearTimeout(timeoutId);
      cancelAnimationFrame(animationFrame);
    };
  }, [value, delay]);

  return <span className="text-lg font-extrabold text-slate-900 dark:text-white">{count}</span>;
}

function MapCard({ isInView }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay: 0.8 }}
      className="w-full h-full bg-slate-100 dark:bg-[#0d131f] rounded-xl border border-slate-200 dark:border-[var(--border-subtle)] relative overflow-hidden shadow-inner dark:shadow-none"
    >
      {/* Map Grids & Heatmaps */}
      <div className="absolute inset-0 opacity-20 dark:opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)', backgroundSize: '16px 16px' }}></div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.5 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 1.5, duration: 2 }}
        className="absolute top-1/4 left-1/4 w-32 h-32 bg-red-500/20 dark:bg-red-500/30 blur-2xl rounded-full" 
      />
      
      {/* Route Line SVG */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <motion.path 
          d="M 20 70 Q 40 80, 50 50 T 80 30" 
          fill="none" 
          stroke="#3b82f6" 
          strokeWidth="2"
          strokeDasharray="4 4"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : {}}
          transition={{ delay: 1.8, duration: 1.5, ease: "easeInOut" }}
        />
      </svg>

      {/* Markers */}
      <motion.div 
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ delay: 1.6 }}
        className="absolute top-[70%] left-[20%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
      >
        <div className="w-3 h-3 bg-white dark:bg-slate-900 border-2 border-red-500 rounded-full z-10"></div>
        <div className="absolute w-8 h-8 bg-red-500/20 rounded-full animate-ping"></div>
        <div className="bg-white/90 dark:bg-[var(--bg-elevated)] backdrop-blur text-[8px] font-bold px-1.5 py-0.5 rounded shadow mt-1 dark:text-white border border-transparent dark:border-[var(--border-subtle)]">HYD (284)</div>
      </motion.div>

      <motion.div 
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ delay: 2.8 }}
        className="absolute top-[30%] left-[80%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
      >
        <div className="w-3 h-3 bg-white dark:bg-slate-900 border-2 border-emerald-500 rounded-full z-10"></div>
        <div className="absolute w-8 h-8 bg-emerald-500/20 rounded-full animate-ping"></div>
        <div className="bg-white/90 dark:bg-[var(--bg-elevated)] backdrop-blur text-[8px] font-bold px-1.5 py-0.5 rounded shadow mt-1 dark:text-white border border-transparent dark:border-[var(--border-subtle)]">BLR (178)</div>
      </motion.div>

      {/* Route Recommendation Card */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 3.2 }}
        className="absolute bottom-3 right-3 bg-white/90 dark:bg-[var(--bg-tertiary)] backdrop-blur p-2.5 rounded-lg shadow-lg border border-slate-200 dark:border-[var(--border-subtle)] w-40"
      >
        <div className="text-[9px] font-bold text-slate-500 dark:text-[var(--text-muted)] uppercase mb-1">Recommended Route</div>
        <div className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 mb-1">18% Less Exposure</div>
        <div className="flex justify-between items-center text-[10px] text-slate-600 dark:text-slate-300 font-semibold">
          <span className="flex items-center gap-1"><Navigation size={10} /> 42 min</span>
          <span className="bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 px-1 rounded">Safe</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

function WeatherCard({ isInView }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay: 0.9 }}
      className="flex-1 bg-white dark:bg-[var(--bg-tertiary)] rounded-xl border border-slate-200 dark:border-[var(--border-subtle)] p-3 shadow-sm dark:shadow-none flex flex-col justify-between"
    >
      <div className="flex justify-between items-center">
        <h3 className="text-[10px] font-bold text-slate-500 dark:text-[var(--text-muted)] uppercase">Weather</h3>
        <Sun size={12} className="text-orange-400 animate-[spin_10s_linear_infinite]" />
      </div>
      <div className="flex items-end justify-between">
        <div className="text-2xl font-bold text-slate-900 dark:text-white leading-none">26°<span className="text-sm text-slate-400">C</span></div>
        <div className="flex flex-col items-end gap-0.5">
          <div className="text-[8px] font-semibold text-slate-500 dark:text-[var(--text-muted)] flex items-center gap-1">
            <CloudRain size={8} className="text-blue-400" /> 45% Hum
          </div>
          <div className="text-[8px] font-semibold text-slate-500 dark:text-[var(--text-muted)] flex items-center gap-1">
            <Wind size={8} className="text-slate-400" /> 12 km/h
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function AlertCard({ isInView }) {
  return (
    <div className="flex-1 relative overflow-hidden rounded-xl">
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ delay: 2.5, type: "spring", stiffness: 100 }}
        className="absolute inset-0 bg-red-50 dark:bg-[#1a0f14] border border-red-200 dark:border-red-900/50 p-3 rounded-xl shadow-sm flex flex-col justify-center"
      >
        <div className="flex items-center gap-1.5 mb-1">
          <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></div>
          <h3 className="text-[10px] font-bold text-red-600 dark:text-red-400 uppercase tracking-wider">Smart Alert</h3>
        </div>
        <p className="text-xs font-semibold text-slate-900 dark:text-white leading-tight mb-1">High pollution expected tomorrow</p>
        <p className="text-[9px] text-slate-600 dark:text-slate-400">Avoid outdoor activities (8 AM - 2 PM)</p>
      </motion.div>
    </div>
  );
}

function LayoutDashboard({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="7" height="9" x="3" y="3" rx="1" />
      <rect width="7" height="5" x="14" y="3" rx="1" />
      <rect width="7" height="9" x="14" y="12" rx="1" />
      <rect width="7" height="5" x="3" y="16" rx="1" />
    </svg>
  );
}

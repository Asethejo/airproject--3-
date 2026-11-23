import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Wind, Brain, ShieldCheck } from 'lucide-react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';

export default function Hero() {
  const scrollToShowcase = (e) => {
    e.preventDefault();
    document.getElementById('showcase')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Parallax
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 1000], [0, 150]);

  // 3D Tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const handleMouseMove = (e) => {
    if (window.innerWidth < 768) return; // Disable on mobile
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [2, -2]), { damping: 30, stiffness: 200 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-3, 3]), { damping: 30, stiffness: 200 });

  return (
    <section 
      className="relative min-h-[90vh] pt-32 pb-20 flex items-center overflow-hidden"
      onMouseMove={handleMouseMove}
      style={{ perspective: 1200 }}
    >
      {/* Animated Background Grid & Particles */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, backgroundPosition: ['0px 0px', '32px 32px'] }}
        transition={{ duration: 20, ease: 'linear', repeat: Infinity }}
        className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"
      />
      
      {/* Floating Particles */}
      <motion.div 
        animate={{ opacity: [0.2, 0.6, 0.2], y: [0, -20, 0], x: [0, 10, 0] }}
        transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
        className="absolute top-1/4 left-1/4 w-1.5 h-1.5 bg-blue-500 rounded-full pointer-events-none" 
      />
      <motion.div 
        animate={{ opacity: [0.2, 0.5, 0.2], y: [0, 15, 0], x: [0, -10, 0] }}
        transition={{ duration: 5, ease: "easeInOut", repeat: Infinity, delay: 1 }}
        className="absolute top-2/3 right-1/3 w-2 h-2 bg-purple-500 rounded-full pointer-events-none" 
      />
      <motion.div 
        animate={{ opacity: [0.2, 0.4, 0.2], y: [0, -10, 0], x: [0, -5, 0] }}
        transition={{ duration: 7, ease: "easeInOut", repeat: Infinity, delay: 2 }}
        className="absolute top-1/3 right-1/4 w-1 h-1 bg-emerald-500 rounded-full pointer-events-none" 
      />

      {/* Background gradients */}
      <motion.div 
        animate={{ scale: [1, 1.05, 1], x: [0, 20, 0], y: [0, -20, 0] }}
        transition={{ duration: 20, ease: "easeInOut", repeat: Infinity }}
        className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] bg-blue-500/10 dark:bg-blue-600/20 blur-[120px] rounded-full pointer-events-none" 
      />
      <motion.div 
        animate={{ scale: [1, 1.05, 1], x: [0, -20, 0], y: [0, 20, 0] }}
        transition={{ duration: 15, ease: "easeInOut", repeat: Infinity, delay: 2 }}
        className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[600px] h-[600px] bg-purple-500/10 dark:bg-purple-600/15 blur-[120px] rounded-full pointer-events-none" 
      />

      <motion.div style={{ y: yParallax }} className="max-w-7xl mx-auto px-6 w-full flex flex-col lg:grid lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
        
        {/* Left Side: Copy */}
        <div className="flex flex-col gap-6 w-full max-w-xl order-2 lg:order-1 items-center text-center lg:items-start lg:text-left mt-8 lg:mt-0">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 w-fit"
          >
            <Sparkles size={14} className="text-blue-600 dark:text-blue-400" />
            <span className="text-xs font-bold tracking-wide uppercase text-blue-700 dark:text-blue-300">
              AI-Powered Air Quality Intelligence
            </span>
          </motion.div>
          
          <h1 className="font-[800] leading-[1.05] tracking-tighter text-slate-900 dark:text-white" style={{ fontSize: 'clamp(32px, 5vw + 1rem, 72px)' }}>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.92, ease: "easeOut" }}>
              Predict Cleaner
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 1.04, ease: "easeOut" }}>
              Journeys
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 1.16, ease: "easeOut" }}>
              <span className="text-blue-600 dark:text-blue-400">Before You Travel</span>
            </motion.div>
          </h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 1.3 }}
            className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed mt-2"
          >
            Know tomorrow's air quality today. AirIndx combines AI, environmental intelligence, and route optimization to help you make healthier travel decisions.
          </motion.p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 1.4 }}
              className="w-full sm:w-auto"
            >
              <Link to="/signup" className="w-full sm:w-auto flex justify-center items-center gap-2 px-8 py-3.5 rounded-full bg-blue-600 text-white font-bold transition-all shadow-lg shadow-blue-600/20 border border-transparent hover:-translate-y-1 hover:shadow-blue-600/30 hover:bg-blue-500">
                Get Started
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 1.5 }}
              className="w-full sm:w-auto group"
            >
              <a href="#showcase" onClick={scrollToShowcase} className="w-full sm:w-auto flex justify-center items-center gap-2 px-8 py-3.5 rounded-full bg-transparent text-slate-900 dark:text-white font-semibold border border-slate-200 dark:border-[var(--border-subtle)] transition-colors relative overflow-hidden">
                <span className="relative z-10">Explore Product</span>
                <div className="absolute inset-x-0 bottom-0 h-full border-b-2 border-blue-500 opacity-0 group-hover:opacity-100 transform origin-left scale-x-0 group-hover:scale-x-100 transition-all duration-300"></div>
                <div className="absolute inset-0 bg-slate-50 dark:bg-[var(--bg-elevated)] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </a>
            </motion.div>
          </div>
        </div>

        {/* Right Side: Unified Product Mockup */}
        <div className="relative w-full aspect-square md:aspect-video lg:h-[600px] flex items-center justify-center order-1 lg:order-2">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-500/5 dark:bg-blue-500/10 blur-3xl rounded-full pointer-events-none"></div>
          
          <motion.div 
            style={{ rotateX, rotateY }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 1.8 }}
            className="premium-panel w-full h-full max-h-[500px] max-w-lg flex flex-col p-3 md:p-4 gap-3 md:gap-4 relative z-10"
          >
            <motion.div 
              animate={{ y: [-3, 3, -3] }}
              transition={{ duration: 7, ease: "easeInOut", repeat: Infinity }}
              className="w-full h-full flex flex-col gap-4"
            >
              {/* Top Bar: AI Status */}
              <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">AirIndx Engine Active</span>
                </div>
                <motion.div 
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 3, ease: "easeInOut", repeat: Infinity }}
                  className="flex items-center gap-1.5 bg-blue-50 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 px-2 py-1 rounded-md text-[10px] font-bold"
                >
                  <Brain size={12} /> Live Prediction
                </motion.div>
              </div>

              {/* Main Interactive Map Area */}
              <div className="flex-1 bg-slate-100 dark:bg-[var(--bg-elevated)] rounded-xl border border-slate-200 dark:border-[var(--border-subtle)] relative overflow-hidden flex items-center justify-center">
                {/* Fake Map Grid */}
                <div className="absolute inset-0 opacity-20 dark:opacity-[0.15]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
                
                {/* Route Line SVG */}
                <svg className="absolute w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <motion.path 
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 2, ease: "easeInOut", delay: 2.2 }}
                    d="M 20 80 C 40 80, 40 30, 80 30" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeDasharray="4 4" 
                    className="text-blue-500" 
                  />
                  {/* Moving Marker */}
                  <motion.circle 
                    r="2" 
                    fill="#3b82f6"
                    initial={{ offsetDistance: "0%" }}
                    animate={{ offsetDistance: "100%" }}
                    transition={{ duration: 6, ease: "linear", repeat: Infinity }}
                    style={{ offsetPath: 'path("M 20 80 C 40 80, 40 30, 80 30")' }}
                  />
                </svg>

                {/* Start Point */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 2.5 }}
                  className="absolute bottom-[15%] left-[15%] bg-white dark:bg-[var(--bg-tertiary)] p-2 rounded-xl shadow-lg border border-slate-200 dark:border-[var(--border-subtle)] z-10 flex flex-col items-center gap-1"
                >
                  <div className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded">AQI 284</div>
                  <div className="text-xs font-semibold text-slate-700 dark:text-white">Hyderabad</div>
                </motion.div>

                {/* End Point */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 2.7 }}
                  className="absolute top-[20%] right-[15%] bg-white dark:bg-[var(--bg-tertiary)] p-2 rounded-xl shadow-lg border border-slate-200 dark:border-[var(--border-subtle)] z-10 flex flex-col items-center gap-1"
                >
                  <div className="bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded">AQI 178</div>
                  <div className="text-xs font-semibold text-slate-700 dark:text-white">Bengaluru</div>
                </motion.div>

                {/* Prediction Overlay panel */}
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 2.9 }}
                  className="hidden md:block absolute top-4 left-4 bg-white/90 dark:bg-[var(--bg-tertiary)]/90 backdrop-blur-md p-3 rounded-lg border border-slate-200 dark:border-[var(--border-subtle)] shadow-lg"
                >
                  <div className="text-[10px] font-semibold text-slate-500 dark:text-[var(--text-muted)] mb-1 flex items-center gap-1"><Wind size={10} /> 24h Forecast</div>
                  <div className="flex items-end gap-2">
                    <div className="text-2xl font-bold text-slate-900 dark:text-white leading-none">
                      {/* <CountUp end={178} duration={2.5} delay={3.0} /> */}
                      178
                    </div>
                    <div className="text-[10px] text-emerald-500 font-bold mb-0.5">↓ 37% Better</div>
                  </div>
                </motion.div>
              </div>

              {/* Bottom Recommendation Panel */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 3.1 }}
                className="bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/20 p-3 rounded-xl flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <motion.div 
                    animate={{ boxShadow: ['0 0 0px rgba(16,185,129,0)', '0 0 15px rgba(16,185,129,0.3)', '0 0 0px rgba(16,185,129,0)'] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="bg-emerald-100 dark:bg-emerald-500/20 p-2 rounded-lg text-emerald-600 dark:text-emerald-400"
                  >
                    <ShieldCheck size={18} />
                  </motion.div>
                  <div>
                    <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300">Safe to Travel</div>
                    <div className="text-[10px] text-emerald-600 dark:text-emerald-400/80">Optimal route selected. 18% less exposure.</div>
                  </div>
                </div>
                <button className="bg-emerald-600 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg hover:-translate-y-0.5 transition-transform">
                  Start Route
                </button>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

      </motion.div>
    </section>
  );
}

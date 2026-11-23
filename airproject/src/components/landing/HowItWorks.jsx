import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Cloud, Brain, Route, Bell } from 'lucide-react';

const steps = [
  { icon: <MapPin size={24} />, title: "Detect User Location", color: "text-blue-400" },
  { icon: <Cloud size={24} />, title: "Collect AQI & Weather", color: "text-cyan-400" },
  { icon: <Brain size={24} />, title: "AI Predicts Future AQI", color: "text-purple-400" },
  { icon: <Route size={24} />, title: "Generate Healthier Routes", color: "text-pink-400" },
  { icon: <Bell size={24} />, title: "Send Personalized Alerts", color: "text-orange-400" }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">How It Works</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">A seamless pipeline from environmental data collection to personalized health insights.</p>
        </div>

        {/* Horizontal Timeline */}
        <div className="hidden md:flex justify-between items-center relative mt-20 max-w-5xl mx-auto">
          {/* Connecting Line background */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -translate-y-1/2 z-0"></div>
          
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              viewport={{ once: true }}
              className="relative z-10 flex flex-col items-center w-40"
            >
              <div className={`w-16 h-16 rounded-full glass-panel flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(255,255,255,0.05)] ${step.color}`}>
                {step.icon}
              </div>
              <h4 className="text-center text-sm font-semibold text-white">Step {index + 1}</h4>
              <p className="text-center text-xs text-gray-400 mt-2">{step.title}</p>
            </motion.div>
          ))}
        </div>

        {/* Vertical Timeline (Mobile) */}
        <div className="md:hidden flex flex-col gap-8 relative mt-10">
          <div className="absolute left-[31px] top-0 bottom-0 w-1 bg-white/10 z-0"></div>
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="relative z-10 flex items-center gap-6"
            >
              <div className={`w-16 h-16 shrink-0 rounded-full glass-panel flex items-center justify-center ${step.color}`}>
                {step.icon}
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Step {index + 1}</h4>
                <p className="text-sm text-gray-400 mt-1">{step.title}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

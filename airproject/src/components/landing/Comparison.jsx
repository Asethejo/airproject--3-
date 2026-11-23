import React from 'react';
import { motion } from 'framer-motion';
import { X, Check } from 'lucide-react';

export default function Comparison() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Why Choose AirIndx</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">See how we stack up against basic weather apps.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Traditional Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl bg-white/5 border border-white/10 opacity-70"
          >
            <h3 className="text-xl font-semibold mb-8 text-gray-300 text-center">Traditional AQI Apps</h3>
            <ul className="flex flex-col gap-5">
              <li className="flex items-center gap-3 text-gray-400">
                <X size={20} className="text-red-500 shrink-0" /> Show only current AQI
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <X size={20} className="text-red-500 shrink-0" /> No personalized recommendations
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <X size={20} className="text-red-500 shrink-0" /> No route optimization
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <X size={20} className="text-red-500 shrink-0" /> No predictive insights
              </li>
            </ul>
          </motion.div>

          {/* AirIndx Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl glass-panel relative border-purple-500/30"
            style={{ boxShadow: '0 0 40px rgba(139, 92, 246, 0.15)' }}
          >
            <div className="absolute -top-4 -right-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
              The Future
            </div>
            
            <div className="flex justify-center mb-8">
              <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">AirIndx</h3>
            </div>
            
            <ul className="flex flex-col gap-5">
              <li className="flex items-center gap-3 text-white font-medium">
                <Check size={20} className="text-green-400 shrink-0" /> Predictive AI Forecasting
              </li>
              <li className="flex items-center gap-3 text-white font-medium">
                <Check size={20} className="text-green-400 shrink-0" /> Personalized Alerts
              </li>
              <li className="flex items-center gap-3 text-white font-medium">
                <Check size={20} className="text-green-400 shrink-0" /> Cleaner Route Suggestions
              </li>
              <li className="flex items-center gap-3 text-white font-medium">
                <Check size={20} className="text-green-400 shrink-0" /> Health-Focused Intelligence
              </li>
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

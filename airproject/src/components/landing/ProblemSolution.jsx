import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, TrendingUp, ShieldAlert, Car, CheckCircle2 } from 'lucide-react';

export default function ProblemSolution() {
  return (
    <section className="py-24 bg-black/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* The Problem */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 text-red-400 text-sm font-semibold uppercase tracking-wider mb-2">
              <AlertTriangle size={16} /> The Problem
            </div>
            <h2 className="text-4xl font-bold leading-tight">Breathing Blindly <br />is Costing Your Health</h2>
            
            <div className="mt-4 flex flex-col gap-4">
              <ProblemCard icon={<TrendingUp />} text="Rising toxic air pollution across major Indian cities." />
              <ProblemCard icon={<ShieldAlert />} text="Severe long-term respiratory and cardiovascular health risks." />
              <ProblemCard icon={<Car />} text="Commuting through highly congested, polluted corridors unknowingly." />
            </div>
          </motion.div>

          {/* The Solution */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-8 md:p-12 rounded-3xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/20 rounded-full filter blur-3xl"></div>
            
            <div className="inline-flex items-center gap-2 text-purple-400 text-sm font-semibold uppercase tracking-wider mb-6">
              <CheckCircle2 size={16} /> Our Solution
            </div>
            <h3 className="text-3xl font-bold mb-8">Empowering You With Environmental Intelligence</h3>
            
            <ul className="flex flex-col gap-6">
              <SolutionItem title="Predict AQI Before Travel" desc="Know what the air quality will be like hours before you step outside." />
              <SolutionItem title="Cleaner Route Suggestions" desc="We map the pollution footprint of your trip and suggest healthier detours." />
              <SolutionItem title="Real-Time Health Alerts" desc="Personalized push notifications if pollution spikes above your sensitivity threshold." />
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

function ProblemCard({ icon, text }) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-xl border border-red-500/20 bg-red-500/5">
      <div className="text-red-400">{icon}</div>
      <p className="text-gray-300 font-medium">{text}</p>
    </div>
  );
}

function SolutionItem({ title, desc }) {
  return (
    <li className="flex gap-4">
      <div className="mt-1 text-purple-400">
        <CheckCircle2 size={20} />
      </div>
      <div>
        <h4 className="text-lg font-semibold mb-1 text-white">{title}</h4>
        <p className="text-sm text-gray-400 leading-relaxed">{desc}</p>
      </div>
    </li>
  );
}

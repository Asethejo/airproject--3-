import React from 'react';
import { motion } from 'framer-motion';
import { Brain, MapPin, Wind, Navigation } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">What is AirIndx?</h2>
          <p className="text-lg text-gray-400 leading-relaxed">
            AirIndx is a next-generation environmental intelligence platform. We combine real-time sensor data, live location, and traffic with advanced Artificial Intelligence to help you make health-aware travel decisions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FeatureBlock icon={<Wind />} title="Real-time AQI" desc="Live monitoring from thousands of stations across India." color="text-cyan-400" bg="bg-cyan-500/10" />
          <FeatureBlock icon={<Brain />} title="AI Forecasting" desc="Predict pollution spikes before they happen with our neural engine." color="text-purple-400" bg="bg-purple-500/10" />
          <FeatureBlock icon={<Navigation />} title="Smart Routing" desc="Navigate cities while actively avoiding high-pollution zones." color="text-blue-400" bg="bg-blue-500/10" />
          <FeatureBlock icon={<MapPin />} title="Live Location" desc="Personalized exposure tracking based on your exact GPS." color="text-green-400" bg="bg-green-500/10" />
        </div>
      </div>
    </section>
  );
}

function FeatureBlock({ icon, title, desc, color, bg }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="glass-panel p-6 rounded-2xl"
    >
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${bg} ${color}`}>
        {icon}
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-gray-400 leading-relaxed">{desc}</p>
    </motion.div>
  );
}

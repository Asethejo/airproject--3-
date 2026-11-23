import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LoadingSkeleton from '../common/LoadingSkeleton';
import ErrorState from '../common/ErrorState';
import EmptyState from '../common/EmptyState';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Defs, LinearGradient, Stop } from 'recharts';
import { useAppTheme } from '../../theme';

const CustomTooltip = ({ active, payload, label }) => {
  const { actualMode } = useAppTheme();
  if (active && payload && payload.length) {
    return (
      <div className="backdrop-blur border p-3 rounded-lg shadow-xl" style={{ background: actualMode === "light" ? "rgba(255, 255, 255, 0.95)" : "rgba(17, 24, 39, 0.9)", borderColor: actualMode === "light" ? "rgba(124, 58, 237, 0.3)" : "rgba(168, 85, 247, 0.3)" }}>
        <p className="text-sm mb-1" style={{ color: actualMode === "light" ? "#374151" : "#d1d5db" }}>{`Date: ${label}`}</p>
        <p className="text-blue-400 font-bold text-lg">
          {`AQI: ${payload[0].value}`}
        </p>
      </div>
    );
  }
  return null;
};

/**
 * Polished AQI History Area Chart
 */
const AQIHistoryChart = ({ data, loading, error }) => {
  const { actualMode } = useAppTheme();
  const [period, setPeriod] = useState('daily');
  
  if (loading) return <LoadingSkeleton type="chart" height={350} />;
  if (error) return <ErrorState message="Failed to load AQI history." />;
  if (!data) return <EmptyState message="No AQI history data." />;

  const chartData = (data[period] || []).map((item, idx) => ({
    name: item.date || item.week || item.month || idx,
    aqi: item.aqi,
  }));

  const periods = ['daily', 'weekly', 'monthly'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: 0.2, type: 'spring' }}
      className="glass-card" style={{ padding: "24px" }}
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-4 sm:space-y-0">
        <h3 className="font-semibold tracking-wide" style={{ color: "var(--text-primary)" }}>Historical AQI</h3>
        
        <div className="flex bg-gray-900/50 rounded-lg p-1 border border-gray-700/50">
          {periods.map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`relative px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
                period === p ? 'text-white' : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              {period === p && (
                <motion.div
                  layoutId="activePeriod"
                  className="absolute inset-0 bg-blue-600 rounded-md"
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  style={{ zIndex: -1 }}
                />
              )}
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
      </div>
      
      <div className="h-[250px] w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={period}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="h-full w-full"
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <Defs>
                  <LinearGradient id="colorAqi" x1="0" y1="0" x2="0" y2="1">
                    <Stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                    <Stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1} />
                  </LinearGradient>
                </Defs>
                <CartesianGrid strokeDasharray="3 3" stroke={actualMode === "light" ? "#e2e8f0" : "#374151"} vertical={false} opacity={0.5} />
                <XAxis 
                  dataKey="name" 
                  stroke={actualMode === "light" ? "#6b7280" : "#9ca3af"} 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                  dy={10}
                />
                <YAxis 
                  stroke={actualMode === "light" ? "#6b7280" : "#9ca3af"} 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                  dx={-10}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#3b82f6', strokeWidth: 1, strokeDasharray: '4 4' }} />
                <Area
                  type="monotone"
                  dataKey="aqi"
                  stroke="#60a5fa"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorAqi)"
                  isAnimationActive={true}
                  animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default AQIHistoryChart;

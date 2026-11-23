import React from 'react';
import { motion } from 'framer-motion';
import LoadingSkeleton from '../common/LoadingSkeleton';
import ErrorState from '../common/ErrorState';
import EmptyState from '../common/EmptyState';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, Defs, LinearGradient, Stop, CartesianGrid } from 'recharts';
import { useAppTheme } from '../../theme';

const CustomTooltip = ({ active, payload, label }) => {
  const { actualMode } = useAppTheme();
  const bgColor = actualMode === 'light' ? 'rgba(255, 255, 255, 0.95)' : 'rgba(17, 24, 39, 0.9)';
  const textColor = actualMode === 'light' ? '#374151' : '#d1d5db';
  const borderColor = actualMode === 'light' ? 'rgba(124, 58, 237, 0.3)' : 'rgba(168, 85, 247, 0.3)';

  if (active && payload && payload.length) {
    return (
      <div style={{ background: bgColor, borderColor }} className="backdrop-blur border p-3 rounded-lg shadow-xl">
        <p style={{ color: textColor }} className="text-sm mb-1">{`Time: ${label}`}</p>
        <p className="text-purple-500 font-bold text-lg" style={{ color: actualMode === 'light' ? '#7C3AED' : '#c084fc' }}>
          {`AQI: ${payload[0].value}`}
        </p>
      </div>
    );
  }
  return null;
};

/**
 * Polished AQI Trend Line Chart
 */
const AQITrendChart = ({ data, loading, error }) => {
  const { actualMode } = useAppTheme();

  if (loading) return <LoadingSkeleton type="chart" height={350} />;
  if (error) return <ErrorState message="Failed to load AQI trend." />;
  if (!data || data.length === 0) return <EmptyState message="No AQI trend data." />;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, type: 'spring' }}
      className="glass-card"
      style={{ padding: '24px' }}
    >
      <div className="flex justify-between items-center mb-6">
        <h3 style={{ color: 'var(--text-primary)' }} className="font-semibold tracking-wide">AQI Trend</h3>
        <span className="px-3 py-1 text-xs rounded-full border" style={{ backgroundColor: actualMode === 'light' ? 'rgba(124, 58, 237, 0.1)' : 'rgba(139, 92, 246, 0.1)', color: actualMode === 'light' ? '#7C3AED' : '#c084fc', borderColor: actualMode === 'light' ? 'rgba(124, 58, 237, 0.2)' : 'rgba(139, 92, 246, 0.2)' }}>Last 24 Hours</span>
      </div>
      
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <Defs>
              <LinearGradient id="aqiGradient" x1="0" y1="0" x2="1" y2="0">
                <Stop offset="0%" stopColor="#8b5cf6" stopOpacity={1} />
                <Stop offset="50%" stopColor="#d946ef" stopOpacity={1} />
                <Stop offset="100%" stopColor="#f43f5e" stopOpacity={1} />
              </LinearGradient>
            </Defs>
            <CartesianGrid strokeDasharray="3 3" stroke={actualMode === 'light' ? '#e5e7eb' : '#374151'} vertical={false} opacity={0.5} />
            <XAxis 
              dataKey="time" 
              stroke={actualMode === 'light' ? '#6b7280' : '#9ca3af'} 
              fontSize={12} 
              tickLine={false} 
              axisLine={false} 
              dy={10}
            />
            <YAxis 
              stroke={actualMode === 'light' ? '#6b7280' : '#9ca3af'} 
              fontSize={12} 
              tickLine={false} 
              axisLine={false} 
              dx={-10}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: actualMode === 'light' ? '#7C3AED' : '#8b5cf6', strokeWidth: 1, strokeDasharray: '4 4' }} />
            <Line
              type="monotone"
              dataKey="aqi"
              stroke="url(#aqiGradient)"
              strokeWidth={4}
              dot={false}
              activeDot={{ r: 6, fill: actualMode === 'light' ? '#ffffff' : '#1e1b4b', stroke: actualMode === 'light' ? '#7C3AED' : '#d946ef', strokeWidth: 2 }}
              isAnimationActive={true}
              animationDuration={2000}
              animationEasing="ease-in-out"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default AQITrendChart;

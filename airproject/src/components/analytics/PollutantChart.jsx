import React from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useAppTheme } from '../../theme';
import LoadingSkeleton from '../common/LoadingSkeleton';
import ErrorState from '../common/ErrorState';
import EmptyState from '../common/EmptyState';

const COLORS = ['#8b5cf6', '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#06b6d4'];

const CustomTooltip = ({ active, payload }) => {
  const { actualMode } = useAppTheme();
  if (active && payload && payload.length) {
    return (
      <div className="backdrop-blur border p-3 rounded-lg shadow-xl" style={{ background: actualMode === "light" ? "rgba(255, 255, 255, 0.95)" : "rgba(17, 24, 39, 0.9)", borderColor: actualMode === "light" ? "rgba(124, 58, 237, 0.3)" : "rgba(168, 85, 247, 0.3)" }}>
        <p className="text-sm mb-1 font-medium" style={{ color: actualMode === "light" ? "#374151" : "#d1d5db" }}>{payload[0].name}</p>
        <p className="font-bold text-lg" style={{ color: payload[0].payload.fill }}>
          {`${payload[0].value}%`}
        </p>
      </div>
    );
  }
  return null;
};

const CustomLegend = (props) => {
  const { payload } = props;
  return (
    <ul className="flex flex-wrap justify-center gap-3 mt-4">
      {payload.map((entry, index) => (
        <li key={`item-${index}`} className="flex items-center text-sm text-gray-300">
          <span 
            className="w-3 h-3 rounded-full mr-2 shadow-[0_0_8px_rgba(0,0,0,0.5)]" 
            style={{ backgroundColor: entry.color, boxShadow: `0 0 8px ${entry.color}80` }}
          />
          {entry.value}
        </li>
      ))}
    </ul>
  );
};

/**
 * Polished Pollutant Distribution Doughnut Chart
 */
const PollutantChart = ({ data, loading, error }) => {
  if (loading) return <LoadingSkeleton type="chart" height={350} />;
  if (error) return <ErrorState message="Failed to load pollutant data." />;
  if (!data || Object.keys(data).length === 0) return <EmptyState message="No pollutant data." />;

  const chartData = Object.entries(data).map(([name, value], index) => ({ 
    name, 
    value,
    fill: COLORS[index % COLORS.length]
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: 0.1, type: 'spring' }}
      className="glass-card" style={{ padding: "24px" }}
    >
      <h3 className="font-semibold tracking-wide mb-6" style={{ color: "var(--text-primary)" }}>Pollutant Distribution</h3>
      <div className="h-[300px] w-full relative">
        <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none z-0">
          <span className="text-gray-400 text-sm">Primary</span>
          <span className="text-white text-2xl font-bold">PM2.5</span>
        </div>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={80}
              outerRadius={110}
              paddingAngle={5}
              dataKey="value"
              stroke="none"
              isAnimationActive={true}
              animationDuration={1500}
              animationEasing="ease-out"
              cornerRadius={6}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} style={{ filter: `drop-shadow(0px 0px 8px ${entry.fill}60)` }} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend content={<CustomLegend />} verticalAlign="bottom" height={36} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default PollutantChart;

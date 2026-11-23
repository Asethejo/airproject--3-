import React from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import LoadingSkeleton from '../common/LoadingSkeleton';
import ErrorState from '../common/ErrorState';
import EmptyState from '../common/EmptyState';
import { Card, CardContent, Typography } from '@mui/material';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

/**
 * Polished WeatherCard – displays a weather metric with icon, value, unit, status and a tiny sparkline.
 */
const WeatherCard = ({ data, loading, error }) => {
  if (loading) return <LoadingSkeleton type="weather" />;
  if (error) return <ErrorState message="Failed to load weather." />;
  if (!data) return <EmptyState message="No weather data." />;

  const { icon, value, unit, status, sparkline, subText } = data;
  const isNumeric = typeof value === 'number' || (typeof value === 'string' && !isNaN(parseFloat(value)));

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5, type: 'spring' }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="group relative"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-xl blur-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
      <Card className="relative bg-gray-800 bg-opacity-40 backdrop-blur-md rounded-xl border border-gray-700 group-hover:border-blue-400/50 shadow-lg overflow-hidden transition-all duration-300">
        <CardContent className="flex flex-col items-center p-6">
          <motion.div 
            className="text-5xl mb-3 text-cyan-400 p-3 bg-cyan-500/10 rounded-full border border-cyan-500/20"
            whileHover={{ scale: 1.1, rotate: [0, -10, 10, -10, 0] }}
            transition={{ duration: 0.5 }}
          >
            {icon}
          </motion.div>
          <div className="flex items-baseline space-x-1">
            <Typography variant="h3" className="text-white font-bold tracking-tight">
              {isNumeric ? (
                <CountUp end={parseFloat(value)} duration={2.5} separator="," decimals={value % 1 !== 0 ? 1 : 0} />
              ) : (
                value
              )}
            </Typography>
            <Typography variant="h6" className="text-cyan-300 font-medium">
              {unit}
            </Typography>
          </div>
          <Typography variant="subtitle1" className="text-blue-300 mb-2 font-medium bg-blue-900/30 px-3 py-1 rounded-full mt-2 border border-blue-800/50">
            {status}
          </Typography>
          {sparkline && (
            <div className="w-full mt-4 h-12 opacity-70 group-hover:opacity-100 transition-opacity">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={sparkline}>
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#22d3ee" 
                    strokeWidth={3} 
                    dot={false} 
                    isAnimationActive={true} 
                    animationDuration={1500}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
          {subText && (
            <Typography variant="caption" className="text-gray-400 mt-3 text-center">
              {subText}
            </Typography>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default WeatherCard;

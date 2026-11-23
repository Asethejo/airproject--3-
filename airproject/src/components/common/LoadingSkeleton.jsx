import React from 'react';
import { motion } from 'framer-motion';

/**
 * Generic and variant-based loading skeleton used throughout the dashboard.
 * Props:
 *   type: 'chart' | 'card' | 'weather' | 'summary' | 'default'
 *   height: number (px) – fallback height for default.
 *   width: string – tailwind width class, e.g., "w-full".
 */
const LoadingSkeleton = ({ type = 'default', height = 200, width = "w-full" }) => {
  const baseClasses = "bg-gray-800 bg-opacity-40 backdrop-blur-md rounded-xl border border-gray-700/50 shadow-lg overflow-hidden relative";
  
  // A glowing pulse element that sweeps across
  const Shimmer = () => (
    <motion.div
      className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-purple-500/10 to-transparent"
      animate={{ translateX: ['-100%', '200%'] }}
      transition={{ repeat: Infinity, duration: 1.8, ease: 'linear' }}
    />
  );

  if (type === 'summary' || type === 'card') {
    return (
      <div className={`${width} ${baseClasses} p-4 h-[120px] flex items-center space-x-4`}>
        <Shimmer />
        <div className="w-12 h-12 rounded-full bg-gray-700/50 flex-shrink-0 animate-pulse" />
        <div className="flex-col flex-grow space-y-3">
          <div className="h-6 w-1/2 bg-gray-700/50 rounded animate-pulse" />
          <div className="h-4 w-1/3 bg-gray-700/50 rounded animate-pulse" />
        </div>
      </div>
    );
  }

  if (type === 'weather') {
    return (
      <div className={`${width} ${baseClasses} p-4 h-[180px] flex flex-col items-center justify-center space-y-3`}>
        <Shimmer />
        <div className="w-10 h-10 rounded-full bg-gray-700/50 animate-pulse" />
        <div className="h-6 w-24 bg-gray-700/50 rounded animate-pulse" />
        <div className="h-4 w-16 bg-gray-700/50 rounded animate-pulse" />
        <div className="h-10 w-full bg-gray-700/50 rounded animate-pulse mt-2" />
      </div>
    );
  }

  if (type === 'chart') {
    return (
      <div className={`${width} ${baseClasses} p-4 h-[300px] flex flex-col space-y-4`}>
        <Shimmer />
        <div className="h-6 w-1/3 bg-gray-700/50 rounded animate-pulse mb-4" />
        <div className="flex-grow w-full bg-gray-700/30 rounded flex items-end justify-between px-4 pb-4">
          <div className="h-1/3 w-8 bg-gray-700/50 rounded animate-pulse" />
          <div className="h-2/3 w-8 bg-gray-700/50 rounded animate-pulse delay-75" />
          <div className="h-1/2 w-8 bg-gray-700/50 rounded animate-pulse delay-150" />
          <div className="h-3/4 w-8 bg-gray-700/50 rounded animate-pulse delay-200" />
          <div className="h-full w-8 bg-gray-700/50 rounded animate-pulse delay-300" />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`${width} ${baseClasses}`}
      style={{ height }}
    >
      <Shimmer />
      <motion.div 
        className="w-full h-full bg-gray-700/50"
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      />
    </div>
  );
};

export default LoadingSkeleton;

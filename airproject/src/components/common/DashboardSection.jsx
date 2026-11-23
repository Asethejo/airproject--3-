import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable DashboardSection wrapper component.
 * Features: fade-up entry animation, title, optional subtitle, right-side action slot, consistent spacing.
 */
const DashboardSection = ({ title, subtitle, actionSlot, children, delay = 0 }) => {
  return (
    <motion.section
      className="mb-12 w-full"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, delay, type: 'spring', stiffness: 50 }}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 pb-2 border-b border-gray-700">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-wide">
            {title}
          </h2>
          {subtitle && (
            <p className="text-gray-400 mt-1 text-sm md:text-base">
              {subtitle}
            </p>
          )}
        </div>
        {actionSlot && (
          <div className="mt-4 sm:mt-0">
            {actionSlot}
          </div>
        )}
      </div>
      
      {/* Content wrapper with consistent grid/spacing handled by the parent or children */}
      <div className="w-full">
        {children}
      </div>
    </motion.section>
  );
};

export default DashboardSection;

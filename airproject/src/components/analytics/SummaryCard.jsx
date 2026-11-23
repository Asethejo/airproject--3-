import React from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import LoadingSkeleton from '../common/LoadingSkeleton';
import ErrorState from '../common/ErrorState';
import EmptyState from '../common/EmptyState';
import { Card, CardContent, Typography } from '@mui/material';
import { Icon } from '@mui/material';

/**
 * Polished SummaryCard – reusable card for displaying a numeric value with an icon and description.
 * Features count-up animations and premium hover interactions.
 */
const SummaryCard = ({ data, loading, error }) => {
  if (loading) return <LoadingSkeleton type="summary" />;
  if (error) return <ErrorState message="Failed to load summary." />;
  if (!data) return <EmptyState message="No summary data." />;

  const { icon, value, label, subLabel } = data;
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
      <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300" />
      <Card className="relative bg-gray-800 bg-opacity-60 backdrop-blur-md rounded-xl border border-gray-700 group-hover:border-purple-500/50 shadow-lg overflow-visible">
        <CardContent className="flex items-center space-x-5 p-6">
          {icon && (
            <motion.div
              whileHover={{ rotate: 15, scale: 1.1 }}
              className="w-14 h-14 rounded-full bg-purple-500/10 flex items-center justify-center border border-purple-500/20"
            >
              <Icon className="text-purple-400 text-3xl">{icon}</Icon>
            </motion.div>
          )}
          <div className="flex flex-col">
            <Typography variant="h4" className="text-white font-bold tracking-tight">
              {isNumeric ? (
                <CountUp end={parseFloat(value)} duration={2.5} separator="," decimals={value % 1 !== 0 ? 1 : 0} />
              ) : (
                value
              )}
            </Typography>
            <Typography variant="subtitle1" className="text-gray-400 mt-1 font-medium">
              {label}
            </Typography>
            {subLabel && (
              <Typography variant="caption" className="text-purple-400 mt-1 bg-purple-500/10 px-2 py-0.5 rounded-full self-start inline-block">
                {subLabel}
              </Typography>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default SummaryCard;

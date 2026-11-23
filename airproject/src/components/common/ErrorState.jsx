import React from 'react';
import { motion } from 'framer-motion';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import ReplayIcon from '@mui/icons-material/Replay';

/**
 * Polished Error UI component.
 * Props:
 *   title: string
 *   message: string
 *   onRetry: function
 */
const ErrorState = ({ title = 'Something Went Wrong', message = 'We encountered an error while loading this data. Please try again.', onRetry }) => (
  <motion.div
    className="flex flex-col items-center justify-center p-8 bg-gray-800 bg-opacity-40 backdrop-blur-md rounded-2xl border border-red-900/30 shadow-[0_4px_20px_rgba(220,38,38,0.1)] text-center"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, type: "spring", stiffness: 200 }}
  >
    <motion.div 
      className="mb-4 text-red-400 bg-red-500/10 p-4 rounded-full"
      animate={{ 
        rotate: [0, -10, 10, -10, 10, 0],
        scale: [1, 1.1, 1.1, 1.1, 1.1, 1]
      }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      <ErrorOutlineIcon style={{ fontSize: 64 }} />
    </motion.div>
    
    <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
    <p className="text-gray-400 mb-6 max-w-sm">{message}</p>
    
    {onRetry && (
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onRetry}
        className="flex items-center px-6 py-2.5 bg-red-600 hover:bg-red-500 text-white rounded-lg shadow-[0_0_15px_rgba(220,38,38,0.4)] transition-all font-medium"
      >
        <ReplayIcon className="mr-2" fontSize="small" />
        Try Again
      </motion.button>
    )}
  </motion.div>
);

export default ErrorState;

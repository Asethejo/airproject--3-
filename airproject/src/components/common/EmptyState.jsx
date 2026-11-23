import React from 'react';
import { motion } from 'framer-motion';
import RefreshIcon from '@mui/icons-material/Refresh';
import InboxIcon from '@mui/icons-material/Inbox';

/**
 * Polished Empty state UI component.
 * Props:
 *   title: string
 *   message: string
 *   onRefresh: function
 */
const EmptyState = ({ title = 'No Data Found', message = 'There is currently no data available for this section.', onRefresh }) => (
  <motion.div
    className="flex flex-col items-center justify-center p-8 bg-gray-800 bg-opacity-40 backdrop-blur-md rounded-2xl border border-gray-700/50 shadow-lg text-center"
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
  >
    <motion.div 
      className="mb-4 text-purple-400 bg-purple-500/10 p-4 rounded-full"
      whileHover={{ scale: 1.1, rotate: 5 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <InboxIcon style={{ fontSize: 64 }} />
    </motion.div>
    
    <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
    <p className="text-gray-400 mb-6 max-w-sm">{message}</p>
    
    {onRefresh && (
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onRefresh}
        className="flex items-center px-6 py-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-lg shadow-[0_0_15px_rgba(124,58,237,0.4)] transition-all font-medium"
      >
        <RefreshIcon className="mr-2" fontSize="small" />
        Refresh Data
      </motion.button>
    )}
  </motion.div>
);

export default EmptyState;

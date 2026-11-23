import React from 'react';
import { Bookmark } from 'lucide-react';
import { motion } from 'framer-motion';
import { useFavorites } from '../../hooks/useFavorites';

export default function FavoriteButton({ cityName, className = '', size = 20 }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(cityName);

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={(e) => {
        e.stopPropagation();
        toggleFavorite(cityName);
      }}
      className={`flex items-center justify-center transition-colors focus:outline-none ${className}`}
      aria-label={active ? "Remove from favorites" : "Add to favorites"}
    >
      <Bookmark 
        size={size} 
        className={`transition-all duration-300 ${active ? 'fill-blue-500 text-blue-500' : 'text-slate-400 hover:text-blue-500'}`} 
      />
    </motion.button>
  );
}

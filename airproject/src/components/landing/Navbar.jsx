import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Wind, Sun, Moon, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppTheme } from '../../theme/ThemeContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { actualMode, changeTheme } = useAppTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <motion.nav 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'landing-nav-glass py-4' : 'landing-nav-transparent py-6'}`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group" onClick={closeMenu}>
            <div className="bg-blue-600 text-white p-1.5 rounded-lg group-hover:bg-blue-500 transition-colors">
              <Wind size={20} />
            </div>
            <span className="text-xl font-bold tracking-tight">AirIndx</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center lg:gap-8 gap-4 text-sm font-medium">
            <a href="#features" className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors">Features</a>
            <a href="#product" className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors">Product</a>
            <a href="#about" className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors">About</a>
            <a href="#contact" className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors">Contact</a>
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-4">
            
            {/* Segmented Theme Toggle */}
            <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-full border border-slate-200 dark:border-slate-700">
              <button 
                onClick={() => changeTheme('light')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${actualMode === 'light' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'}`}
              >
                <Sun size={14} /> Light
              </button>
              <button 
                onClick={() => changeTheme('dark')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${actualMode === 'dark' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'}`}
              >
                <Moon size={14} /> Dark
              </button>
            </div>

            <div className="h-4 w-px bg-slate-300 dark:bg-slate-700 mx-2"></div>

            <Link to="/login" className="text-sm font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors">
              Login
            </Link>
            <Link to="/signup" className="text-sm font-semibold bg-blue-600 text-white px-5 py-2.5 rounded-full hover:bg-blue-700 transition-colors btn-scale">
              Get Started
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-slate-600 dark:text-slate-300 z-[60] relative" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <AnimatePresence mode="wait">
              <motion.div
                key={mobileMenuOpen ? "close" : "open"}
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.2 }}
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </motion.div>
            </AnimatePresence>
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[55] md:hidden"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[80%] max-w-sm bg-white dark:bg-[var(--bg-main)] z-[55] shadow-2xl flex flex-col md:hidden border-l border-slate-200 dark:border-[var(--border-subtle)]"
            >
              <div className="flex flex-col h-full pt-24 px-6 pb-8 overflow-y-auto">
                <div className="flex flex-col gap-6 text-lg font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-white/5 pb-8">
                  <a href="#features" onClick={closeMenu} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Features</a>
                  <a href="#product" onClick={closeMenu} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Product</a>
                  <a href="#about" onClick={closeMenu} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">About</a>
                  <a href="#contact" onClick={closeMenu} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Contact</a>
                </div>
                
                <div className="py-8 flex flex-col gap-6">
                  {/* Theme Toggle in Mobile */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-600 dark:text-slate-400">Theme</span>
                    <div className="flex items-center bg-slate-100 dark:bg-[var(--bg-elevated)] p-1 rounded-full">
                      <button 
                        onClick={() => changeTheme('light')}
                        className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all ${actualMode === 'light' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 dark:text-slate-400'}`}
                      >
                        <Sun size={14} /> Light
                      </button>
                      <button 
                        onClick={() => changeTheme('dark')}
                        className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all ${actualMode === 'dark' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-500 dark:text-slate-400'}`}
                      >
                        <Moon size={14} /> Dark
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-auto flex flex-col gap-4">
                  <Link to="/login" onClick={closeMenu} className="w-full py-3.5 rounded-full text-center text-slate-900 dark:text-white font-semibold border border-slate-200 dark:border-[var(--border-subtle)] hover:bg-slate-50 dark:hover:bg-[var(--bg-elevated)] transition-colors">
                    Login
                  </Link>
                  <Link to="/signup" onClick={closeMenu} className="w-full py-3.5 rounded-full text-center bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors">
                    Get Started
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

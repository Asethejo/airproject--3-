import React from 'react';
import { Link } from 'react-router-dom';
import { Wind } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start text-center md:text-left gap-12 mb-16">
          
          {/* Left: Logo & Desc */}
          <div className="max-w-sm flex flex-col items-center md:items-start">
            <Link to="/" className="flex items-center gap-2 mb-4 group">
              <div className="bg-blue-600 text-white p-1 rounded-md group-hover:bg-blue-500 transition-colors">
                <Wind size={18} />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">AirIndx</span>
            </Link>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              AI-Powered Air Quality Intelligence. Know tomorrow's air quality today, and breathe easier.
            </p>
          </div>
          
          {/* Right: Links */}
          <div className="flex flex-col md:flex-row gap-10 md:gap-16 w-full md:w-auto">
            <div className="flex flex-col gap-6 md:gap-4">
              <a href="#features" className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors">Features</a>
              <a href="#showcase" className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors">Product</a>
              <a href="#contact" className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors">Contact</a>
            </div>
            
            <div className="flex flex-col gap-6 md:gap-4">
              <Link to="/privacy" className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors">Terms of Service</Link>
              <a href="https://github.com" className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors">GitHub</a>
            </div>
          </div>
          
        </div>
        
        {/* Bottom */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex justify-center md:justify-between items-center text-center md:text-left">
          <p className="text-xs text-slate-500 dark:text-slate-500">
            &copy; {new Date().getFullYear()} AirIndx. All rights reserved.
          </p>
        </div>
        
      </div>
    </footer>
  );
}

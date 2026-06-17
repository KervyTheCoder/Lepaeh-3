import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Home, Sun, Moon } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useTheme } from '../hooks/ThemeContext';

export default function SecondaryNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  
  const isDarkMode = theme === 'dark';
  // location.key is 'default' on initial page load (direct entry)
  const isDirectEntry = location.key === 'default';

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-8 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between pointer-events-auto">
        <div className="flex items-center gap-4 transition-all duration-300">
          <AnimatePresence mode="popLayout">
            {!isDirectEntry && (
              <motion.button
                key="back-button"
                initial={{ opacity: 0, scale: 0.8, x: -20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.8, x: -20 }}
                transition={{ duration: 0.3 }}
                onClick={() => navigate(-1)}
                whileHover={{ scale: 1.1, x: -5 }}
                whileTap={{ scale: 0.95 }}
                className="w-12 h-12 flex items-center justify-center rounded-full bg-white/70 dark:bg-white/5 backdrop-blur-xl border border-black/10 dark:border-white/10 text-slate-900 dark:text-white shadow-lg hover:bg-[#E31837] hover:border-[#E31837] hover:text-white transition-all duration-300 group"
                title="Page précédente"
              >
                <ArrowLeft className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </motion.button>
            )}
          </AnimatePresence>

          <motion.div
            layout
            whileHover={{ scale: 1.1, y: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              to="/"
              className="w-12 h-12 flex items-center justify-center rounded-full bg-white/70 dark:bg-white/5 backdrop-blur-xl border border-black/10 dark:border-white/10 text-slate-900 dark:text-white shadow-lg hover:bg-[#00209F] hover:border-[#00209F] hover:text-white transition-all duration-300 group"
              title="Accueil"
            >
              <Home className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* Theme Toggle Button */}
        <motion.button
          onClick={toggleTheme}
          whileHover={{ scale: 1.1, rotate: 15 }}
          whileTap={{ scale: 0.95 }}
          className="w-12 h-12 flex items-center justify-center rounded-full bg-white/70 dark:bg-white/5 backdrop-blur-xl border border-black/10 dark:border-white/10 text-slate-900 dark:text-white shadow-lg hover:bg-[#E31837] hover:border-[#E31837] hover:text-white transition-all duration-300 group"
          title={isDarkMode ? "Passer en mode clair" : "Passer en mode sombre"}
        >
          {isDarkMode ? (
            <Sun className="w-5 h-5 group-hover:scale-110 transition-transform" />
          ) : (
            <Moon className="w-5 h-5 group-hover:scale-110 transition-transform" />
          )}
        </motion.button>
      </div>
    </nav>
  );
}

import React, { useState, useEffect } from 'react';
import { Menu, X, Music, Volume2, VolumeX, Instagram, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  onNavClick: (sectionId: string) => void;
  activeSection: string;
  isMuted: boolean;
  onToggleMute: () => void;
  isDeckPlaying: boolean;
  theme: 'red' | 'blue';
  onToggleTheme: (theme: 'red' | 'blue') => void;
}

export default function Header({
  onNavClick,
  activeSection,
  isMuted,
  onToggleMute,
  isDeckPlaying,
  theme,
  onToggleTheme,
}: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'bio', label: 'Biography' },
    { id: 'genres', label: 'Music Genres' },
    { id: 'deck', label: 'Virtual DJ Deck' },
    { id: 'gallery', label: 'Showcase' },
    { id: 'contact', label: 'Bookings' },
  ];

  const handleItemClick = (id: string) => {
    onNavClick(id);
    setIsOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/5 backdrop-blur-xl border-b border-white/10 py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Name */}
        <div 
          className="flex items-center gap-2.5 cursor-pointer group"
          onClick={() => handleItemClick('hero')}
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-brand-red/15 border border-brand-red/30 overflow-hidden">
            <Music className="w-5 h-5 text-brand-red animate-pulse" />
            <div className="absolute inset-0 bg-brand-red/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          <div>
            <span className="font-display font-extrabold text-lg sm:text-xl tracking-wider text-white select-none">
              GOLF<span className="text-brand-red neon-glow-red">REDMOUTH</span>
            </span>
            <span className="hidden sm:block text-[10px] text-gray-400 tracking-widest font-mono uppercase leading-none">
              DJ RED MOUSE // Senior Editor
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              className={`text-sm tracking-wide font-medium transition-colors relative py-1.5 cursor-pointer ${
                activeSection === item.id ? 'text-brand-red' : 'text-gray-300 hover:text-white'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-red rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {/* Audio Engine Status Indicator */}
          {isDeckPlaying && (
            <div className="hidden sm:flex items-center gap-2 bg-brand-red/10 border border-brand-red/30 px-3 py-1 rounded-full text-[10px] text-brand-red font-mono uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-red"></span>
              </span>
              Deck Live
            </div>
          )}

          {/* Mute/Unmute Trigger */}
          <button
            onClick={onToggleMute}
            className={`p-2.5 rounded-full border transition-all duration-300 cursor-pointer ${
              isMuted
                ? 'bg-white/5 text-gray-400 border-white/10 hover:text-white'
                : 'bg-brand-red/10 text-brand-red border-brand-red/30 hover:bg-brand-red hover:text-white'
            }`}
            title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
          >
            {isMuted ? <VolumeX className="w-4.5 h-4.5" /> : <Volume2 className="w-4.5 h-4.5 animate-pulse" />}
          </button>

          {/* Theme Switcher */}
          <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 p-1.5 rounded-full" id="theme-switcher-desktop">
            <button
              onClick={() => onToggleTheme('red')}
              className={`w-4 h-4 rounded-full bg-[#ff1e56] transition-all cursor-pointer ${
                theme === 'red' ? 'ring-2 ring-white scale-110 shadow-md shadow-[#ff1e56]/40' : 'opacity-50 hover:opacity-100'
              }`}
              title="Dark Red Theme"
              id="theme-btn-red"
            />
            <button
              onClick={() => onToggleTheme('blue')}
              className={`w-4 h-4 rounded-full bg-[#00f2fe] transition-all cursor-pointer ${
                theme === 'blue' ? 'ring-2 ring-white scale-110 shadow-md shadow-[#00f2fe]/40' : 'opacity-50 hover:opacity-100'
              }`}
              title="Neon Blue Theme"
              id="theme-btn-blue"
            />
          </div>

          {/* Booking CTA button */}
          <button
            onClick={() => handleItemClick('contact')}
            className="hidden sm:inline-flex items-center justify-center px-6 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white/20 text-white cursor-pointer transition-all duration-300"
          >
            Book Now
          </button>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-gray-400 hover:text-white focus:outline-none cursor-pointer"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-brand-dark/95 border-b border-white/10 backdrop-blur-md overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  className={`block w-full text-left px-3 py-3 rounded-lg text-base font-semibold transition-colors cursor-pointer ${
                    activeSection === item.id
                      ? 'bg-brand-red/10 text-brand-red'
                      : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between px-3">
                <span className="text-xs font-mono text-gray-400">DJ.REDMOUTH@GMAIL.COM</span>
                <div className="flex gap-3">
                  <a
                    href="https://instagram.com/golfdj.redmouth"
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 bg-white/5 text-gray-300 rounded-lg hover:text-brand-red"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href="mailto:dj.redmouth@gmail.com"
                    className="p-2 bg-white/5 text-gray-300 rounded-lg hover:text-brand-red"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Mobile Theme Selection */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between px-3">
                <span className="text-[10px] font-mono tracking-wider text-gray-400 uppercase">THEME</span>
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 p-1 rounded-full" id="theme-switcher-mobile">
                  <button
                    onClick={() => onToggleTheme('red')}
                    className={`px-3 py-1 rounded-md text-[10px] font-mono tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
                      theme === 'red'
                        ? 'bg-brand-red text-white font-bold'
                        : 'bg-transparent text-gray-400 hover:text-white'
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full bg-[#ff1e56]" />
                    RED
                  </button>
                  <button
                    onClick={() => onToggleTheme('blue')}
                    className={`px-3 py-1 rounded-md text-[10px] font-mono tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
                      theme === 'blue'
                        ? 'bg-brand-red text-white font-bold'
                        : 'bg-transparent text-gray-400 hover:text-white'
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full bg-[#00f2fe]" />
                    BLUE
                  </button>
                </div>
              </div>
              <button
                onClick={() => handleItemClick('contact')}
                className="w-full py-3 mt-4 text-center rounded-lg bg-white/10 border border-white/15 text-white font-bold tracking-widest uppercase transition-colors"
              >
                Book DJ GolfRedmouth
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

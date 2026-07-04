import React from 'react';
import { Play, Sparkles, Calendar, ArrowDown, Instagram, Phone, Mail } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onPlayClick: () => void;
  onBookClick: () => void;
}

export default function Hero({ onPlayClick, onBookClick }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-brand-dark overflow-hidden pt-20"
    >
      {/* Dynamic Ambient Background Lights */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] bg-brand-red/25 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '10s' }} />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-violet-800/25 rounded-full blur-[150px] animate-pulse" style={{ animationDuration: '14s' }} />
        <div className="absolute top-[20%] right-[10%] w-[35%] h-[35%] bg-orange-500/15 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '8s' }} />
        {/* Fine grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] opacity-25" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 sm:py-24 flex flex-col items-center justify-center text-center z-10">
        
        {/* Senior Editor Tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-red/10 border border-brand-red/35 text-[10px] sm:text-xs font-mono uppercase tracking-widest text-brand-red mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '3s' }} />
          Senior Editor & Official DJ Bio
        </motion.div>

        {/* Huge Headline: GOLF REDMOUTH */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-6 relative"
        >
          <h1 className="font-display font-extrabold text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight text-white select-none leading-none">
            GOLF
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-red to-brand-red neon-glow-red mt-2">
              REDMOUTH
            </span>
          </h1>
          <p className="font-mono text-xs sm:text-sm md:text-base text-gray-400 tracking-[0.35em] sm:tracking-[0.5em] uppercase mt-4">
            DJ RED MOUSE — ELECTRONIC MUSIC ARTIST
          </p>
        </motion.div>

        {/* The Quote */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-2xl mb-12"
        >
          <p className="font-display italic text-lg sm:text-xl md:text-2xl text-white/90 font-medium leading-relaxed">
            &ldquo;The night is my stage, and the beat is my story.&rdquo;
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-transparent via-brand-red to-transparent mx-auto mt-4" />
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-16 w-full max-w-md sm:max-w-none"
        >
          {/* Deck Button */}
          <button
            onClick={onPlayClick}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white hover:bg-white/90 text-brand-dark font-bold tracking-wider uppercase text-sm shadow-xl hover:shadow-white/10 transition-all flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-brand-dark text-brand-dark" />
            Launch DJ Deck
          </button>

          {/* Book Button */}
          <button
            onClick={onBookClick}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-transparent hover:bg-brand-red/10 text-white font-bold tracking-wider uppercase text-sm border-2 border-brand-red/40 hover:border-brand-red transition-all flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-brand-red" />
            Book Club Gig
          </button>
        </motion.div>

        {/* Quick Contact & Social Handles */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 font-mono text-[11px] sm:text-xs text-gray-400 border-t border-white/5 pt-8 w-full max-w-3xl"
        >
          <a
            href="tel:0812949669"
            className="flex items-center gap-2 hover:text-white transition-colors"
          >
            <Phone className="w-4 h-4 text-brand-red" />
            <span>0812-949-669</span>
          </a>
          <span className="hidden sm:inline text-white/20">|</span>
          <a
            href="mailto:dj.redmouth@gmail.com"
            className="flex items-center gap-2 hover:text-white transition-colors"
          >
            <Mail className="w-4 h-4 text-brand-red" />
            <span>DJ.REDMOUTH@GMAIL.COM</span>
          </a>
          <span className="hidden sm:inline text-white/20">|</span>
          <a
            href="https://instagram.com/golfdj.redmouth"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 hover:text-white transition-colors"
          >
            <Instagram className="w-4 h-4 text-brand-red" />
            <span>@GOLFDJ.REDMOUTH</span>
          </a>
        </motion.div>
      </div>

      {/* Floating Animated Beats Visual */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-1.5 text-gray-500 hover:text-white transition-colors duration-300">
        <span className="text-[10px] tracking-widest font-mono uppercase">Explore Bio</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4.5 h-4.5 text-brand-red" />
        </motion.div>
      </div>
    </section>
  );
}

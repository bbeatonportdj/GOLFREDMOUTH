import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Bio from './components/Bio';
import BentoGrid from './components/BentoGrid';
import DJDeck from './components/DJDeck';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import { audioEngine } from './lib/audioEngine';
import { Music, Instagram, Mail, Phone, Calendar, Facebook, MessageCircle, Share2, Copy, Check, Disc } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isMuted, setIsMuted] = useState(false);
  const [selectedGenre, setSelectedGenre] = useState('EDM');
  const [isDeckPlaying, setIsDeckPlaying] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [shareUrl, setShareUrl] = useState('https://golfdj-redmouth.com');
  const [theme, setTheme] = useState<'red' | 'blue'>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('dj-portfolio-theme');
      return (stored === 'blue' || stored === 'red') ? stored : 'red';
    }
    return 'red';
  });

  const handleToggleTheme = (newTheme: 'red' | 'blue') => {
    setTheme(newTheme);
    localStorage.setItem('dj-portfolio-theme', newTheme);
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setShareUrl(window.location.href);
    }
  }, []);

  const handleCopyLink = () => {
    const url = typeof window !== 'undefined' ? window.location.href : 'https://golfdj-redmouth.com';
    navigator.clipboard.writeText(url).then(() => {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    });
  };

  // Monitor scrolling to highlight correct navigation item
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'bio', 'genres', 'deck', 'gallery', 'contact'];
      const scrollPosition = window.scrollY + 200; // offset

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll helper
  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  // Sync state between components and audio engine
  const handleGenreSelect = (genreName: string) => {
    setSelectedGenre(genreName);
    audioEngine.setGenre(genreName);
    
    // Automatically boot/trigger the synthesizer if it is not running
    if (!isDeckPlaying) {
      audioEngine.init();
      const state = audioEngine.togglePlay();
      setIsDeckPlaying(state);
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    audioEngine.setVolume(nextMuted ? 0 : 0.8);
  };

  const handleDeckPlayToggle = (playing: boolean) => {
    setIsDeckPlaying(playing);
  };

  return (
    <div className={`bg-brand-dark min-h-screen text-white font-sans antialiased selection:bg-brand-red selection:text-white ${theme === 'blue' ? 'theme-blue' : ''}`}>
      {/* Navigation Header bar */}
      <Header
        onNavClick={handleScrollToSection}
        activeSection={activeSection}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        isDeckPlaying={isDeckPlaying}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      {/* Main Sections */}
      <main>
        {/* Landing screen */}
        <Hero
          onPlayClick={() => handleScrollToSection('deck')}
          onBookClick={() => handleScrollToSection('contact')}
        />

        {/* Official biography narrative */}
        <Bio />

        {/* Dynamic Bento grid of genres & stage residencies */}
        <BentoGrid
          onGenreSelect={handleGenreSelect}
          selectedGenre={selectedGenre}
          isAudioPlaying={isDeckPlaying}
        />

        {/* Virtual interactive DJ Console */}
        <DJDeck
          isMuted={isMuted}
          onMuteToggle={handleToggleMute}
          selectedGenre={selectedGenre}
          isDeckPlaying={isDeckPlaying}
          onDeckPlayToggle={handleDeckPlayToggle}
        />

        {/* Professional promo image showcase */}
        <Gallery />

        {/* Direct contacts, reservation sheets, and persistent inquiries log */}
        <Contact />
      </main>

      {/* Footer Branding block */}
      <footer className="bg-[#050507] border-t border-white/5 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-10 items-start text-center md:text-left">
          
          {/* Brand credits */}
          <div className="space-y-3">
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <span className="font-display font-extrabold text-xl tracking-wider text-white">
                GOLF<span className="text-brand-red neon-glow-red">REDMOUTH</span>
              </span>
            </div>
            <p className="text-xs text-gray-500 max-w-sm leading-relaxed mx-auto md:mx-0">
              &copy; 2026 DJ GolfRedmouth. All rights reserved. Professional Senior Editor & Club DJ specializing in Bass House, Trance, Hard Techno, and Bounce.
            </p>
          </div>

          {/* Social Share Buttons */}
          <div className="space-y-4 flex flex-col items-center md:items-start">
            <span className="text-[10px] font-mono tracking-widest text-brand-red uppercase block">
              SHARE PORTFOLIO
            </span>
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              {/* Share to Facebook */}
               <a
                 href="https://www.mixcloud.com/GolfRedmouth/"
                 target="_blank"
                 rel="noreferrer"
                 className="flex items-center gap-2 px-4 py-2 bg-orange-600/10 hover:bg-orange-600 border border-orange-600/30 hover:border-orange-500 text-orange-400 hover:text-white rounded-xl transition-all duration-300 text-xs font-mono tracking-wider"
                 title="Listen on Mixcloud"
               >
                 <Disc className="w-3.5 h-3.5" />
                 <span>MIXCLOUD</span>
               </a>
               <a
                 href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-blue-600/10 hover:bg-blue-600 border border-blue-600/30 hover:border-blue-500 text-blue-400 hover:text-white rounded-xl transition-all duration-300 text-xs font-mono tracking-wider"
                title="Share on Facebook"
              >
                <Facebook className="w-3.5 h-3.5" />
                <span>FACEBOOK</span>
              </a>

              {/* Share to WhatsApp */}
              <a
                href={`https://api.whatsapp.com/send?text=${encodeURIComponent("Check out DJ GolfRedmouth's professional portfolio & interactive DJ desk! " + shareUrl)}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-emerald-600/10 hover:bg-emerald-600 border border-emerald-600/30 hover:border-emerald-500 text-emerald-400 hover:text-white rounded-xl transition-all duration-300 text-xs font-mono tracking-wider"
                title="Share on WhatsApp"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WHATSAPP</span>
              </a>

              {/* Copy Link for Instagram / General */}
              <button
                onClick={handleCopyLink}
                className={`flex items-center gap-2 px-4 py-2 border rounded-xl transition-all duration-300 text-xs font-mono tracking-wider cursor-pointer ${
                  copiedLink
                    ? 'bg-brand-red text-white border-brand-red shadow-lg shadow-brand-red/20'
                    : 'bg-white/5 hover:bg-white/10 border-white/10 hover:border-white/20 text-gray-300 hover:text-white'
                }`}
                title="Copy link to share on Instagram bio or stories"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 animate-bounce" />
                    <span>COPIED!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    <span>INSTAGRAM / COPY</span>
                  </>
                )}
              </button>
            </div>
            <p className="text-[10px] text-gray-500 max-w-xs leading-normal">
              Click to share DJ GolfRedmouth's portfolio, or copy the direct link to share in your Instagram bio or stories.
            </p>
          </div>

          {/* Core Links */}
          <div className="flex flex-col gap-4 items-center md:items-end font-mono text-[11px] sm:text-xs text-gray-400 md:ml-auto w-full">
            <span className="text-[10px] font-mono tracking-widest text-gray-500 uppercase block md:text-right">
              DIRECT CONTACTS
            </span>
            <div className="flex flex-col gap-3 items-center md:items-end w-full">
              <a
                href="tel:0812949669"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-brand-red" />
                <span>081-294-9669</span>
              </a>
              <a
                href="mailto:dj.redmouth@gmail.com"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-brand-red" />
                <span>DJ.REDMOUTH@GMAIL.COM</span>
              </a>
              <a
                href="https://instagram.com/golfdj.redmouth"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4 text-brand-red" />
                <span>@GOLFDJ.REDMOUTH</span>
              </a>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}

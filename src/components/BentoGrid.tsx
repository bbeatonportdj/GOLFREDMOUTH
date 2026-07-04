import React, { useState } from 'react';
import { Music, Radio, MapPin, Zap, Flame, ShieldAlert, Award } from 'lucide-react';
import { motion } from 'motion/react';
import { GenreItem, ClubExperience } from '../types';

interface BentoGridProps {
  onGenreSelect: (genreName: string) => void;
  selectedGenre: string;
  isAudioPlaying: boolean;
}

export default function BentoGrid({ onGenreSelect, selectedGenre, isAudioPlaying }: BentoGridProps) {
  const genres: GenreItem[] = [
    {
      id: 'edm',
      name: 'EDM',
      color: '#ff1e56', // Brand red
      tempo: 128,
      description: 'High-energy progressive plucks, massive commercial drops, and stadium-shaking synth leads.',
      vibe: 'Stadium Power',
    },
    {
      id: 'basshouse',
      name: 'BASSHOUSE',
      color: '#a855f7', // Purple
      tempo: 126,
      description: 'Heavy metallic basslines, gritty mid-range growls, and tight energetic house grooves.',
      vibe: 'Dirty Wobble',
    },
    {
      id: 'progressive',
      name: 'PROGRESSIVE',
      color: '#3b82f6', // Blue
      tempo: 130,
      description: 'Euphoric atmospheric chords, emotional soundscapes, and hypnotic building trance melodies.',
      vibe: 'Emotional Release',
    },
    {
      id: 'bounce',
      name: 'BOUNCE',
      color: '#eab308', // Yellow
      tempo: 128,
      description: 'Bouncy minimal baselines, rhythmic vocal chops, and playful off-beat energy.',
      vibe: 'High Bounce',
    },
    {
      id: 'harddance',
      name: 'HARDDANCE',
      color: '#ef4444', // Hot Red
      tempo: 150,
      description: 'Distorted hardstyle kicks, screeching industrial synths, and rapid double-time build-ups.',
      vibe: 'Peak Intensity',
    },
    {
      id: 'techno',
      name: 'TECHNO',
      color: '#10b981', // Emerald Green
      tempo: 135,
      description: 'Subterranean bass thumps, mechanical hats, and dark industrial synthesizers.',
      vibe: 'Hypnotic Deep',
    },
    {
      id: 'futurebass',
      name: 'FUTURE BASS',
      color: '#ec4899', // Pink
      tempo: 140,
      description: 'Super-saw chords, soaring emotional soundscapes, and lush side-chained sub-basses.',
      vibe: 'Futuristic Vibe',
    },
  ];

  const clubs: ClubExperience[] = [
    {
      id: 'rabbeat',
      name: 'RABBEAT',
      year: 'Since 2018',
      role: 'Debut Club Resident',
      description: 'The foundation of his career. Where his love for heavy underground sound first ignited, building his core crowd.',
      intensity: 'Hypnotic',
    },
    {
      id: 'amnesia',
      name: 'AMNESIA',
      year: 'Special Residency',
      role: 'Guest & Resident Artist',
      description: 'Headlining peak weekend hours, featuring the massive "Fake Bass" signature events, drawing thousands of bassheads.',
      intensity: 'High',
    },
    {
      id: 'bigbrother',
      name: 'BIG BROTHER',
      year: 'Co-Headline',
      role: 'Senior Guest DJ',
      description: 'Delivering intense bounce and hard techno sets that transition late-night crowds into pure high-speed motion.',
      intensity: 'Heavy',
    },
    {
      id: 'fusion',
      name: 'FUSION CLUB',
      year: 'Featured Artist',
      role: 'Exclusive Club Headliner',
      description: 'Explosive EDM and progressive sets featuring live mashups and intense laser-synchronized music drops.',
      intensity: 'High',
    },
    {
      id: 'build66',
      name: 'BUILD66',
      year: 'Stage Guest',
      role: 'Peak Hour Performance',
      description: 'A subterranean industrial venue perfectly matched for deep dark techno sets and raw bass house sessions.',
      intensity: 'Heavy',
    },
    {
      id: 'escobar',
      name: 'PARTY ESCOBAR',
      year: 'Vibe Resident',
      role: 'Afterhours Curator',
      description: 'Crafting hypnotic, long-duration transition sets blending progressive house with deeper future bass elements.',
      intensity: 'Atmospheric',
    },
    {
      id: 'moneyclub',
      name: 'MONEY CLUB',
      year: 'Featured Guest',
      role: 'Special Event Headliner',
      description: 'Delivering extreme bounce, hard dance, and open-format festival sets for energetic weekend events.',
      intensity: 'High',
    },
  ];

  const [hoveredGenre, setHoveredGenre] = useState<string | null>(null);
  const [selectedClub, setSelectedClub] = useState<string>('rabbeat');

  const activeClubInfo = clubs.find((c) => c.id === selectedClub) || clubs[0];

  const getIntensityBadgeColor = (intensity: string) => {
    switch (intensity) {
      case 'High':
        return 'text-brand-red bg-brand-red/10 border-brand-red/30';
      case 'Heavy':
        return 'text-red-500 bg-red-500/10 border-red-500/30';
      case 'Hypnotic':
        return 'text-purple-400 bg-purple-400/10 border-purple-400/30';
      case 'Atmospheric':
        return 'text-blue-400 bg-blue-400/10 border-blue-400/30';
      default:
        return 'text-gray-400 bg-gray-400/10 border-gray-400/30';
    }
  };

  return (
    <section id="genres" className="py-24 sm:py-32 bg-brand-dark/95 border-t border-b border-white/5 relative">
      <div className="absolute top-0 left-1/4 w-80 h-80 bg-blue-500/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-brand-red mb-2 block">
            Vibe & Sound
          </span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight">
            MUSIC GENE & CLUBS
          </h2>
          <p className="text-xs sm:text-sm font-mono text-gray-400 tracking-wider uppercase mt-2">
            Click on a genre to hear its custom synthesized electronic groove
          </p>
        </div>

        {/* Bento Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Side: Music Gene Pad Controller (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display font-extrabold text-xl text-white tracking-wide flex items-center gap-2">
                  <Music className="w-5 h-5 text-brand-red" />
                  GENE DRUM PAD
                </h3>
                {isAudioPlaying && (
                  <span className="text-[10px] font-mono text-brand-red animate-pulse flex items-center gap-1.5 uppercase tracking-wider bg-brand-red/10 border border-brand-red/20 px-2 py-0.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-ping" />
                    Tempo: {genres.find((g) => g.name === selectedGenre)?.tempo || 128} BPM
                  </span>
                )}
              </div>

              {/* Grid of Genre Pads */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {genres.map((genre) => {
                  const isSelected = selectedGenre.toUpperCase() === genre.name.toUpperCase();
                  return (
                    <button
                      key={genre.id}
                      onClick={() => onGenreSelect(genre.name)}
                      onMouseEnter={() => setHoveredGenre(genre.id)}
                      onMouseLeave={() => setHoveredGenre(null)}
                      style={{
                        borderColor: isSelected || hoveredGenre === genre.id ? `${genre.color}60` : 'rgba(255, 255, 255, 0.1)',
                        boxShadow: isSelected
                          ? `0 0 25px ${genre.color}25, inset 0 0 12px ${genre.color}15`
                          : hoveredGenre === genre.id
                          ? `0 0 15px ${genre.color}15`
                          : 'none',
                      }}
                      className={`relative aspect-square rounded-2xl p-4 sm:p-5 flex flex-col justify-between items-start text-left transition-all duration-300 cursor-pointer ${
                        isSelected
                          ? 'glass-panel bg-white/10 border-white/20'
                          : 'glass-panel glass-panel-hover'
                      } border`}
                    >
                      {/* Active glowing indicator light */}
                      <div
                        style={{
                          backgroundColor: genre.color,
                          boxShadow: isSelected ? `0 0 10px ${genre.color}` : 'none',
                        }}
                        className={`absolute top-4 right-4 w-2 h-2 rounded-full transition-all duration-300 ${
                          isSelected ? 'scale-110' : 'opacity-30 scale-90'
                        }`}
                      />

                      <div className="mt-2">
                        <span className="font-mono text-[9px] tracking-widest text-gray-500 uppercase block mb-1">
                          {genre.vibe}
                        </span>
                        <span className="font-display font-black text-lg sm:text-xl text-white tracking-wider leading-tight">
                          {genre.name}
                        </span>
                      </div>

                      {/* Active Synth Waves visualizer */}
                      <div className="w-full h-8 flex items-end gap-1 overflow-hidden mt-4">
                        {isSelected && isAudioPlaying ? (
                          Array.from({ length: 6 }).map((_, i) => (
                            <motion.div
                              key={i}
                              style={{ backgroundColor: genre.color }}
                              animate={{ height: [4, 24, 4] }}
                              transition={{
                                repeat: Infinity,
                                duration: 0.6 + i * 0.1,
                                ease: 'easeInOut',
                              }}
                              className="flex-1 rounded-sm"
                            />
                          ))
                        ) : (
                          <div className="w-full h-[2px] rounded" style={{ backgroundColor: isSelected ? genre.color : 'rgba(255,255,255,0.05)' }} />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Description of Selected Genre */}
            <div className="mt-6 glass-panel rounded-2xl p-5">
              <span className="text-[9px] font-mono tracking-widest text-brand-red uppercase block mb-1.5">
                Sound Characteristics
              </span>
              <h4 className="font-display font-bold text-white text-sm mb-1">
                {genres.find((g) => g.name.toUpperCase() === selectedGenre.toUpperCase())?.name || 'EDM'} Layout
              </h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                {genres.find((g) => g.name.toUpperCase() === selectedGenre.toUpperCase())?.description ||
                  'High-energy progressive plucks, massive commercial drops, and stadium-shaking synth leads.'}
              </p>
            </div>
          </div>

          {/* Right Side: Work Experience Bento Block (5 cols) */}
          <div className="lg:col-span-5 glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-6">
                <Radio className="w-5 h-5 text-brand-red animate-pulse" />
                <h3 className="font-display font-extrabold text-xl text-white tracking-wide">
                  STAGE RESIDENCIES
                </h3>
              </div>

              {/* Clubs Selection Rail */}
              <div className="flex flex-wrap gap-2 mb-8">
                {clubs.map((club) => {
                  const isClubActive = selectedClub === club.id;
                  return (
                    <button
                      key={club.id}
                      onClick={() => setSelectedClub(club.id)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-all cursor-pointer border ${
                        isClubActive
                          ? 'bg-brand-red text-white border-brand-red'
                          : 'bg-white/5 text-gray-400 border-white/10 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {club.name}
                    </button>
                  );
                })}
              </div>

              {/* Selected Club details card */}
              <div className="relative">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div>
                    <h4 className="font-display font-extrabold text-2xl text-white tracking-wide">
                      {activeClubInfo.name}
                    </h4>
                    <p className="text-xs text-brand-red font-mono mt-0.5">{activeClubInfo.role}</p>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-sm font-bold text-white bg-white/10 border border-white/15 px-2.5 py-1 rounded-lg">
                      {activeClubInfo.year}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-gray-300 leading-relaxed mb-6">
                  {activeClubInfo.description}
                </p>

                <div className="flex items-center gap-3 border-t border-white/10 pt-5">
                  <span className="text-xs text-gray-500 font-mono uppercase">Energy Profile:</span>
                  <span
                    className={`px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest border ${getIntensityBadgeColor(
                      activeClubInfo.intensity
                    )}`}
                  >
                    {activeClubInfo.intensity} Vibe
                  </span>
                </div>
              </div>
            </div>

            {/* Stage Vibe Promo Footer */}
            <div className="mt-8 border-t border-white/5 pt-6 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-brand-red/10 flex items-center justify-center border border-brand-red/20 shrink-0">
                <Award className="w-5 h-5 text-brand-red" />
              </div>
              <div>
                <h5 className="font-display font-bold text-white text-xs">Crowd Control Guaranteed</h5>
                <p className="text-[10px] text-gray-500">Expert pacing matching live room intensity, from dark sets to massive peaks.</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { Award, Music, Compass, Star } from 'lucide-react';
import { motion } from 'motion/react';

export default function Bio() {
  const stats = [
    { label: 'Active Since', value: '2018', icon: Compass },
    { label: 'Primary Genres', value: '7+', icon: Music },
    { label: 'Role Title', value: 'Senior Editor', icon: Award },
    { label: 'Key Residencies', value: 'Rabbeat / Amnesia', icon: Star },
  ];

  return (
    <section id="bio" className="py-24 sm:py-32 bg-brand-dark relative overflow-hidden">
      {/* Background soft red grid flare */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-brand-red/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Portrait & Stats Cards */}
          <div className="lg:col-span-5 flex flex-col items-center">
            {/* Main Bio Image Frame */}
            <div className="relative group w-full max-w-sm aspect-[3/4] rounded-2xl overflow-hidden bg-brand-gray border border-white/10 shadow-2xl">
              <img
                src="/src/assets/images/profile.jpg"
                alt="DJ GolfRedmouth Portrait"
                className="w-full h-full object-cover transition-all duration-700 ease-out scale-100 group-hover:scale-105 brightness-95 group-hover:brightness-105"
                referrerPolicy="no-referrer"
              />
              
              {/* Glassmorphic Badge */}
              <div className="absolute bottom-4 left-4 right-4 bg-brand-dark/80 backdrop-blur-md border border-white/10 rounded-xl p-3.5 flex items-center justify-between">
                <div>
                  <h4 className="font-display font-bold text-white text-sm">DJ Red Mouse</h4>
                  <p className="text-[10px] text-brand-red font-mono tracking-widest uppercase">Official Bio Photo</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-brand-red/10 border border-brand-red/30 flex items-center justify-center text-brand-red font-bold text-xs">
                  2018
                </div>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-4 w-full max-w-sm mt-6">
              {stats.map((stat) => {
                const IconComponent = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="glass-panel glass-panel-hover p-4 rounded-xl transition-all duration-300"
                  >
                    <IconComponent className="w-4 h-4 text-brand-red mb-2" />
                    <div className="font-display font-extrabold text-white text-base leading-tight">
                      {stat.value}
                    </div>
                    <div className="text-[10px] font-mono text-gray-400 uppercase tracking-wider mt-1">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Bio Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <span className="text-xs font-mono uppercase tracking-widest text-brand-red mb-2 block">
              Resume & Profile
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-none mb-2">
              BIOGRAPHIC
            </h2>
            <div className="font-mono text-xs text-gray-400 tracking-wider uppercase mb-8 border-b border-white/10 pb-4">
              DJ RED MOUSE — SENIOR EDITOR
            </div>

            {/* Main Narrative Paragraphs */}
            <div className="space-y-6 text-gray-300 font-sans text-sm sm:text-base leading-relaxed">
              <p className="font-medium text-white/95 text-base sm:text-lg italic border-l-2 border-brand-red pl-4">
                &ldquo;DJ Red Mouse began his journey in 2018 at Rabbeat, where his love for underground sound first ignited.&rdquo;
              </p>
              
              <p>
                Specializing in <span className="text-white font-semibold">EDM</span>, <span className="text-white font-semibold">Trance</span>, <span className="text-white font-semibold">Bass House</span>, <span className="text-white font-semibold">Hard Techno</span>, and <span className="text-white font-semibold">Bounce</span>, DJ GolfRedmouth brings an intense, hypnotic, and heavy energy to every stage he dominates.
              </p>

              <p>
                His sets are described as pure freedom—floating, heavy, and alive—blending deep emotional currents with precise, hard-hitting rhythms that drive the crowd deep into the after-hours vibe. Every single track is engineered to tell a story and move the dancefloor.
              </p>

              <p>
                Every night, DJ Red Mouse transforms the club atmosphere into a world without limits. In his own words, it is a realm where lights fade, hearts race, and the music takes complete control of the body and mind.
              </p>
            </div>

            {/* Creative Philosophy Row */}
            <div className="mt-10 glass-panel rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="w-12 h-12 rounded-xl bg-brand-red/10 flex items-center justify-center shrink-0 border border-brand-red/35">
                <Music className="w-6 h-6 text-brand-red" />
              </div>
              <div>
                <h4 className="font-display font-bold text-white text-sm mb-1">
                  Dual Mastery: Senior Editing & DJ Performance
                </h4>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Combining the analytical precision of a Senior Audio & Video Editor with the raw, energetic intuition of a Club Resident DJ to create unmatched auditory and visual event experiences.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

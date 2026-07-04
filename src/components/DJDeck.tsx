import React, { useRef, useEffect, useState } from 'react';
import { Play, Square, Sliders, Music, Disc, Zap, Volume2 } from 'lucide-react';
import { motion } from 'motion/react';
import { audioEngine } from '../lib/audioEngine';

interface DJDeckProps {
  isMuted: boolean;
  onMuteToggle: () => void;
  selectedGenre: string;
  isDeckPlaying: boolean;
  onDeckPlayToggle: (isPlaying: boolean) => void;
}

export default function DJDeck({
  isMuted,
  onMuteToggle,
  selectedGenre,
  isDeckPlaying,
  onDeckPlayToggle,
}: DJDeckProps) {
  const [bpm, setBpm] = useState(128);
  const [volume, setVolume] = useState(0.8);
  const [filterFreq, setFilterFreq] = useState(1.0); // 0 to 1
  const [filterType, setFilterType] = useState<'lowpass' | 'highpass'>('lowpass');
  const [activePad, setActivePad] = useState<number | null>(null);
  
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);

  // Initialize and synchronize audio engine parameters on mount or changes
  useEffect(() => {
    audioEngine.setBPM(bpm);
    audioEngine.setVolume(isMuted ? 0 : volume);
    audioEngine.setFilterFreq(filterFreq, filterType);
  }, [bpm, volume, filterFreq, filterType, isMuted]);

  // Sync state if controlled from parent
  useEffect(() => {
    if (isDeckPlaying && !audioEngine.isEnginePlaying()) {
      audioEngine.togglePlay();
    } else if (!isDeckPlaying && audioEngine.isEnginePlaying()) {
      audioEngine.togglePlay();
    }
  }, [isDeckPlaying]);

  // Real-time canvas visualizer rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    audioEngine.init();
    const analyser = audioEngine.analyzer;
    let bufferLength = analyser ? analyser.frequencyBinCount : 64;
    let dataArray = new Uint8Array(bufferLength);

    const renderWaveform = () => {
      const width = canvas.width;
      const height = canvas.height;

      ctx.clearRect(0, 0, width, height);

      if (analyser && isDeckPlaying) {
        analyser.getByteFrequencyData(dataArray);

        // Render circular frequency waves in center or line waveforms
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#ff1e56'; // Brand red
        ctx.beginPath();

        const sliceWidth = width / bufferLength;
        let x = 0;

        for (let i = 0; i < bufferLength; i++) {
          const v = dataArray[i] / 128.0; // scale
          const y = (v * height) / 2;

          if (i === 0) {
            ctx.moveTo(x, height - y);
          } else {
            ctx.lineTo(x, height - y);
          }

          x += sliceWidth;
        }

        ctx.lineTo(width, height / 2);
        ctx.stroke();

        // Draw a secondary symmetrical glow wave
        ctx.strokeStyle = 'rgba(59, 130, 246, 0.4)'; // Glow blue
        ctx.beginPath();
        x = 0;
        for (let i = 0; i < bufferLength; i++) {
          const v = dataArray[i] / 128.0;
          const y = (v * height) / 3;

          if (i === 0) {
            ctx.moveTo(x, y + 10);
          } else {
            ctx.lineTo(x, y + 10);
          }
          x += sliceWidth;
        }
        ctx.lineTo(width, height / 2);
        ctx.stroke();

      } else {
        // Draw flat baseline with micro-pulses
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#2a2a35';
        ctx.beginPath();
        ctx.moveTo(0, height / 2);
        ctx.lineTo(width, height / 2);
        ctx.stroke();
      }

      animationRef.current = requestAnimationFrame(renderWaveform);
    };

    renderWaveform();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isDeckPlaying]);

  const handlePlayToggle = () => {
    audioEngine.init();
    const playingState = audioEngine.togglePlay();
    onDeckPlayToggle(playingState);
  };

  const triggerPad = (id: number) => {
    setActivePad(id);
    audioEngine.triggerPad(id);
    setTimeout(() => setActivePad(null), 180);
  };

  const pads = [
    { id: 0, label: 'SUB DROP', desc: 'Deep bass kick drop' },
    { id: 1, label: 'LASER SHOT', desc: 'Club lead laser beam' },
    { id: 2, label: 'WOBBLE CUE', desc: 'Aggressive wobble sweep' },
    { id: 3, label: 'RISER FX', desc: 'Atmospheric filter riser' },
  ];

  return (
    <section id="deck" className="py-24 sm:py-32 bg-brand-dark relative overflow-hidden">
      {/* Laser light graphics */}
      <div className="absolute top-0 right-1/3 w-[1px] h-full bg-brand-red/10 rotate-12 blur-sm pointer-events-none" />
      <div className="absolute top-0 left-1/3 w-[1px] h-full bg-blue-500/10 -rotate-12 blur-sm pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-brand-red mb-2 block">
            Interactive Console
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight">
            VIRTUAL DJ DECK
          </h2>
          <p className="text-xs sm:text-sm font-mono text-gray-400 tracking-wider uppercase mt-2">
            Play synthesized loops, twist filters, and smash trigger cue pads
          </p>
        </div>

        {/* DJ Console Box */}
        <div className="glass-panel rounded-3xl p-6 sm:p-10 shadow-2xl relative">
          
          {/* Deck Header LCD Screen */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 mb-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-brand-red via-blue-500 to-brand-red" />
            
            {/* Left Info */}
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-brand-red/10 flex items-center justify-center border border-brand-red/20">
                <Music className="w-5 h-5 text-brand-red animate-pulse" />
              </div>
              <div>
                <span className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">Active Channel</span>
                <h4 className="font-display font-bold text-white text-base tracking-wide uppercase">
                  {selectedGenre} SYNTH LOOP
                </h4>
              </div>
            </div>

            {/* Audio Waveform Canvas */}
            <div className="flex-1 max-w-md w-full h-16 bg-[#08080b] border border-white/5 rounded-xl overflow-hidden relative">
              <canvas ref={canvasRef} width={400} height={64} className="w-full h-full" />
              <div className="absolute top-2 left-3 font-mono text-[9px] text-brand-red/60 uppercase tracking-widest">
                Waveform Monitor
              </div>
            </div>

            {/* Deck Status Block */}
            <div className="flex gap-6 font-mono">
              <div className="text-right">
                <span className="text-[9px] text-gray-500 uppercase block tracking-wider">Tempo</span>
                <span className="text-lg font-bold text-white">{bpm} <span className="text-xs text-brand-red">BPM</span></span>
              </div>
              <div className="text-right">
                <span className="text-[9px] text-gray-500 uppercase block tracking-wider">Status</span>
                <span className={`text-sm font-bold ${isDeckPlaying ? 'text-green-500' : 'text-yellow-500'}`}>
                  {isDeckPlaying ? 'ON-AIR' : 'STANDBY'}
                </span>
              </div>
            </div>
          </div>

          {/* Decks + Mixer Interface */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Platter: Vinyl style (3 cols) */}
            <div className="lg:col-span-3 flex flex-col items-center">
              <span className="text-xs font-mono text-gray-500 uppercase mb-4 tracking-wider">Deck Alpha</span>
              <div className="relative flex items-center justify-center">
                <motion.div
                  animate={isDeckPlaying ? { rotate: 360 } : {}}
                  transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
                  className="w-48 h-48 rounded-full bg-[#181820] border-8 border-[#262630] flex items-center justify-center shadow-xl relative"
                >
                  {/* Groove rings */}
                  <div className="absolute inset-4 rounded-full border border-black/40" />
                  <div className="absolute inset-8 rounded-full border border-black/40" />
                  <div className="absolute inset-12 rounded-full border border-black/40" />
                  {/* Vinyl slipmat */}
                  <div className="w-16 h-16 rounded-full bg-brand-red flex items-center justify-center">
                    <Disc className="w-8 h-8 text-white" />
                  </div>
                </motion.div>
                {/* Tone arm slider */}
                <div className="absolute -top-4 -right-2 w-12 h-24 border-r-2 border-t-2 border-gray-600 rounded-tr-xl pointer-events-none opacity-80" />
              </div>
            </div>

            {/* Center Mixer Panel (6 cols) */}
            <div className="lg:col-span-6 glass-panel rounded-2xl p-6 sm:p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                
                {/* BPM & Vol sliders */}
                <div className="space-y-6">
                  {/* BPM control */}
                  <div>
                    <label className="flex justify-between text-xs font-mono text-gray-400 uppercase mb-2">
                      <span>BPM / TEMPO</span>
                      <span className="text-white font-bold">{bpm}</span>
                    </label>
                    <input
                      type="range"
                      min={100}
                      max={180}
                      value={bpm}
                      onChange={(e) => setBpm(Number(e.target.value))}
                      className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand-red"
                    />
                  </div>

                  {/* Volume slider */}
                  <div>
                    <label className="flex justify-between text-xs font-mono text-gray-400 uppercase mb-2">
                      <span>CHANNEL VOL</span>
                      <span className="text-white font-bold">{Math.round(volume * 100)}%</span>
                    </label>
                    <div className="flex items-center gap-3">
                      <Volume2 className="w-4 h-4 text-gray-500" />
                      <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.05}
                        value={volume}
                        onChange={(e) => setVolume(Number(e.target.value))}
                        className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Filter Knobs */}
                <div className="space-y-6">
                  {/* Filter Freq */}
                  <div>
                    <label className="flex justify-between text-xs font-mono text-gray-400 uppercase mb-2">
                      <span>FILTER CUTOFF</span>
                      <span className="text-white font-bold">{Math.round(filterFreq * 100)}%</span>
                    </label>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.01}
                      value={filterFreq}
                      onChange={(e) => setFilterFreq(Number(e.target.value))}
                      className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand-red"
                    />
                  </div>

                  {/* Filter Selectors */}
                  <div>
                    <span className="block text-xs font-mono text-gray-400 uppercase mb-2.5">FILTER TYPE</span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setFilterType('lowpass')}
                        className={`py-2 rounded-lg text-xs font-mono font-bold border transition-colors cursor-pointer ${
                          filterType === 'lowpass'
                            ? 'bg-brand-red/10 text-brand-red border-brand-red/30'
                            : 'bg-white/5 text-gray-400 border-white/10 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        LOW PASS
                      </button>
                      <button
                        onClick={() => setFilterType('highpass')}
                        className={`py-2 rounded-lg text-xs font-mono font-bold border transition-colors cursor-pointer ${
                          filterType === 'highpass'
                            ? 'bg-blue-600/10 text-blue-500 border-blue-600/30'
                            : 'bg-white/5 text-gray-400 border-white/10 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        HIGH PASS
                      </button>
                    </div>
                  </div>
                </div>

              </div>

              {/* Master Control Deck Button row */}
              <div className="mt-8 border-t border-white/10 pt-6 flex items-center justify-between">
                <div>
                  <button
                    onClick={handlePlayToggle}
                    className={`px-6 py-3 rounded-xl font-bold tracking-wider text-xs sm:text-sm uppercase transition-all flex items-center gap-2.5 cursor-pointer ${
                      isDeckPlaying
                        ? 'bg-brand-red text-white shadow-lg shadow-brand-red/20'
                        : 'bg-green-600 hover:bg-green-500 text-white'
                    }`}
                  >
                    {isDeckPlaying ? (
                      <>
                        <Square className="w-4 h-4 fill-white" />
                        STOP SEQUENCER
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 fill-white" />
                        PLAY SEQUENCER
                      </>
                    )}
                  </button>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={onMuteToggle}
                    className={`p-3 rounded-xl border transition-colors cursor-pointer ${
                      isMuted
                        ? 'bg-white/5 text-gray-400 border-white/10'
                        : 'bg-brand-red/10 text-brand-red border-brand-red/20 hover:bg-brand-red hover:text-white'
                    }`}
                  >
                    <Volume2 className="w-4.5 h-4.5" />
                  </button>
                </div>
              </div>

            </div>

            {/* Right Platter: Vinyl style (3 cols) */}
            <div className="lg:col-span-3 flex flex-col items-center">
              <span className="text-xs font-mono text-gray-500 uppercase mb-4 tracking-wider">Deck Beta</span>
              <div className="relative flex items-center justify-center">
                <motion.div
                  animate={isDeckPlaying ? { rotate: -360 } : {}}
                  transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
                  className="w-48 h-48 rounded-full bg-[#181820] border-8 border-[#262630] flex items-center justify-center shadow-xl relative"
                >
                  <div className="absolute inset-4 rounded-full border border-black/40" />
                  <div className="absolute inset-8 rounded-full border border-black/40" />
                  <div className="absolute inset-12 rounded-full border border-black/40" />
                  <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center">
                    <Disc className="w-8 h-8 text-white animate-spin" style={{ animationDuration: '6s' }} />
                  </div>
                </motion.div>
                <div className="absolute -top-4 -left-2 w-12 h-24 border-l-2 border-t-2 border-gray-600 rounded-tl-xl pointer-events-none opacity-80" />
              </div>
            </div>

          </div>

          {/* Trigger Pads (Hot Cue Section) */}
          <div className="mt-10 pt-8 border-t border-white/10">
            <h4 className="font-display font-extrabold text-base text-white tracking-wide mb-4 flex items-center gap-2">
              <Zap className="w-4.5 h-4.5 text-brand-red" />
              HOT CUE DRUM PADS
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {pads.map((pad) => {
                const isPadActive = activePad === pad.id;
                return (
                  <button
                    key={pad.id}
                    onClick={() => triggerPad(pad.id)}
                    className={`p-4 rounded-xl text-left border transition-all cursor-pointer ${
                      isPadActive
                        ? 'bg-brand-red border-brand-red shadow-lg shadow-brand-red/25 text-white'
                        : 'glass-panel glass-panel-hover text-gray-400 hover:text-white'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1.5">
                      <span className={`font-mono text-xs font-bold ${isPadActive ? 'text-white' : 'text-brand-red'}`}>
                        CUE {pad.id + 1}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-red" />
                    </div>
                    <div className="font-display font-bold text-sm tracking-wide text-white leading-tight">
                      {pad.label}
                    </div>
                    <div className="text-[10px] text-gray-500 leading-tight mt-1">{pad.desc}</div>
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

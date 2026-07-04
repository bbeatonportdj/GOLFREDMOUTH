// Web Audio API DJ Deck & Synth Engine
// Allows playing live synthesized EDM loops and sound effects without needing external MP3s.

class DJAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private bpm = 128;
  private filterNode: BiquadFilterNode | null = null;
  private gainNode: GainNode | null = null;
  private sequencerTimer: any = null;
  private currentStep = 0;
  private currentGenre = 'EDM';
  
  // Callback for visualizer / waveform animation
  public onStep: ((step: number, stepData: { kick: boolean; snare: boolean; hat: boolean; synth: boolean }) => void) | null = null;
  public analyzer: AnalyserNode | null = null;

  constructor() {
    // Lazy initialized on user click
  }

  public init() {
    if (this.ctx) return;
    
    // Create audio context
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;

    this.ctx = new AudioContextClass();
    
    // Create master nodes
    this.gainNode = this.ctx.createGain();
    this.gainNode.gain.setValueAtTime(0.3, this.ctx.currentTime); // default comfortable volume

    this.filterNode = this.ctx.createBiquadFilter();
    this.filterNode.type = 'lowpass';
    this.filterNode.frequency.setValueAtTime(20000, this.ctx.currentTime); // open filter

    this.analyzer = this.ctx.createAnalyser();
    this.analyzer.fftSize = 128;

    // Connect: Sources -> Filter -> Gain -> Analyzer -> Destination
    this.filterNode.connect(this.gainNode);
    this.gainNode.connect(this.analyzer);
    this.analyzer.connect(this.ctx.destination);
  }

  public setBPM(val: number) {
    this.bpm = Math.max(80, Math.min(180, val));
  }

  public setVolume(val: number) {
    if (!this.gainNode || !this.ctx) return;
    // val is 0 to 1
    this.gainNode.gain.setValueAtTime(val * 0.5, this.ctx.currentTime);
  }

  public setFilterFreq(val: number, type: 'lowpass' | 'highpass' | 'bandpass' = 'lowpass') {
    if (!this.filterNode || !this.ctx) return;
    this.filterNode.type = type;
    // logarithmic scaling for frequency (50Hz to 20000Hz)
    const freq = Math.pow(10, 1.7 + (val * 2.6));
    this.filterNode.frequency.setValueAtTime(Math.min(20000, Math.max(40, freq)), this.ctx.currentTime);
  }

  public setGenre(genre: string) {
    this.currentGenre = genre;
  }

  public togglePlay() {
    this.init();
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    if (this.isPlaying) {
      this.stop();
    } else {
      this.start();
    }
    return this.isPlaying;
  }

  private start() {
    if (!this.ctx) return;
    this.isPlaying = true;
    this.currentStep = 0;
    
    const stepDuration = 60 / this.bpm / 4; // sixteenth notes
    let nextStepTime = this.ctx.currentTime;

    const scheduler = () => {
      while (nextStepTime < this.ctx!.currentTime + 0.1) {
        this.scheduleStep(this.currentStep, nextStepTime);
        nextStepTime += stepDuration;
        this.currentStep = (this.currentStep + 1) % 16;
      }
      this.sequencerTimer = setTimeout(scheduler, 25);
    };

    scheduler();
  }

  private stop() {
    this.isPlaying = false;
    if (this.sequencerTimer) {
      clearTimeout(this.sequencerTimer);
      this.sequencerTimer = null;
    }
  }

  public isEnginePlaying() {
    return this.isPlaying;
  }

  // Trigger sound effect on Hot Cue pads
  public triggerPad(padId: number) {
    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    const t = this.ctx.currentTime;
    
    switch (padId) {
      case 0: // Heavy Sub Drop (Kick)
        this.playKick(t, 180, 0.5);
        break;
      case 1: // Vocal Laser Shot
        this.playLaser(t);
        break;
      case 2: // Wobble Bass Cue
        this.playWobbleBass(t, 2);
        break;
      case 3: // Club Riser Sweep
        this.playRiser(t);
        break;
    }
  }

  private scheduleStep(step: number, time: number) {
    if (!this.ctx || !this.filterNode) return;

    let hasKick = false;
    let hasSnare = false;
    let hasHat = false;
    let hasSynth = false;

    // Sequence beats based on genre
    switch (this.currentGenre) {
      case 'Hard Techno':
      case 'TECHNO':
        // Four on the floor heavy kick
        if (step % 4 === 0) {
          this.playKick(time, 150, 0.6);
          hasKick = true;
        }
        // Shaker hats
        if (step % 2 === 1) {
          this.playHat(time, 0.15);
          hasHat = true;
        }
        // Minimal techno offbeat stab
        if (step % 4 === 2) {
          this.playSynthStab(time, 80, 'sawtooth', 0.15, 0.12);
          hasSynth = true;
        }
        break;

      case 'Basshouse':
      case 'BASSHOUSE':
        // Groovy house kick
        if (step % 4 === 0) {
          this.playKick(time, 120, 0.5);
          hasKick = true;
        }
        // Snare on 4 and 12
        if (step === 4 || step === 12) {
          this.playSnare(time, 0.3);
          hasSnare = true;
        }
        // Offbeat hats
        if (step % 4 === 2) {
          this.playHat(time, 0.25);
          hasHat = true;
        }
        // Wobble bass melody line
        if (step === 2 || step === 6 || step === 10 || step === 14) {
          const notes = [65, 73, 58, 62];
          this.playWobbleBassStep(time, notes[Math.floor(step / 4)], 0.15);
          hasSynth = true;
        }
        break;

      case 'Trance':
      case 'PROGRESSIVE':
        // Energetic kick
        if (step % 4 === 0) {
          this.playKick(time, 130, 0.5);
          hasKick = true;
        }
        // Off-beat open hi-hat
        if (step % 4 === 2) {
          this.playHat(time, 0.3);
          hasHat = true;
        }
        // Snare on 4 and 12
        if (step === 4 || step === 12) {
          this.playSnare(time, 0.25);
          hasSnare = true;
        }
        // Progressive melodic gate synth (Trance chord)
        if (step % 2 === 0) {
          const tranceNotes = [110, 130, 147, 165, 110, 130, 147, 196];
          const noteIndex = Math.floor(step / 2) % tranceNotes.length;
          this.playSynthStab(time, tranceNotes[noteIndex], 'sawtooth', 0.2, 0.25);
          hasSynth = true;
        }
        break;

      case 'Bounce':
      case 'BOUNCE':
      case 'HARDDANCE':
        // High bouncy kick
        if (step % 4 === 0) {
          this.playKick(time, 160, 0.55);
          hasKick = true;
        }
        // Fast energetic hats
        if (step % 2 === 1) {
          this.playHat(time, 0.12);
          hasHat = true;
        }
        // Offbeat heavy synth bounce
        if (step % 4 === 2) {
          this.playSynthStab(time, 110, 'triangle', 0.25, 0.1);
          hasSynth = true;
        }
        break;

      case 'EDM':
      case 'FUTURE BASS':
      default: // EDM / Bigroom
        // Hard-hitting kick
        if (step % 4 === 0) {
          this.playKick(time, 140, 0.6);
          hasKick = true;
        }
        // Snare roll/backbeat
        if (step === 4 || step === 12) {
          this.playSnare(time, 0.3);
          hasSnare = true;
        }
        // Hat ticks
        if (step % 2 === 0) {
          this.playHat(time, 0.15);
          hasHat = true;
        }
        // Big pluck melody
        if (step % 4 !== 0) {
          const melodies = [220, 261, 293, 329, 392, 440];
          const note = melodies[step % melodies.length];
          this.playSynthStab(time, note, 'sawtooth', 0.15, 0.15);
          hasSynth = true;
        }
        break;
    }

    // Trigger visualizer updates on key frames
    if (this.onStep) {
      this.onStep(step, { kick: hasKick, snare: hasSnare, hat: hasHat, synth: hasSynth });
    }
  }

  // SOUND GENERATORS

  private playKick(time: number, startFreq: number, gainVal: number) {
    if (!this.ctx || !this.filterNode) return;
    
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.connect(gain);
    gain.connect(this.filterNode);

    osc.frequency.setValueAtTime(startFreq, time);
    // rapid pitch slide for kick punch
    osc.frequency.exponentialRampToValueAtTime(0.01, time + 0.3);

    gain.gain.setValueAtTime(gainVal, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.3);

    osc.start(time);
    osc.stop(time + 0.31);
  }

  private playSnare(time: number, gainVal: number) {
    if (!this.ctx || !this.filterNode) return;

    // Create noise buffer for snare snap
    const bufferSize = this.ctx.sampleRate * 0.15;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    // Filter noise
    const noiseFilter = this.ctx.createBiquadFilter();
    noiseFilter.type = 'highpass';
    noiseFilter.frequency.setValueAtTime(1000, time);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(gainVal, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.15);

    // Oscillator body for snare tone
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(180, time);
    const oscGain = this.ctx.createGain();
    oscGain.gain.setValueAtTime(gainVal * 0.5, time);
    oscGain.gain.exponentialRampToValueAtTime(0.001, time + 0.1);

    // Connections
    noise.connect(noiseFilter);
    noiseFilter.connect(gain);
    gain.connect(this.filterNode);

    osc.connect(oscGain);
    oscGain.connect(this.filterNode);

    noise.start(time);
    noise.stop(time + 0.16);

    osc.start(time);
    osc.stop(time + 0.11);
  }

  private playHat(time: number, gainVal: number) {
    if (!this.ctx || !this.filterNode) return;

    const bufferSize = this.ctx.sampleRate * 0.05;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(8000, time);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(gainVal * 0.4, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.04);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.filterNode);

    noise.start(time);
    noise.stop(time + 0.05);
  }

  private playSynthStab(time: number, freq: number, type: OscillatorType, gainVal: number, duration: number) {
    if (!this.ctx || !this.filterNode) return;

    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, time);

    // Detuned second oscillator for fat EDM chord sound
    osc2.type = type;
    osc2.frequency.setValueAtTime(freq * 1.01, time);

    gain.gain.setValueAtTime(gainVal * 0.35, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

    osc.connect(gain);
    osc2.connect(gain);
    gain.connect(this.filterNode);

    osc.start(time);
    osc2.start(time);
    osc.stop(time + duration + 0.01);
    osc2.stop(time + duration + 0.01);
  }

  private playWobbleBassStep(time: number, freq: number, duration: number) {
    if (!this.ctx || !this.filterNode) return;

    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(200, time);
    // wobble effect (filter sweep)
    filter.frequency.linearRampToValueAtTime(1200, time + duration * 0.5);
    filter.frequency.linearRampToValueAtTime(200, time + duration);

    gain.gain.setValueAtTime(0.4, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.filterNode);

    osc.start(time);
    osc.stop(time + duration + 0.01);
  }

  // TRIGGERED SPECIAL FX

  private playLaser(time: number) {
    if (!this.ctx || !this.filterNode) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(880, time);
    osc.frequency.exponentialRampToValueAtTime(110, time + 0.4);

    gain.gain.setValueAtTime(0.35, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.4);

    osc.connect(gain);
    gain.connect(this.filterNode);

    osc.start(time);
    osc.stop(time + 0.41);
  }

  private playWobbleBass(time: number, duration: number) {
    if (!this.ctx || !this.filterNode) return;

    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(55, time); // A1 low note
    
    filter.type = 'lowpass';
    filter.Q.setValueAtTime(12, time);

    // Apply multiple LFO wobbles manually using ramps
    const steps = 8;
    const stepDur = duration / steps;
    for (let i = 0; i < steps; i++) {
      const t = time + i * stepDur;
      filter.frequency.setValueAtTime(100, t);
      filter.frequency.exponentialRampToValueAtTime(1500, t + stepDur * 0.5);
      filter.frequency.exponentialRampToValueAtTime(100, t + stepDur);
    }

    gain.gain.setValueAtTime(0.6, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.filterNode);

    osc.start(time);
    osc.stop(time + duration + 0.01);
  }

  private playRiser(time: number) {
    if (!this.ctx || !this.filterNode) return;

    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(150, time);
    osc.frequency.linearRampToValueAtTime(1200, time + 1.5);

    osc2.type = 'sawtooth';
    osc2.frequency.setValueAtTime(152, time);
    osc2.frequency.linearRampToValueAtTime(1204, time + 1.5);

    gain.gain.setValueAtTime(0.01, time);
    gain.gain.linearRampToValueAtTime(0.2, time + 1.2);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 1.5);

    osc.connect(gain);
    osc2.connect(gain);
    gain.connect(this.filterNode);

    osc.start(time);
    osc2.start(time);
    osc.stop(time + 1.51);
    osc2.stop(time + 1.51);
  }
}

export const audioEngine = new DJAudioEngine();

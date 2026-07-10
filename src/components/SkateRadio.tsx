import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Radio, Disc, Settings, Sliders } from 'lucide-react';
import { Song } from '../types';
import { ROCK_SONGS } from '../data/rockinData';

export default function SkateRadio() {
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(70);
  const [gain, setGain] = useState(50);
  const [bass, setBass] = useState(60);
  const [treble, setTreble] = useState(50);
  
  const currentSong = ROCK_SONGS[currentSongIndex];
  
  // Audio Web API Synth State
  const audioCtxRef = useRef<AudioContext | null>(null);
  const isPlayingRef = useRef(false);
  const timerIdRef = useRef<number | null>(null);
  const stepRef = useRef(0);
  const nextNoteTimeRef = useRef(0.0);
  const volumeNodeRef = useRef<GainNode | null>(null);
  const filterNodeRef = useRef<BiquadFilterNode | null>(null);

  // Equalizer animation heights
  const [eqHeights, setEqHeights] = useState<number[]>([15, 30, 45, 20, 50, 35, 60, 25, 40, 10, 30, 45]);

  // Keep ref up to date
  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  // Handle equalizer bar updates when playing
  useEffect(() => {
    let animationFrame: number;
    const updateEqualizer = () => {
      if (isPlayingRef.current) {
        setEqHeights(prev =>
          prev.map(() => Math.floor(Math.random() * 85) + 10)
        );
      } else {
        // Slowly drop back down
        setEqHeights(prev =>
          prev.map(h => Math.max(8, h - 5))
        );
      }
      animationFrame = requestAnimationFrame(updateEqualizer);
    };
    animationFrame = requestAnimationFrame(updateEqualizer);
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  // Set volume in Audio Graph
  useEffect(() => {
    if (volumeNodeRef.current && audioCtxRef.current) {
      volumeNodeRef.current.gain.value = volume / 100 * 0.15; // Cap maximum synth loudness
    }
  }, [volume]);

  // Set tone control in filter
  useEffect(() => {
    if (filterNodeRef.current) {
      // Simple tone shape based on Treble and Bass knobs
      filterNodeRef.current.type = 'peaking';
      filterNodeRef.current.frequency.value = 1000;
      filterNodeRef.current.Q.value = 1.0;
      // Map treble (0-100) and bass (0-100) to gain
      const gainVal = (treble - bass) / 10;
      filterNodeRef.current.gain.value = gainVal;
    }
  }, [bass, treble]);

  // Clean up audio on unmount
  useEffect(() => {
    return () => {
      stopSynthesizer();
    };
  }, []);

  // Web Audio Synth Synthesizer Riffs
  const startSynthesizer = () => {
    try {
      if (!audioCtxRef.current) {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        audioCtxRef.current = new AudioContextClass();
      }

      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Build Audio Graph: Synth -> Filter -> Volume -> Destination
      const volNode = ctx.createGain();
      volNode.gain.value = volume / 100 * 0.15;
      volumeNodeRef.current = volNode;

      const filtNode = ctx.createBiquadFilter();
      filtNode.type = 'peaking';
      filtNode.frequency.value = 1000;
      filtNode.gain.value = (treble - bass) / 10;
      filterNodeRef.current = filtNode;

      filtNode.connect(volNode);
      volNode.connect(ctx.destination);

      stepRef.current = 0;
      nextNoteTimeRef.current = ctx.currentTime;
      
      // Sequencer scheduler loop running at 130 BPM (115ms per sixteenth note step)
      const lookahead = 25.0; // ms
      const scheduleAheadTime = 0.1; // seconds
      const tempo = 125; // BPM
      const secondsPerBeat = 60.0 / tempo;
      const secondsPerStep = secondsPerBeat / 4; // 16th notes

      const scheduler = () => {
        while (nextNoteTimeRef.current < ctx.currentTime + scheduleAheadTime) {
          scheduleNote(stepRef.current, nextNoteTimeRef.current, ctx, filtNode);
          nextNoteTimeRef.current += secondsPerStep;
          stepRef.current = (stepRef.current + 1) % 16;
        }
        timerIdRef.current = window.setTimeout(scheduler, lookahead);
      };

      scheduler();
    } catch (e) {
      console.warn("AudioContext failed to start:", e);
    }
  };

  const stopSynthesizer = () => {
    if (timerIdRef.current) {
      clearTimeout(timerIdRef.current);
      timerIdRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().then(() => {
        audioCtxRef.current = null;
        volumeNodeRef.current = null;
        filterNodeRef.current = null;
      });
    }
  };

  // Schedules different synths for a cool punk-rock loop
  const scheduleNote = (
    step: number,
    time: number,
    ctx: AudioContext,
    destination: AudioNode
  ) => {
    // Generate different riffs based on active song index to simulate unique tracks!
    const key = currentSongIndex; // 0, 1, 2, 3, 4

    // Bassline (Roots/Pentatonic riffs in different keys)
    const bassPatterns = [
      // Track 1 (Key of A Minor): A2 (110Hz), C3 (130Hz), D3 (146Hz), G2 (98Hz)
      [110, 110, 130, 110, 146, 146, 130, 98, 110, 110, 130, 110, 146, 146, 165, 130],
      // Track 2 (Key of E Minor): E2 (82Hz), G2 (98Hz), A2 (110Hz), B2 (123Hz)
      [82, 82, 98, 82, 110, 110, 123, 98, 82, 82, 98, 82, 110, 123, 146, 110],
      // Track 3 (Key of D Minor): D2 (73Hz), F2 (87Hz), G2 (98Hz), A2 (110Hz)
      [73, 98, 73, 110, 73, 87, 98, 87, 73, 98, 73, 110, 73, 110, 130, 98],
      // Track 4 (Key of G Major): G2 (98Hz), B2 (123Hz), C3 (130Hz), D3 (146Hz)
      [98, 98, 130, 130, 146, 146, 123, 98, 98, 98, 130, 130, 146, 165, 146, 123],
      // Track 5 (Funk Jam - Key of A Pentatonic)
      [110, 0, 146, 110, 0, 165, 146, 130, 110, 0, 146, 110, 165, 165, 196, 165]
    ];

    const currentBassPattern = bassPatterns[key % bassPatterns.length];
    const bassFreq = currentBassPattern[step];

    // Trigger Bass Synth
    if (bassFreq > 0 && (step % 2 === 0 || Math.random() < 0.6)) {
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();

      // Rock bass tone: Sawtooth with a low-pass filter
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(bassFreq, time);

      // Bass sweep filter
      const bassFilt = ctx.createBiquadFilter();
      bassFilt.type = 'lowpass';
      // Bass dial alters filter cutoff (Bass range: 0-100 -> filter frequency 150-1200)
      bassFilt.frequency.setValueAtTime(150 + (bass * 8), time);
      bassFilt.Q.setValueAtTime(2.0, time);

      // Bass envelope
      oscGain.gain.setValueAtTime(0.001, time);
      oscGain.gain.linearRampToValueAtTime(0.35 * (gain / 100 + 0.5), time + 0.01);
      oscGain.gain.exponentialRampToValueAtTime(0.001, time + 0.22);

      osc.connect(bassFilt);
      bassFilt.connect(oscGain);
      oscGain.connect(destination);

      osc.start(time);
      osc.stop(time + 0.25);
    }

    // Trigger Lead/Melody Synth (Aesthetic solos on odd steps)
    // Plays random solo notes in pentatonic scale
    if ((step === 3 || step === 7 || step === 11 || step === 14) && Math.random() < 0.7) {
      const pentatonicA = [220, 261, 293, 329, 392, 440, 523, 587];
      const noteFreq = pentatonicA[Math.floor(Math.random() * pentatonicA.length)];

      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();

      // Rock lead tone: Square wave with rapid envelope decay
      osc.type = 'square';
      osc.frequency.setValueAtTime(noteFreq, time);

      oscGain.gain.setValueAtTime(0.001, time);
      oscGain.gain.linearRampToValueAtTime(0.12 * (gain / 100 + 0.5), time + 0.02);
      oscGain.gain.exponentialRampToValueAtTime(0.001, time + 0.18);

      osc.connect(oscGain);
      oscGain.connect(destination);

      osc.start(time);
      osc.stop(time + 0.2);
    }

    // Drums: Kick Drum (beats 1 and 3: step 0 and 8)
    if (step === 0 || step === 8 || (step === 4 && Math.random() < 0.3) || (step === 12 && Math.random() < 0.4)) {
      const kickOsc = ctx.createOscillator();
      const kickGain = ctx.createGain();

      kickOsc.frequency.setValueAtTime(150, time);
      kickOsc.frequency.exponentialRampToValueAtTime(0.01, time + 0.12);

      kickGain.gain.setValueAtTime(0.7, time);
      kickGain.gain.exponentialRampToValueAtTime(0.001, time + 0.15);

      kickOsc.connect(kickGain);
      kickGain.connect(destination);

      kickOsc.start(time);
      kickOsc.stop(time + 0.16);
    }

    // Drums: Snare Drum/Backbeat (beats 2 and 4: step 4 and 12)
    if (step === 4 || step === 12) {
      // Simulate snare with white noise
      const bufferSize = ctx.sampleRate * 0.15; // 0.15 seconds of noise
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noiseNode = ctx.createBufferSource();
      noiseNode.buffer = buffer;

      const snareFilter = ctx.createBiquadFilter();
      snareFilter.type = 'bandpass';
      snareFilter.frequency.setValueAtTime(1000, time);

      const snareGain = ctx.createGain();
      snareGain.gain.setValueAtTime(0.2, time);
      snareGain.gain.exponentialRampToValueAtTime(0.001, time + 0.15);

      noiseNode.connect(snareFilter);
      snareFilter.connect(snareGain);
      snareGain.connect(destination);

      noiseNode.start(time);
      noiseNode.stop(time + 0.16);
    }

    // Hi-Hat on offbeats (every even step)
    if (step % 2 === 2 || step % 4 === 2) {
      // High-pass white noise
      const bufferSize = ctx.sampleRate * 0.04;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noiseNode = ctx.createBufferSource();
      noiseNode.buffer = buffer;

      const hihatFilter = ctx.createBiquadFilter();
      hihatFilter.type = 'highpass';
      hihatFilter.frequency.setValueAtTime(7000, time);

      const hihatGain = ctx.createGain();
      hihatGain.gain.setValueAtTime(0.08, time);
      hihatGain.gain.exponentialRampToValueAtTime(0.001, time + 0.04);

      noiseNode.connect(hihatFilter);
      hihatFilter.connect(hihatGain);
      hihatGain.connect(destination);

      noiseNode.start(time);
      noiseNode.stop(time + 0.05);
    }
  };

  const handlePlayPause = () => {
    if (isPlaying) {
      stopSynthesizer();
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      startSynthesizer();
    }
  };

  const handleNext = () => {
    const nextIdx = (currentSongIndex + 1) % ROCK_SONGS.length;
    setCurrentSongIndex(nextIdx);
    if (isPlaying) {
      // Restart synth with the new riff key
      stopSynthesizer();
      setTimeout(() => {
        startSynthesizer();
      }, 50);
    }
  };

  const handlePrev = () => {
    const prevIdx = currentSongIndex === 0 ? ROCK_SONGS.length - 1 : currentSongIndex - 1;
    setCurrentSongIndex(prevIdx);
    if (isPlaying) {
      // Restart synth with the new riff key
      stopSynthesizer();
      setTimeout(() => {
        startSynthesizer();
      }, 50);
    }
  };

  return (
    <div id="skate-radio" className="relative overflow-hidden rounded-3xl border-4 border-white/95 bg-purple-950 p-6 md:p-8 shadow-[0_0_50px_rgba(168,85,247,0.3)] text-white">
      {/* Grill background pattern */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(#3b0764_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />

      {/* Interactive Amp Face */}
      <div className="relative z-10 flex flex-col lg:flex-row gap-8 items-center">
        
        {/* Left Side: Controls & Vinyl Disc */}
        <div className="w-full lg:w-1/2 flex flex-col items-center justify-between space-y-6">
          <div className="flex items-center gap-2">
            <Radio className="w-6 h-6 text-purple-400 animate-pulse" />
            <span className="font-display text-xl tracking-wider text-purple-300">Skater Jam FM</span>
          </div>

          {/* Vinyl Disc Section */}
          <div className="relative group cursor-pointer flex items-center justify-center">
            {/* Groovy glow shadow */}
            <div className={`absolute inset-0 rounded-full bg-purple-500/30 blur-2xl transition-all duration-1000 ${isPlaying ? 'scale-110 opacity-70' : 'scale-90 opacity-20'}`} />
            
            {/* Spinning Record */}
            <div className={`relative h-44 w-44 rounded-full bg-zinc-900 border-4 border-zinc-800 flex items-center justify-center shadow-2xl transition-transform duration-1000 ${isPlaying ? 'animate-spin' : ''}`} style={{ animationDuration: '4s' }}>
              {/* Vinyl grooves */}
              <div className="absolute inset-2 rounded-full border border-zinc-700/50" />
              <div className="absolute inset-6 rounded-full border border-zinc-700/50" />
              <div className="absolute inset-10 rounded-full border border-zinc-700/50" />
              <div className="absolute inset-14 rounded-full border border-zinc-700/50" />
              
              {/* Record Label */}
              <div className="h-16 w-16 rounded-full bg-purple-600 border-2 border-white flex items-center justify-center text-[8px] font-bold text-center p-1 text-white select-none">
                <span className="leading-tight uppercase font-mono">Rockin<br/>Rollers</span>
              </div>
              
              {/* Center hole */}
              <div className="absolute h-3 w-3 rounded-full bg-zinc-950 border border-zinc-500 z-10" />
            </div>

            {/* Stylus/Tonearm Overlay */}
            <div className={`absolute top-0 right-4 h-24 w-12 origin-top transition-transform duration-700 pointer-events-none ${isPlaying ? 'rotate-[18deg]' : 'rotate-0'}`}>
              {/* Stylus body */}
              <div className="h-full w-1.5 bg-zinc-400 border border-zinc-500 shadow-md ml-auto relative">
                <div className="absolute bottom-0 right-0 h-4 w-4 bg-zinc-600 rounded-sm transform rotate-45 border border-zinc-700" />
              </div>
            </div>
          </div>

          {/* Core Player Controls */}
          <div className="flex items-center gap-6">
            <button 
              onClick={handlePrev}
              className="p-3 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 hover:border-white/40 transition-all text-white active:scale-95"
              title="Previous Track"
            >
              <SkipBack className="w-5 h-5 fill-current" />
            </button>
            
            <button 
              onClick={handlePlayPause}
              className="p-5 rounded-full bg-white hover:bg-purple-100 transition-all text-purple-950 hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.4)] flex items-center justify-center"
              title={isPlaying ? "Pause Synth Jam" : "Play Synth Jam"}
            >
              {isPlaying ? (
                <Pause className="w-6 h-6 fill-current" />
              ) : (
                <Play className="w-6 h-6 fill-current ml-0.5" />
              )}
            </button>
            
            <button 
              onClick={handleNext}
              className="p-3 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 hover:border-white/40 transition-all text-white active:scale-95"
              title="Next Track"
            >
              <SkipForward className="w-5 h-5 fill-current" />
            </button>
          </div>
        </div>

        {/* Right Side: LCD Screen & EQ & Rotary Dials */}
        <div className="w-full lg:w-1/2 flex flex-col space-y-6">
          
          {/* LCD Screen Display */}
          <div className="rounded-2xl border-2 border-purple-500/40 bg-zinc-950 p-4 font-mono shadow-inner relative overflow-hidden">
            {/* Screen static scanline */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent pointer-events-none [background-size:100%_4px]" />
            
            <div className="flex justify-between items-start text-xs text-purple-400 mb-2">
              <span className="flex items-center gap-1.5 font-bold">
                <span className={`inline-block h-2 w-2 rounded-full ${isPlaying ? 'bg-green-500 animate-ping' : 'bg-red-500'}`} />
                {isPlaying ? 'PLAYING RHYTHM SYNTH' : 'PAUSED'}
              </span>
              <span>125 BPM</span>
            </div>
            
            <div className="text-lg font-bold text-white tracking-tight truncate uppercase mb-1">
              {currentSong.title}
            </div>
            <div className="text-sm text-purple-300 truncate mb-3">
              BY {currentSong.artist}
            </div>
            
            <div className="flex justify-between items-center text-xs text-zinc-500 mt-2">
              <span>GENRE: <strong className="text-purple-400 font-normal">{currentSong.genre}</strong></span>
              <span>TIME: {currentSong.duration}</span>
            </div>

            {/* Simulated Live EQ Waveform */}
            <div className="mt-4 h-12 flex items-end justify-between gap-1 border-t border-purple-950 pt-2 px-1">
              {eqHeights.map((h, i) => (
                <div 
                  key={i} 
                  className="w-full bg-gradient-to-t from-purple-600 via-pink-400 to-white rounded-t-sm transition-all duration-150"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>

          {/* Guitar Amp Tone Rotary Dials */}
          <div className="bg-zinc-900/60 p-5 rounded-2xl border border-white/10">
            <div className="text-xs text-zinc-400 flex items-center gap-1.5 uppercase font-semibold tracking-wider mb-4">
              <Sliders className="w-3.5 h-3.5 text-purple-400" />
              Amplifier Tone Control
            </div>
            
            <div className="grid grid-cols-4 gap-4">
              {/* Volume Knob */}
              <div className="flex flex-col items-center">
                <div className="relative h-12 w-12 rounded-full border-2 border-zinc-700 bg-zinc-800 flex items-center justify-center cursor-pointer group shadow-lg">
                  <div 
                    className="absolute h-5 w-0.5 bg-white origin-center top-1 transition-transform"
                    style={{ transform: `rotate(${(volume / 100) * 270 - 135}deg)` }}
                  />
                  <span className="text-[9px] font-mono font-bold text-zinc-400 group-hover:text-white transition-colors">VOL</span>
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    className="absolute inset-0 opacity-0 cursor-col-resize"
                  />
                </div>
                <span className="text-xs font-mono font-bold text-zinc-400 mt-2">{volume}%</span>
              </div>

              {/* Gain Knob */}
              <div className="flex flex-col items-center">
                <div className="relative h-12 w-12 rounded-full border-2 border-zinc-700 bg-zinc-800 flex items-center justify-center cursor-pointer group shadow-lg">
                  <div 
                    className="absolute h-5 w-0.5 bg-purple-400 origin-center top-1 transition-transform"
                    style={{ transform: `rotate(${(gain / 100) * 270 - 135}deg)` }}
                  />
                  <span className="text-[9px] font-mono font-bold text-zinc-400 group-hover:text-white transition-colors">GAIN</span>
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={gain}
                    onChange={(e) => setGain(Number(e.target.value))}
                    className="absolute inset-0 opacity-0 cursor-col-resize"
                  />
                </div>
                <span className="text-xs font-mono font-bold text-zinc-400 mt-2">{gain}%</span>
              </div>

              {/* Bass Knob */}
              <div className="flex flex-col items-center">
                <div className="relative h-12 w-12 rounded-full border-2 border-zinc-700 bg-zinc-800 flex items-center justify-center cursor-pointer group shadow-lg">
                  <div 
                    className="absolute h-5 w-0.5 bg-zinc-100 origin-center top-1 transition-transform"
                    style={{ transform: `rotate(${(bass / 100) * 270 - 135}deg)` }}
                  />
                  <span className="text-[9px] font-mono font-bold text-zinc-400 group-hover:text-white transition-colors">BASS</span>
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={bass}
                    onChange={(e) => setBass(Number(e.target.value))}
                    className="absolute inset-0 opacity-0 cursor-col-resize"
                  />
                </div>
                <span className="text-xs font-mono font-bold text-zinc-400 mt-2">{bass}%</span>
              </div>

              {/* Treble Knob */}
              <div className="flex flex-col items-center">
                <div className="relative h-12 w-12 rounded-full border-2 border-zinc-700 bg-zinc-800 flex items-center justify-center cursor-pointer group shadow-lg">
                  <div 
                    className="absolute h-5 w-0.5 bg-zinc-100 origin-center top-1 transition-transform"
                    style={{ transform: `rotate(${(treble / 100) * 270 - 135}deg)` }}
                  />
                  <span className="text-[9px] font-mono font-bold text-zinc-400 group-hover:text-white transition-colors">TREB</span>
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={treble}
                    onChange={(e) => setTreble(Number(e.target.value))}
                    className="absolute inset-0 opacity-0 cursor-col-resize"
                  />
                </div>
                <span className="text-xs font-mono font-bold text-zinc-400 mt-2">{treble}%</span>
              </div>
            </div>
            <div className="text-[10px] text-zinc-500 font-mono mt-3 text-center">
              Drag on knobs or hover to adjust parameters. Supports dynamic filters!
            </div>
          </div>

          {/* Interactive Playable Sound FX Button Pad */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono font-bold text-zinc-500 uppercase">Sound Pad:</span>
            <button 
              onClick={() => {
                if (!audioCtxRef.current) {
                  const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
                  audioCtxRef.current = new AudioContextClass();
                }
                const ctx = audioCtxRef.current;
                const osc = ctx.createOscillator();
                const g = ctx.createGain();
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(440, ctx.currentTime);
                osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15);
                g.gain.setValueAtTime(0.08, ctx.currentTime);
                g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);
                osc.connect(g);
                g.connect(ctx.destination);
                osc.start();
                osc.stop(ctx.currentTime + 0.18);
              }}
              className="flex-1 py-1 px-2.5 rounded-lg border border-purple-500/30 bg-purple-900/30 hover:bg-purple-900/70 text-[10px] font-mono font-bold text-purple-300 transition-all uppercase tracking-wider active:scale-95"
            >
              🎸 Lead Slide
            </button>
            <button 
              onClick={() => {
                if (!audioCtxRef.current) {
                  const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
                  audioCtxRef.current = new AudioContextClass();
                }
                const ctx = audioCtxRef.current;
                const osc = ctx.createOscillator();
                const g = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(60, ctx.currentTime);
                osc.frequency.exponentialRampToValueAtTime(1, ctx.currentTime + 0.3);
                g.gain.setValueAtTime(0.3, ctx.currentTime);
                g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
                osc.connect(g);
                g.connect(ctx.destination);
                osc.start();
                osc.stop(ctx.currentTime + 0.32);
              }}
              className="flex-1 py-1 px-2.5 rounded-lg border border-purple-500/30 bg-purple-900/30 hover:bg-purple-900/70 text-[10px] font-mono font-bold text-purple-300 transition-all uppercase tracking-wider active:scale-95"
            >
              🥁 Bass Boom
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}

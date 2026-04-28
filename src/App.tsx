/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { TRACKS } from './constants';
import { Github, Music, Gamepad2, Volume2, Cpu, Terminal as TerminalIcon } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [highScore, setHighScore] = useState(0);

  const handleScoreChange = (score: number) => {
    if (score > highScore) {
      setHighScore(score);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-cyan-400 font-mono relative scanline overflow-x-hidden selection:bg-magenta-500 selection:text-white">
      {/* Background Noise Layer */}
      <div className="fixed inset-0 noise-bg pointer-events-none z-0" />
      
      {/* Header / Protocol 001 */}
      <nav className="relative z-50 flex items-center justify-between px-6 py-4 border-b-4 border-cyan-900/50 bg-black/80 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 border-2 border-magenta-500 flex items-center justify-center bg-magenta-500/10 glitch-text cursor-wait">
            <Cpu size={24} className="text-magenta-500" />
          </div>
          <div>
            <h1 className="text-2xl font-black uppercase tracking-[-0.1em] italic leading-none glitch-text">
              TERMINAL_SNAKE v.404
            </h1>
            <p className="text-[10px] text-magenta-500/80 font-bold tracking-[0.4em]">SYSTEM_STATUS: UNSTABLE</p>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-12 text-xs font-black tracking-widest text-cyan-900">
           {['0x01_OS', '0x02_DATA', '0x03_CORE', '0x04_BYE'].map(item => (
             <span key={item} className="hover:text-magenta-500 cursor-crosshair transition-all duration-75">
               {item}
             </span>
           ))}
        </div>

        <div className="flex items-center gap-6">
          <div className="text-right border-l-2 border-magenta-500/30 pl-4">
            <p className="text-[8px] uppercase tracking-tighter text-zinc-600">Max_Entropy</p>
            <p className="text-lg font-black text-magenta-500 leading-none">{highScore.toString().padStart(5, '0')}</p>
          </div>
          <button className="p-2 border-2 border-cyan-900 hover:border-magenta-500 transition-colors">
            <Github size={18} />
          </button>
        </div>
      </nav>

      {/* Main Grid / Data Streams */}
      <main className="relative z-10 max-w-[1400px] mx-auto p-6 grid grid-cols-12 gap-6">
        
        {/* Left Column: Input Vectors */}
        <motion.section 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="col-span-12 lg:col-span-3 space-y-6"
        >
          <div className="pixel-border p-4 bg-cyan-950/10 space-y-4">
            <div className="flex items-center gap-2 text-magenta-500">
               <TerminalIcon size={16} />
               <h2 className="text-xs uppercase tracking-widest font-black">Input_Commands</h2>
            </div>
            <div className="space-y-2 text-[10px] font-bold text-cyan-900">
               <div className="flex justify-between border-b border-cyan-900/30 pb-1">
                 <span>UP_VECTOR</span>
                 <span className="text-cyan-400 underline">[↑]</span>
               </div>
               <div className="flex justify-between border-b border-cyan-900/30 pb-1">
                 <span>DOWN_VECTOR</span>
                 <span className="text-cyan-400 underline">[↓]</span>
               </div>
               <div className="flex justify-between border-b border-cyan-900/30 pb-1">
                 <span>LEFT_VECTOR</span>
                 <span className="text-cyan-400 underline">[←]</span>
               </div>
               <div className="flex justify-between border-b border-cyan-900/30 pb-1">
                 <span>RIGHT_VECTOR</span>
                 <span className="text-cyan-400 underline">[→]</span>
               </div>
               <div className="flex justify-between pt-2">
                 <span>KILL_SWITCH</span>
                 <span className="text-magenta-500">[SPACE]</span>
               </div>
            </div>
          </div>

          <div className="border-4 border-cyan-900/30 p-4 bg-black/40">
             <h2 className="text-[10px] mb-4 text-magenta-500 font-black tracking-[0.3em]">SYSTEM_LOGS</h2>
             <div className="space-y-1 font-mono text-[9px] text-cyan-900 overflow-hidden h-32">
                <p>{'>'} INITIALIZING KERNEL...</p>
                <p>{'>'} DETECTING AUDIO ARTIFACTS...</p>
                <p className="text-magenta-500">{'>'} WARNING: HEURISTICS MISMATCH</p>
                <p>{'>'} LOADING NEURAL_SYNTH...</p>
                <p>{'>'} BUFFER_OVERFLOW: 0xFC32</p>
                <p className="animate-pulse">{'>'} LISTENING_FOR_INPUT...</p>
             </div>
          </div>
        </motion.section>

        {/* Center Arena: Logic Core */}
        <motion.section 
          className="col-span-12 lg:col-span-6 flex flex-col items-center justify-center p-6 bg-cyan-500/5 relative"
        >
          {/* Glitch Overlay Decorations */}
          <div className="absolute top-0 left-0 w-full h-1 bg-magenta-500/20 animate-pulse" />
          <div className="absolute bottom-10 right-0 w-32 h-32 border-b-8 border-r-8 border-cyan-900/10 pointer-events-none" />
          
          <div className="relative pixel-border p-2 bg-black">
            <SnakeGame onScoreChange={handleScoreChange} />
          </div>
          
          <div className="mt-8 w-full flex justify-between px-4">
             <div className="flex flex-col">
                <span className="text-[8px] text-magenta-500 font-black">LATENCY_INDEX</span>
                <span className="text-xl font-black italic">0.003ms</span>
             </div>
             <div className="flex flex-col text-right">
                <span className="text-[8px] text-magenta-500 font-black">PACKET_LOSS</span>
                <span className="text-xl font-black italic text-red-500">0.00%</span>
             </div>
          </div>
        </motion.section>

        {/* Right Column: Audio Stream */}
        <motion.section 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="col-span-12 lg:col-span-3 space-y-6"
        >
          <div className="pixel-border p-1 bg-magenta-500/10">
            <MusicPlayer tracks={TRACKS} />
          </div>
          
          <div className="space-y-2">
             <h3 className="text-[9px] font-black text-cyan-900 tracking-widest pl-2">CORRUPTED_FILES_0x</h3>
             <div className="space-y-1">
                {TRACKS.map((track) => (
                  <div key={track.id} className="flex items-center gap-3 p-2 bg-cyan-900/10 border-l-4 border-cyan-900 hover:border-magenta-500 hover:bg-magenta-500/10 transition-all cursor-pointer group">
                    <span className="text-[9px] font-mono text-cyan-900">ID://{track.id.padStart(3, '0')}</span>
                    <span className="flex-1 text-[10px] font-bold truncate group-hover:text-magenta-500">{track.title}</span>
                  </div>
                ))}
             </div>
          </div>
        </motion.section>
      </main>

      {/* Footer / Exit Thread */}
      <footer className="mt-12 p-8 border-t-8 border-cyan-900/30 flex flex-col items-center gap-4 bg-black/60">
         <div className="flex gap-4">
           <div className="h-2 w-32 bg-cyan-900/50 relative overflow-hidden">
             <div className="absolute inset-0 bg-cyan-400 animate-[glitch_1s_infinite] w-[40%]" />
           </div>
           <div className="h-2 w-16 bg-magenta-500/50" />
         </div>
         <p className="text-[9px] text-cyan-900 font-black tracking-[1em] hover:text-magenta-500 transition-colors uppercase">
           End_Of_Transmission // 2026
         </p>
      </footer>
    </div>
  );
}


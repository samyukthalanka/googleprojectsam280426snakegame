import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, VolumeX, Music as MusicIcon, AudioWaveform } from 'lucide-react';
import { motion } from 'motion/react';
import { Track } from '../constants';

interface MusicPlayerProps {
  tracks: Track[];
  onTrackChange?: (track: Track) => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ tracks, onTrackChange }) => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentTrack = tracks[currentTrackIndex];

  useEffect(() => {
    if (onTrackChange) onTrackChange(currentTrack);
  }, [currentTrack, onTrackChange]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) audioRef.current.pause();
      else audioRef.current.play().catch(e => console.error("SIGNAL_STALLED", e));
      setIsPlaying(!isPlaying);
    }
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
    setIsPlaying(true);
  };

  const skipBack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setProgress((audioRef.current.currentTime / audioRef.current.duration) * 100);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) setDuration(audioRef.current.duration);
  };

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => console.error("LINK_LOST", e));
    }
  }, [currentTrackIndex]);

  const formatTime = (time: number) => {
    if (isNaN(time)) return "00:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full bg-black border-4 border-magenta-500/30 p-4 relative overflow-hidden group">
      {/* Noise Distortion Overlay */}
      <div className="absolute inset-0 noise-bg opacity-10 pointer-events-none group-hover:opacity-20 transition-opacity" />

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={skipForward}
      />

      <div className="relative z-10 flex flex-col gap-4">
        {/* Track Info Header */}
        <div className="flex gap-4 p-2 bg-magenta-500/5 border-2 border-magenta-500/20">
          <div className="w-16 h-16 border-2 border-cyan-400 bg-cyan-900/40 overflow-hidden relative">
            <img 
              src={`https://picsum.photos/seed/${currentTrack.title}/200/200`} 
              alt=""
              className="w-full h-full object-cover grayscale brightness-50"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-cyan-400/10 mix-blend-overlay" />
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="text-xs font-black text-cyan-400 truncate tracking-tighter uppercase glitch-text">
              {currentTrack.title}
            </h3>
            <p className="text-[9px] text-magenta-500 font-bold tracking-widest truncate uppercase opacity-60">
              U_ARTIST: {currentTrack.artist}
            </p>
            <div className="mt-2 flex items-center gap-2">
               <AudioWaveform size={10} className="text-cyan-900 animate-bounce" />
               <span className="text-[8px] text-cyan-900 font-mono">CODEC: OGG_V4</span>
            </div>
          </div>
        </div>

        {/* Binary Progress */}
        <div className="space-y-1">
          <div className="h-6 w-full bg-cyan-950/20 border-2 border-cyan-900 relative cursor-pointer overflow-hidden group/bar">
            <div 
              className="absolute h-full bg-magenta-500 transition-all duration-75 flex items-center justify-end overflow-hidden"
              style={{ width: `${progress}%` }}
            >
               <span className="text-[8px] font-black text-black pr-1 whitespace-nowrap">EXTRACTING_DATA...</span>
            </div>
            {/* Grid Mask */}
            <div className="absolute inset-0 grid grid-cols-20 pointer-events-none">
               {Array.from({length: 20}).map((_, i) => (
                 <div key={i} className="border-r border-black/20" />
               ))}
            </div>
          </div>
          <div className="flex justify-between text-[8px] font-black text-cyan-900 mono">
            <span>BIT_{formatTime(audioRef.current?.currentTime || 0)}</span>
            <span>END_{formatTime(duration)}</span>
          </div>
        </div>

        {/* Master Controls */}
        <div className="grid grid-cols-3 gap-2">
          <button onClick={skipBack} className="p-3 border-2 border-cyan-900 text-cyan-900 hover:bg-cyan-900 hover:text-cyan-400 transition-all flex items-center justify-center">
            <SkipBack size={16} />
          </button>
          
          <button 
            onClick={togglePlay}
            className="p-3 border-2 border-magenta-500 text-magenta-500 hover:bg-magenta-500 hover:text-black transition-all flex items-center justify-center font-black"
          >
            {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
          </button>

          <button onClick={skipForward} className="p-3 border-2 border-cyan-900 text-cyan-900 hover:bg-cyan-900 hover:text-cyan-400 transition-all flex items-center justify-center">
            <SkipForward size={16} />
          </button>
        </div>

        {/* Diagnostic Footer */}
        <div className="flex items-center justify-between pt-2 border-t-2 border-cyan-900/30">
          <div className="flex items-center gap-1">
             <VolumeX size={12} className="text-cyan-900" />
             <div className="w-12 h-2 bg-cyan-900/20">
               <div className="w-1/2 h-full bg-cyan-900" />
             </div>
          </div>
          <div className="flex gap-1 text-cyan-900">
             {[1,2,3].map(i => <div key={i} className="w-1.5 h-1.5 bg-current animate-pulse" />)}
          </div>
        </div>
      </div>
    </div>
  );
};

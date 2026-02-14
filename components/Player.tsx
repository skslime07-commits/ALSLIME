
import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Heart, Repeat, Shuffle, ListMusic } from 'lucide-react';
import { Track } from '../types';

interface PlayerProps {
  track: Track;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  isLiked: boolean;
  onLike: () => void;
}

const Player: React.FC<PlayerProps> = ({ track, isPlaying, setIsPlaying, isLiked, onLike }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.7);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, track]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = (val / 100) * audioRef.current.duration;
      setProgress(val);
    }
  };

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${String(secs).padStart(2, '0')}`;
  };

  const currentTime = audioRef.current ? audioRef.current.currentTime : 0;
  const duration = audioRef.current ? audioRef.current.duration : track.duration;

  return (
    <div className="fixed bottom-0 left-0 right-0 h-24 bg-zinc-950/80 backdrop-blur-xl border-t border-zinc-900 flex items-center px-6 z-50">
      <audio 
        ref={audioRef} 
        src={track.audioUrl} 
        onTimeUpdate={handleTimeUpdate} 
        onEnded={() => setIsPlaying(false)}
      />

      {/* Track Info */}
      <div className="flex items-center gap-4 w-1/3">
        <img src={track.coverUrl} className="w-14 h-14 rounded-lg shadow-lg border border-zinc-800" alt={track.title} />
        <div className="min-w-0">
          <h4 className="font-bold text-sm truncate hover:underline cursor-pointer">{track.title}</h4>
          <p className="text-xs text-zinc-500 truncate hover:text-zinc-300 cursor-pointer">{track.artist}</p>
        </div>
        <button onClick={onLike} className="ml-2 hover:scale-110 transition-transform">
          <Heart className={`w-5 h-5 ${isLiked ? 'fill-white text-white' : 'text-zinc-500 hover:text-white'}`} />
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center gap-2 flex-1">
        <div className="flex items-center gap-6">
          <button className="text-zinc-500 hover:text-white transition-colors"><Shuffle className="w-4 h-4" /></button>
          <button className="text-zinc-500 hover:text-white transition-colors"><SkipBack className="w-5 h-5 fill-current" /></button>
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 transition-transform"
          >
            {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-1" />}
          </button>
          <button className="text-zinc-500 hover:text-white transition-colors"><SkipForward className="w-5 h-5 fill-current" /></button>
          <button className="text-zinc-500 hover:text-white transition-colors"><Repeat className="w-4 h-4" /></button>
        </div>
        
        <div className="flex items-center gap-3 w-full max-w-lg">
          <span className="text-[10px] font-medium text-zinc-500 tabular-nums w-8 text-right">{formatTime(currentTime)}</span>
          <input 
            type="range" 
            min="0" 
            max="100" 
            step="0.1"
            value={progress} 
            onChange={handleProgressChange}
            className="flex-1 h-1 bg-zinc-800 rounded-full appearance-none cursor-pointer accent-white"
          />
          <span className="text-[10px] font-medium text-zinc-500 tabular-nums w-8">{formatTime(duration)}</span>
        </div>
      </div>

      {/* Volume & Extras */}
      <div className="flex items-center justify-end gap-4 w-1/3">
        <button className="text-zinc-500 hover:text-white"><ListMusic className="w-4 h-4" /></button>
        <div className="flex items-center gap-2 group">
          <Volume2 className="w-4 h-4 text-zinc-500 group-hover:text-white" />
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.01" 
            value={volume} 
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-24 h-1 bg-zinc-800 rounded-full appearance-none cursor-pointer accent-white"
          />
        </div>
      </div>
    </div>
  );
};

export default Player;

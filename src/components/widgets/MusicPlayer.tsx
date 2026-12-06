'use client';
import { useEffect, useState } from 'react';
import { SkipBack, SkipForward, Play, Pause, Shuffle, Repeat } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/store/app';
import {
  PLAYLIST,
  getAudioElement,
  togglePlayPause,
  nextTrack,
  prevTrack,
  seekTrack,
  selectTrack,
} from '@/lib/audio/playerSingleton';

function formatTime(secs: number) {
  if (!secs || isNaN(secs) || secs === Infinity) return '0:00';
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function MusicPlayer() {
  const { musicPlaying, musicTrackIdx, musicProgress, musicDuration } = useAppStore();
  const [isShuffle, setIsShuffle] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);

  const track = PLAYLIST[musicTrackIdx] || PLAYLIST[0];

  useEffect(() => {
    const audio = getAudioElement();
    if (audio) audio.loop = isRepeat;
  }, [isRepeat]);

  const handleNext = () => {
    if (isShuffle) {
      selectTrack(Math.floor(Math.random() * PLAYLIST.length), true);
    } else {
      nextTrack();
    }
  };

  const pct = musicDuration ? Math.min(100, (musicProgress / musicDuration) * 100) : 0;

  return (
    <div className="glass-card p-4 w-full relative overflow-hidden">
      {/* Subtle blurred album-art aura */}
      <div
        className="absolute -inset-6 opacity-25 blur-3xl pointer-events-none transition-all duration-700"
        style={{ backgroundImage: `url(${track.cover})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      />

      <div className="relative z-10 flex flex-col gap-3">
        <div className="flex items-center gap-3.5">
          {/* Album Art */}
          <div className="relative w-14 h-14 rounded-xl overflow-hidden border border-[var(--os-glass-border)] shrink-0 shadow-md">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={track.cover} alt={track.title} className="w-full h-full object-cover" />
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              <motion.h3
                key={track.title}
                initial={{ opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -3 }}
                className="text-sm font-bold text-[var(--os-text)] truncate"
              >
                {track.title}
              </motion.h3>
            </AnimatePresence>
            <p className="text-xs text-[var(--os-muted)] truncate">{track.artist}</p>
          </div>

          {/* Play/Pause */}
          <button
            onClick={togglePlayPause}
            aria-label={musicPlaying ? 'Pause' : 'Play'}
            className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-transform active:scale-95"
            style={{ backgroundColor: 'var(--os-primary)', color: 'var(--os-primary-fg)' }}
          >
            {musicPlaying ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
          </button>
        </div>

        {/* Scrubber */}
        <div className="flex items-center gap-2">
          <span className="text-[0.625rem] text-[var(--os-muted)] w-8 text-right tabular-nums">
            {formatTime(musicProgress)}
          </span>
          <input
            type="range"
            min={0}
            max={musicDuration || 100}
            value={musicProgress}
            onChange={(e) => seekTrack(Number(e.target.value))}
            aria-label="Track progress"
            className="flex-1 h-1 rounded-full cursor-pointer appearance-none bg-white/15"
            style={{
              accentColor: 'var(--os-primary)',
              background: `linear-gradient(to right, var(--os-primary) ${pct}%, rgba(255,255,255,0.14) ${pct}%)`,
            }}
          />
          <span className="text-[0.625rem] text-[var(--os-muted)] w-8 tabular-nums">
            {formatTime(musicDuration)}
          </span>
        </div>

        {/* Personal Caption / Tamil Lyric Lane (Original non-copyrighted mood lines) */}
        <div className="pt-2 border-t border-[var(--os-glass-border)] text-center space-y-0.5">
          <p className="text-xs font-medium font-tamil text-[var(--os-text)] opacity-90 truncate">
            {track.captionTa}
          </p>
          <p className="text-[0.6875rem] text-[var(--os-muted)] truncate">{track.captionEn}</p>
        </div>

        {/* Transport Controls */}
        <div className="flex items-center justify-between px-2">
          <button
            onClick={() => setIsShuffle(!isShuffle)}
            aria-label="Shuffle"
            style={{ color: isShuffle ? 'var(--os-primary)' : 'var(--os-muted)' }}
          >
            <Shuffle size={14} />
          </button>
          <div className="flex items-center gap-5 text-[var(--os-text)]">
            <button onClick={prevTrack} aria-label="Previous" className="hover:opacity-75">
              <SkipBack size={16} />
            </button>
            <button onClick={handleNext} aria-label="Next" className="hover:opacity-75">
              <SkipForward size={16} />
            </button>
          </div>
          <button
            onClick={() => setIsRepeat(!isRepeat)}
            aria-label="Repeat"
            style={{ color: isRepeat ? 'var(--os-primary)' : 'var(--os-muted)' }}
          >
            <Repeat size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

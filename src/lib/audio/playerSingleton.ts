// src/lib/audio/playerSingleton.ts
// Global audio singleton so Home Music Card, App Rail Mini-Player & Center Waybar stay in sync

import { useAppStore } from '@/store/app';

export interface TrackItem {
  title: string;
  artist: string;
  album: string;
  src: string;
  cover: string;
  captionTa: string;
  captionEn: string;
}

export const PLAYLIST: TrackItem[] = [
  {
    title: 'Vizhi Veekura',
    artist: 'Sai Abhyankkar',
    album: 'Single',
    src: '/audio/vizhi.mp3',
    cover: '/images/covers/vizhi.jpg',
    captionTa: 'மழையின் ஓசையில் அமைதி பிறக்கும்',
    captionEn: 'Through the rain, a quiet spark remains.',
  },
  {
    title: 'Nee Kavithaigala',
    artist: 'Dhibu Ninan Thomas',
    album: 'Maragatha Naanayam',
    src: '/audio/nee_kavithaigala.mp3',
    cover: '/images/covers/nee_kavithaigala.jpg',
    captionTa: 'இரவு வானில் எழுதும் வரிகள்',
    captionEn: 'Late-night lines written under city lights.',
  },
  {
    title: 'Idhayam Love - Megamo Aval',
    artist: 'Santhosh Narayanan',
    album: 'Meyaadha Maan',
    src: '/audio/idhayam_love.mp3',
    cover: '/images/covers/idhayam_love.jpg',
    captionTa: 'சென்னை தென்றலும் இசையும்',
    captionEn: 'Coastal breeze and evening chords.',
  },
  {
    title: 'Kaarkuzhal Kadavaiye',
    artist: 'Santhosh Narayanan',
    album: 'Vada Chennai',
    src: '/audio/kaarkuzhal_kadavaiye.mp3',
    cover: '/images/covers/kaarkuzhal_kadavaiye.jpg',
    captionTa: 'கடல் அலையின் தாளம்',
    captionEn: 'Rhythm along the harbour horizon.',
  },
  {
    title: 'Pavazha Malli',
    artist: 'Sai Abhyankkar',
    album: 'Single',
    src: '/audio/pavazha_malli.mp3',
    cover: '/images/covers/pavazha_malli.jpg',
    captionTa: 'இருளில் ஒளிரும் சிறிய வெளிச்சம்',
    captionEn: 'Steady craft through midnight builds.',
  },
  {
    title: 'Pavazha Malli (Unplugged)',
    artist: 'Sai Abhyankkar',
    album: 'Single',
    src: '/audio/pavazha_malli_unplugged.mp3',
    cover: '/images/covers/pavazha_malli_unplugged.jpg',
    captionTa: 'அமைதியான ஒலி அலைகள்',
    captionEn: 'Acoustic calm between deep work blocks.',
  },
];

let audioInstance: HTMLAudioElement | null = null;
let listenersBound = false;

export function getAudioElement(): HTMLAudioElement | null {
  if (typeof window === 'undefined') return null;
  if (!audioInstance) {
    audioInstance = new Audio(PLAYLIST[0].src);
    audioInstance.preload = 'metadata';
  }
  if (!listenersBound && audioInstance) {
    listenersBound = true;
    audioInstance.addEventListener('timeupdate', () => {
      if (!audioInstance) return;
      useAppStore.getState().setMusicTiming(audioInstance.currentTime, audioInstance.duration || 0);
    });
    audioInstance.addEventListener('loadedmetadata', () => {
      if (!audioInstance) return;
      useAppStore.getState().setMusicTiming(audioInstance.currentTime, audioInstance.duration || 0);
    });
    audioInstance.addEventListener('ended', () => {
      nextTrack();
    });
  }
  return audioInstance;
}

export function togglePlayPause() {
  const audio = getAudioElement();
  const state = useAppStore.getState();
  if (!audio) return;
  if (state.musicPlaying) {
    audio.pause();
    state.setMusicPlaying(false);
  } else {
    const targetSrc = PLAYLIST[state.musicTrackIdx]?.src || PLAYLIST[0].src;
    if (!audio.src.endsWith(targetSrc)) {
      audio.src = targetSrc;
    }
    audio.muted = state.musicMuted;
    audio.play().then(() => state.setMusicPlaying(true)).catch(() => state.setMusicPlaying(false));
  }
}

export function selectTrack(index: number, autoPlay = true) {
  const audio = getAudioElement();
  const state = useAppStore.getState();
  const safeIdx = ((index % PLAYLIST.length) + PLAYLIST.length) % PLAYLIST.length;
  state.setMusicTrackIdx(safeIdx);
  if (!audio) return;
  audio.src = PLAYLIST[safeIdx].src;
  audio.currentTime = 0;
  audio.muted = state.musicMuted;
  if (autoPlay) {
    audio.play().then(() => state.setMusicPlaying(true)).catch(() => state.setMusicPlaying(false));
  } else {
    state.setMusicPlaying(false);
  }
}

export function nextTrack() {
  const idx = useAppStore.getState().musicTrackIdx;
  selectTrack(idx + 1, true);
}

export function prevTrack() {
  const idx = useAppStore.getState().musicTrackIdx;
  selectTrack(idx - 1, true);
}

export function seekTrack(seconds: number) {
  const audio = getAudioElement();
  if (!audio) return;
  audio.currentTime = seconds;
  useAppStore.getState().setMusicTiming(seconds, audio.duration || 0);
}

export function setGlobalMuted(muted: boolean) {
  const audio = getAudioElement();
  useAppStore.getState().setMusicMuted(muted);
  if (audio) audio.muted = muted;
}

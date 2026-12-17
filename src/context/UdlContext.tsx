import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { NavSectionId, UdlTheme } from '../types/learning';

interface UdlContextValue {
  theme: UdlTheme;
  setTheme: (theme: UdlTheme) => void;
  fontSizePercent: number;
  increaseFont: () => void;
  decreaseFont: () => void;
  dyslexiaFont: boolean;
  toggleDyslexiaFont: () => void;
  transcriptOpen: boolean;
  setTranscriptOpen: (open: boolean) => void;
  activeTranscriptTitle: string;
  activeTranscriptText: string;
  isSpeaking: boolean;
  speechRate: number;
  setSpeechRate: (rate: number) => void;
  speakText: (title: string, text: string) => void;
  stopSpeech: () => void;
  activeSection: NavSectionId;
  setActiveSection: (section: NavSectionId) => void;
  completedIds: string[];
  markCompleted: (id: string, xpBonus?: number) => void;
  xp: number;
  badges: string[];
  progressPercent: number;
  resetModalOpen: boolean;
  setResetModalOpen: (open: boolean) => void;
  confirmResetProgress: () => void;
  udlBarExpanded: boolean;
  setUdlBarExpanded: (v: boolean) => void;
}

const TOTAL_MILESTONES = 12; // 5 modules + 1 quiz + 2 games + 4/5 cases
const STORAGE_KEY = 'tata_kamera_udl_state_v1';

const UdlContext = createContext<UdlContextValue | null>(null);

export const UdlProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<UdlTheme>('light');
  const [fontSizePercent, setFontSizePercent] = useState<number>(100);
  const [dyslexiaFont, setDyslexiaFont] = useState<boolean>(false);
  const [transcriptOpen, setTranscriptOpen] = useState<boolean>(false);
  const [activeTranscriptTitle, setActiveTranscriptTitle] = useState<string>(
    'Transkrip Audio Siap'
  );
  const [activeTranscriptText, setActiveTranscriptText] = useState<string>(
    'Tekan tombol "Baca Keras" pada materi, diagram, soal kuis, atau simulasi untuk mendengarkan narasi suara dan membaca transkrip lengkap di sini.'
  );
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [activeSection, setActiveSection] = useState<NavSectionId>('materi');
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [xp, setXp] = useState<number>(0);
  const [resetModalOpen, setResetModalOpen] = useState<boolean>(false);
  const [udlBarExpanded, setUdlBarExpanded] = useState<boolean>(false);

  const fallbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.theme) setThemeState(parsed.theme);
        if (typeof parsed.fontSizePercent === 'number') setFontSizePercent(parsed.fontSizePercent);
        if (typeof parsed.dyslexiaFont === 'boolean') setDyslexiaFont(parsed.dyslexiaFont);
        if (Array.isArray(parsed.completedIds)) setCompletedIds(parsed.completedIds);
        if (typeof parsed.xp === 'number') setXp(parsed.xp);
      }
    } catch {
      // Ignore malformed storage
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          theme,
          fontSizePercent,
          dyslexiaFont,
          completedIds,
          xp,
        })
      );
    } catch {
      // Ignore quota issues
    }
  }, [theme, fontSizePercent, dyslexiaFont, completedIds, xp]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark', 'hc', 'dyslexia-font');
    if (theme === 'dark') {
      root.classList.add('dark');
    } else if (theme === 'high-contrast') {
      root.classList.add('dark', 'hc');
    }
    if (dyslexiaFont) {
      root.classList.add('dyslexia-font');
    }
    root.style.fontSize = `${fontSizePercent}%`;
  }, [theme, dyslexiaFont, fontSizePercent]);

  const stopSpeech = useCallback(() => {
    if (fallbackTimerRef.current) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser TTS cancel errors
      }
    }
    setIsSpeaking(false);
  }, []);

  const speakText = useCallback(
    (title: string, text: string) => {
      stopSpeech();
      setActiveTranscriptTitle(title);
      setActiveTranscriptText(text);
      setTranscriptOpen(true);

      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          const utterance = new SpeechSynthesisUtterance(text);
          const voices = window.speechSynthesis.getVoices();
          const idVoice = voices.find((v) => v.lang.toLowerCase().startsWith('id'));
          if (idVoice) {
            utterance.voice = idVoice;
          }
          utterance.lang = 'id-ID';
          utterance.rate = speechRate;
          utterance.onstart = () => setIsSpeaking(true);
          utterance.onend = () => setIsSpeaking(false);
          utterance.onerror = () => setIsSpeaking(false);
          setIsSpeaking(true);
          window.speechSynthesis.speak(utterance);
          // Safety fallback in headless browsers where speechSynthesis never fires onend
          fallbackTimerRef.current = window.setTimeout(() => {
            setIsSpeaking(false);
          }, Math.min(25000, Math.max(4000, text.length * 65)));
          return;
        } catch {
          // Fallback visual transcript only
        }
      }
      setIsSpeaking(true);
      fallbackTimerRef.current = window.setTimeout(() => {
        setIsSpeaking(false);
      }, 4500);
    },
    [speechRate, stopSpeech]
  );

  useEffect(() => {
    return () => stopSpeech();
  }, [stopSpeech]);

  const setTheme = useCallback((next: UdlTheme) => {
    setThemeState(next);
  }, []);

  const increaseFont = useCallback(() => {
    setFontSizePercent((prev) => Math.min(130, prev + 10));
  }, []);

  const decreaseFont = useCallback(() => {
    setFontSizePercent((prev) => Math.max(90, prev - 10));
  }, []);

  const toggleDyslexiaFont = useCallback(() => {
    setDyslexiaFont((prev) => !prev);
  }, []);

  const markCompleted = useCallback((id: string, xpBonus = 25) => {
    setCompletedIds((prev) => {
      if (prev.includes(id)) return prev;
      setXp((currentXp) => currentXp + xpBonus);
      return [...prev, id];
    });
  }, []);

  const confirmResetProgress = useCallback(() => {
    stopSpeech();
    setCompletedIds([]);
    setXp(0);
    setResetModalOpen(false);
  }, [stopSpeech]);

  const badges = useMemo(() => {
    const list: string[] = [];
    const moduleCount = ['mod-1', 'mod-2', 'mod-3', 'mod-4', 'mod-5'].filter((m) =>
      completedIds.includes(m)
    ).length;
    if (moduleCount >= 1) list.push('Penjelajah Obscura');
    if (moduleCount >= 5) list.push('Master 5 Modul Kamera');
    if (completedIds.includes('quiz-done')) list.push('Analis Kuis Siaran');
    if (completedIds.includes('game-1')) list.push('Kru Berita Tanggap');
    if (completedIds.includes('game-2')) list.push('Kalibrator Eksposur');
    if (xp >= 200) list.push('Penata Kamera PSPT');
    return list;
  }, [completedIds, xp]);

  const progressPercent = useMemo(() => {
    return Math.min(100, Math.round((completedIds.length / TOTAL_MILESTONES) * 100));
  }, [completedIds.length]);

  const value: UdlContextValue = {
    theme,
    setTheme,
    fontSizePercent,
    increaseFont,
    decreaseFont,
    dyslexiaFont,
    toggleDyslexiaFont,
    transcriptOpen,
    setTranscriptOpen,
    activeTranscriptTitle,
    activeTranscriptText,
    isSpeaking,
    speechRate,
    setSpeechRate,
    speakText,
    stopSpeech,
    activeSection,
    setActiveSection,
    completedIds,
    markCompleted,
    xp,
    badges,
    progressPercent,
    resetModalOpen,
    setResetModalOpen,
    confirmResetProgress,
    udlBarExpanded,
    setUdlBarExpanded,
  };

  return <UdlContext.Provider value={value}>{children}</UdlContext.Provider>;
};

export function useUdl() {
  const ctx = useContext(UdlContext);
  if (!ctx) throw new Error('useUdl harus digunakan di dalam UdlProvider');
  return ctx;
}

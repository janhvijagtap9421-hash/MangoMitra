import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { demoProfile, seedNotes, seedReports } from '@/data/demo';
import type { ChatMessage, FarmerProfile, Lang, Note, ScanReport } from '@/types';
import { uid } from '@/utils/format';
import { LanguageContext } from './LanguageContext';

const STORAGE_KEY = 'mangomitra:state:v1';

interface PersistedState {
  language: Lang | null;
  reports: ScanReport[];
  notes: Note[];
  chat: ChatMessage[];
  /** e.g. "article:irrigation", "variety:kesar" */
  bookmarks: string[];
  profile: FarmerProfile;
  alertsEnabled: boolean;
  readNotifications: string[];
  lastSync: string;
}

const createDefaultState = (language: Lang | null = null): PersistedState => ({
  language,
  reports: seedReports(),
  notes: seedNotes(),
  chat: [],
  bookmarks: ['article:flowering', 'variety:kesar'],
  profile: demoProfile,
  alertsEnabled: true,
  readNotifications: [],
  lastSync: new Date().toISOString(),
});

export interface AppContextValue extends PersistedState {
  hydrated: boolean;
  isOnline: boolean;
  addReport: (report: Omit<ScanReport, 'id' | 'createdAt'>) => ScanReport;
  deleteReport: (id: string) => void;
  clearReports: () => void;
  addNote: (text: string) => void;
  deleteNote: (id: string) => void;
  addChatMessage: (role: ChatMessage['role'], text: string) => void;
  clearChat: () => void;
  toggleBookmark: (key: string) => void;
  updateProfile: (patch: Partial<FarmerProfile>) => void;
  setAlertsEnabled: (enabled: boolean) => void;
  markNotificationsRead: (ids: string[]) => void;
  sync: () => Promise<void>;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>(() => createDefaultState());
  const [hydrated, setHydrated] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Load saved state (offline support)
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (raw) setState((prev) => ({ ...prev, ...(JSON.parse(raw) as Partial<PersistedState>) }));
      })
      .catch(() => {})
      .finally(() => setHydrated(true));
  }, []);

  // Persist on every change (debounced)
  useEffect(() => {
    if (!hydrated) return;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch(() => {});
    }, 250);
    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
  }, [state, hydrated]);

  // Connectivity
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((s) => {
      setIsOnline(!(s.isConnected === false || s.isInternetReachable === false));
    });
    return unsubscribe;
  }, []);

  const setLanguage = useCallback((language: Lang) => setState((p) => ({ ...p, language })), []);

  const addReport = useCallback<AppContextValue['addReport']>((report) => {
    const full: ScanReport = { ...report, id: uid('r'), createdAt: new Date().toISOString() };
    setState((p) => ({ ...p, reports: [full, ...p.reports] }));
    return full;
  }, []);

  const deleteReport = useCallback(
    (id: string) => setState((p) => ({ ...p, reports: p.reports.filter((r) => r.id !== id) })),
    [],
  );
  const clearReports = useCallback(() => setState((p) => ({ ...p, reports: [] })), []);

  const addNote = useCallback((text: string) => {
    const note: Note = { id: uid('n'), text: text.trim(), createdAt: new Date().toISOString() };
    setState((p) => ({ ...p, notes: [note, ...p.notes] }));
  }, []);
  const deleteNote = useCallback(
    (id: string) => setState((p) => ({ ...p, notes: p.notes.filter((n) => n.id !== id) })),
    [],
  );

  const addChatMessage = useCallback((role: ChatMessage['role'], text: string) => {
    const msg: ChatMessage = { id: uid('m'), role, text, createdAt: new Date().toISOString() };
    setState((p) => ({ ...p, chat: [...p.chat, msg].slice(-100) }));
  }, []);
  const clearChat = useCallback(() => setState((p) => ({ ...p, chat: [] })), []);

  const toggleBookmark = useCallback(
    (key: string) =>
      setState((p) => ({
        ...p,
        bookmarks: p.bookmarks.includes(key) ? p.bookmarks.filter((b) => b !== key) : [...p.bookmarks, key],
      })),
    [],
  );

  const updateProfile = useCallback(
    (patch: Partial<FarmerProfile>) => setState((p) => ({ ...p, profile: { ...p.profile, ...patch } })),
    [],
  );
  const setAlertsEnabled = useCallback((alertsEnabled: boolean) => setState((p) => ({ ...p, alertsEnabled })), []);
  const markNotificationsRead = useCallback(
    (ids: string[]) =>
      setState((p) => ({ ...p, readNotifications: Array.from(new Set([...p.readNotifications, ...ids])) })),
    [],
  );

  /** Simulated sync – there is no backend yet */
  const sync = useCallback(async () => {
    await new Promise((r) => setTimeout(r, 1200));
    setState((p) => ({ ...p, lastSync: new Date().toISOString() }));
  }, []);

  const resetDemoData = useCallback(() => setState((p) => createDefaultState(p.language)), []);

  const languageValue = useMemo(() => ({ language: state.language, setLanguage }), [state.language, setLanguage]);

  const value = useMemo<AppContextValue>(
    () => ({
      ...state,
      hydrated,
      isOnline,
      addReport,
      deleteReport,
      clearReports,
      addNote,
      deleteNote,
      addChatMessage,
      clearChat,
      toggleBookmark,
      updateProfile,
      setAlertsEnabled,
      markNotificationsRead,
      sync,
      resetDemoData,
    }),
    [
      state,
      hydrated,
      isOnline,
      addReport,
      deleteReport,
      clearReports,
      addNote,
      deleteNote,
      addChatMessage,
      clearChat,
      toggleBookmark,
      updateProfile,
      setAlertsEnabled,
      markNotificationsRead,
      sync,
      resetDemoData,
    ],
  );

  return (
    <LanguageContext.Provider value={languageValue}>
      <AppContext.Provider value={value}>{children}</AppContext.Provider>
    </LanguageContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>');
  return ctx;
}

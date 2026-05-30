'use client';

import { useEffect, useState } from 'react';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AppState } from './types';

const initialEgg = { cracks: 0, hatched: false };

// 全局状态：所有轨道共享。持久化到 localStorage，demo 刷新不丢。
export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      emotion: null,
      interestTags: [],
      egg: { ...initialEgg },
      pet: null,
      secrets: [],

      setEmotion: (emotion) => set({ emotion }),
      setInterestTags: (interestTags) => set({ interestTags }),
      addCrack: () =>
        set((s) => ({
          egg: { ...s.egg, cracks: Math.min(3, s.egg.cracks + 1) },
        })),
      hatch: (pet) =>
        set((s) => ({ pet, egg: { ...s.egg, hatched: true } })),
      setPetMood: (mood) =>
        set((s) => (s.pet ? { pet: { ...s.pet, mood } } : {})),
      addSecret: (secret) =>
        set((s) => ({ secrets: [secret, ...s.secrets] })),
      reset: () =>
        set({
          emotion: null,
          interestTags: [],
          egg: { ...initialEgg },
          pet: null,
          secrets: [],
        }),
    }),
    { name: 'another-me' },
  ),
);

// 避免 SSR / localStorage 的 hydration mismatch：
// 需要读持久化状态的组件先等 hydrated 再渲染真实内容。
export function useHasHydrated(): boolean {
  const [hydrated, setHydrated] = useState(() =>
    typeof window !== 'undefined' &&
      Boolean(useAppStore.persist?.hasHydrated?.()),
  );

  useEffect(() => {
    const persist = useAppStore.persist;
    if (!persist) return;

    const unsub = persist.onFinishHydration(() => setHydrated(true));
    return unsub;
  }, []);

  return hydrated;
}

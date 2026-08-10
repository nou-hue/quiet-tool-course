import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { MODULES } from "@/data/course";

type Answers = Record<string, Record<string, string>>;

export type ProgressState = {
  learnerName: string;
  startedAt: string | null;
  completedModules: string[];
  answers: Answers;
  _hasHydrated: boolean;
  setHasHydrated: (v: boolean) => void;
  setLearnerName: (name: string) => void;
  setAnswer: (moduleId: string, fieldId: string, value: string) => void;
  markComplete: (moduleId: string) => void;
  unmarkComplete: (moduleId: string) => void;
  resetAll: () => void;
};

const moduleIds = MODULES.map((m) => m.id);

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      learnerName: "",
      startedAt: null,
      completedModules: [],
      answers: {},
      _hasHydrated: false,
      setHasHydrated: (v) => set({ _hasHydrated: v }),
      setLearnerName: (name) =>
        set((s) => ({
          learnerName: name,
          startedAt: s.startedAt ?? new Date().toISOString(),
        })),
      setAnswer: (moduleId, fieldId, value) =>
        set((s) => ({
          answers: {
            ...s.answers,
            [moduleId]: {
              ...(s.answers[moduleId] ?? {}),
              [fieldId]: value,
            },
          },
          startedAt: s.startedAt ?? new Date().toISOString(),
        })),
      markComplete: (moduleId) =>
        set((s) => ({
          completedModules: s.completedModules.includes(moduleId)
            ? s.completedModules
            : [...s.completedModules, moduleId],
        })),
      unmarkComplete: (moduleId) =>
        set((s) => ({
          completedModules: s.completedModules.filter((id) => id !== moduleId),
        })),
      resetAll: () =>
        set({
          learnerName: "",
          startedAt: null,
          completedModules: [],
          answers: {},
        }),
    }),
    {
      name: "quiet-tool-progress-v1",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (s) => ({
        learnerName: s.learnerName,
        startedAt: s.startedAt,
        completedModules: s.completedModules,
        answers: s.answers,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);

export function isModuleComplete(completed: string[], moduleId: string) {
  return completed.includes(moduleId);
}

export function isModuleUnlocked(completed: string[], moduleId: string) {
  const idx = moduleIds.indexOf(moduleId);
  if (idx <= 0) return true;
  return moduleIds.slice(0, idx).every((id) => completed.includes(id));
}

export function progressPercent(completed: string[]) {
  return Math.round((completed.length / moduleIds.length) * 100);
}

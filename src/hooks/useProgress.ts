import { useCallback, useEffect, useState } from 'react';
import { SCIENCE_MODULES, STICKERS } from '../data/modulesData';
import { LabId, ProgressState, StickerItem } from '../types/science';

const STORAGE_KEY = 'taman-sains-cilik-progress-v1';

const DEFAULT_PROGRESS: ProgressState = {
  unlockedStickers: [],
  checkedRealSteps: {},
  completedMissions: [],
};

function loadInitialProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      unlockedStickers: Array.isArray(parsed.unlockedStickers) ? parsed.unlockedStickers : [],
      checkedRealSteps:
        parsed.checkedRealSteps && typeof parsed.checkedRealSteps === 'object'
          ? parsed.checkedRealSteps
          : {},
      completedMissions: Array.isArray(parsed.completedMissions) ? parsed.completedMissions : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(loadInitialProgress);
  const [recentSticker, setRecentSticker] = useState<StickerItem | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const unlockSticker = useCallback((stickerId: string) => {
    setProgress((prev) => {
      if (prev.unlockedStickers.includes(stickerId)) {
        return prev;
      }
      const stickerObj = STICKERS.find((s) => s.id === stickerId) ?? null;
      if (stickerObj) {
        setRecentSticker(stickerObj);
      }
      return {
        ...prev,
        unlockedStickers: [...prev.unlockedStickers, stickerId],
      };
    });
  }, []);

  const markMissionCompleted = useCallback((missionKey: string) => {
    setProgress((prev) => {
      if (prev.completedMissions.includes(missionKey)) {
        return prev;
      }
      return {
        ...prev,
        completedMissions: [...prev.completedMissions, missionKey],
      };
    });
  }, []);

  const toggleRealStep = useCallback(
    (labId: LabId, stepId: string) => {
      const module = SCIENCE_MODULES.find((m) => m.id === labId);
      if (!module) return;

      setProgress((prev) => {
        const currentSteps = prev.checkedRealSteps[labId] ?? [];
        const exists = currentSteps.includes(stepId);
        const updatedSteps = exists
          ? currentSteps.filter((id) => id !== stepId)
          : [...currentSteps, stepId];

        const allDone = module.realWorld.steps.every((s) => updatedSteps.includes(s.id));
        const shouldUnlock = allDone && !prev.unlockedStickers.includes(module.realWorld.stickerId);

        if (shouldUnlock) {
          const stickerObj =
            STICKERS.find((s) => s.id === module.realWorld.stickerId) ?? null;
          if (stickerObj) {
            setRecentSticker(stickerObj);
          }
        }

        return {
          ...prev,
          checkedRealSteps: {
            ...prev.checkedRealSteps,
            [labId]: updatedSteps,
          },
          unlockedStickers: shouldUnlock
            ? [...prev.unlockedStickers, module.realWorld.stickerId]
            : prev.unlockedStickers,
        };
      });
    },
    []
  );

  const dismissRecentSticker = useCallback(() => {
    setRecentSticker(null);
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    setRecentSticker(null);
  }, []);

  return {
    progress,
    recentSticker,
    unlockSticker,
    markMissionCompleted,
    toggleRealStep,
    dismissRecentSticker,
    resetProgress,
  };
}

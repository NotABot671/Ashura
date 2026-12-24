"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "ashura_campaign_v1";

type CampaignProgress = {
  version: 1;
  completedParts: string[];
  lastPlayedPart: string | null;
  updatedAt: string;
};

function createEmptyProgress(): CampaignProgress {
  return {
    version: 1,
    completedParts: [],
    lastPlayedPart: null,
    updatedAt: new Date().toISOString(),
  };
}

function saveProgress(progress: CampaignProgress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or privacy mode errors
  }
}

export function useCampaignProgress() {
  const [progress, setProgress] = useState<CampaignProgress>(() => ({
    version: 1,
    completedParts: [],
    lastPlayedPart: null,
    updatedAt: "",
  }));
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<CampaignProgress>;
        if (parsed && parsed.version === 1 && Array.isArray(parsed.completedParts)) {
          setProgress({
            version: 1,
            completedParts: parsed.completedParts.filter(
              (id): id is string => typeof id === "string"
            ),
            lastPlayedPart:
              typeof parsed.lastPlayedPart === "string"
                ? parsed.lastPlayedPart
                : null,
            updatedAt:
              typeof parsed.updatedAt === "string" ? parsed.updatedAt : "",
          });
        }
      }
    } catch {
      // Fall back to empty progress if stored JSON is corrupted
    } finally {
      setMounted(true);
    }
  }, []);

  const markPartComplete = useCallback((partId: string) => {
    setProgress((prev) => {
      const alreadyDone = prev.completedParts.includes(partId);
      const next: CampaignProgress = {
        version: 1,
        completedParts: alreadyDone
          ? prev.completedParts
          : [...prev.completedParts, partId],
        lastPlayedPart: partId,
        updatedAt: new Date().toISOString(),
      };
      saveProgress(next);
      return next;
    });
  }, []);

  const resetProgress = useCallback(() => {
    const empty = createEmptyProgress();
    setProgress(empty);
    saveProgress(empty);
  }, []);

  return {
    completedParts: progress.completedParts,
    lastPlayedPart: progress.lastPlayedPart,
    markPartComplete,
    resetProgress,
    mounted,
  };
}

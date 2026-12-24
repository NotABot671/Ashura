"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Lock,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import {
  CAMPAIGN_STAGES,
  CampaignPart,
  TOTAL_PARTS,
  isPartUnlocked,
  isStageUnlocked,
} from "@/lib/campaign";
import { useCampaignProgress } from "@/lib/useCampaignProgress";

type DuaSource = {
  source_name: string;
  reference_code: string | null;
  authenticity_grade: string;
};

type CategoryLink = {
  categories: {
    name: string;
    slug: string;
  } | null;
};

export type CampaignDua = {
  id: string;
  title: string;
  slug: string;
  arabic_text: string;
  transliteration: string | null;
  translation_en: string;
  learning_priority: number;
  memorisation_level: string;
  dua_sources: DuaSource[];
  dua_categories: CategoryLink[];
};

type SelectedPart = {
  stageIndex: number;
  partIndex: number;
  stageTitle: string;
  stageNumber: string;
  part: CampaignPart;
};

const QUERY_SYNONYMS: Record<string, string[]> = {
  waking: ["wake", "waking", "morning"],
  home: ["home", "house", "enter", "entering", "leave", "leaving"],
  eating: ["eat", "eating", "meal", "food", "drink"],
  morning: ["morning", "dawn", "fajr", "adhkar"],
  evening: ["evening", "maghrib", "night", "afternoon"],
  sleep: ["sleep", "sleeping", "bed", "bedtime"],
  guidance: ["guidance", "guide", "wisdom", "knowledge", "decision"],
  distress: ["distress", "anxiety", "hardship", "ease", "relief", "worry"],
  forgiveness: ["forgive", "forgiveness", "mercy", "repent", "heart"],
};

function getDuasForPart(part: CampaignPart, allDuas: CampaignDua[]): CampaignDua[] {
  const keywords = QUERY_SYNONYMS[part.duaQuery] ?? [part.duaQuery];
  return allDuas.filter((dua) => {
    const haystack = [
      dua.title,
      dua.translation_en,
      dua.transliteration ?? "",
      ...dua.dua_categories.map((c) => `${c.categories?.name ?? ""} ${c.categories?.slug ?? ""}`),
    ]
      .join(" ")
      .toLowerCase();

    return keywords.some((kw) => haystack.includes(kw.toLowerCase()));
  });
}

export function CampaignMap({ duas }: { duas: CampaignDua[] }) {
  const { completedParts, markPartComplete, resetProgress, mounted } =
    useCampaignProgress();
  const [selected, setSelected] = useState<SelectedPart | null>(null);
  const [duaIndex, setDuaIndex] = useState(0);
  const [confirmReset, setConfirmReset] = useState(false);
  const [expandedStages, setExpandedStages] = useState<string[]>([]);

  const toggleStage = (stageId: string) => {
    setExpandedStages((prev) =>
      prev.includes(stageId)
        ? prev.filter((id) => id !== stageId)
        : [...prev, stageId]
    );
  };

  const safeCompleted = mounted ? completedParts : [];
  const completedCount = safeCompleted.length;
  const allComplete = completedCount === TOTAL_PARTS;

  const openPart = (part: SelectedPart) => {
    setSelected(part);
    setDuaIndex(0);
  };

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  const getNextPart = (current: SelectedPart): SelectedPart | null => {
    const stage = CAMPAIGN_STAGES[current.stageIndex];
    if (stage && current.partIndex + 1 < stage.parts.length) {
      const nextPart = stage.parts[current.partIndex + 1];
      return {
        stageIndex: current.stageIndex,
        partIndex: current.partIndex + 1,
        stageTitle: stage.title,
        stageNumber: stage.number,
        part: nextPart,
      };
    }
    const nextStage = CAMPAIGN_STAGES[current.stageIndex + 1];
    if (nextStage && nextStage.parts[0]) {
      return {
        stageIndex: current.stageIndex + 1,
        partIndex: 0,
        stageTitle: nextStage.title,
        stageNumber: nextStage.number,
        part: nextStage.parts[0],
      };
    }
    return null;
  };

  const getActivePart = (): SelectedPart | null => {
    for (let s = 0; s < CAMPAIGN_STAGES.length; s++) {
      const stage = CAMPAIGN_STAGES[s];
      for (let p = 0; p < stage.parts.length; p++) {
        const part = stage.parts[p];
        if (!safeCompleted.includes(part.id)) {
          return {
            stageIndex: s,
            partIndex: p,
            stageTitle: stage.title,
            stageNumber: stage.number,
            part,
          };
        }
      }
    }
    return null;
  };

  const activePart = mounted ? getActivePart() : null;
  const currentStage = activePart
    ? CAMPAIGN_STAGES[activePart.stageIndex]
    : CAMPAIGN_STAGES[CAMPAIGN_STAGES.length - 1];
  const stageTotalCount = currentStage.parts.length;
  const stageCompletedCount = activePart
    ? currentStage.parts.filter((p) => safeCompleted.includes(p.id)).length
    : allComplete
      ? stageTotalCount
      : 0;
  const stageProgressPercent = Math.round(
    (stageCompletedCount / stageTotalCount) * 100
  );
  const selectedCompleted = selected
    ? safeCompleted.includes(selected.part.id)
    : false;
  const nextPart = selected ? getNextPart(selected) : null;

  const partDuas = selected ? getDuasForPart(selected.part, duas) : [];
  const activeDua =
    partDuas.length > 0 ? partDuas[Math.min(duaIndex, partDuas.length - 1)] : null;

  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#5D7038] dark:text-[var(--moth-sage)]">
          02 · CAMPAIGN
        </p>
        <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-ink">
          Campaign
        </h1>
        <p className="text-sm sm:text-base text-muted max-w-2xl leading-relaxed">
          Move through progressive stages of duas and dhikr. Complete each part
          to unlock the next.
        </p>
      </header>

      {/* Overall progress card */}
      <section className="moth-aura-card rounded-2xl border border-[#7B8C52]/25 dark:border-line p-5 sm:p-6 shadow-sm">
        {/* Top row: current stage/part + Continue button */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          {!mounted ? (
            <div className="space-y-2" aria-hidden="true">
              <div className="h-3 w-28 rounded-full bg-black/[0.06] dark:bg-white/[0.08] animate-pulse" />
              <div className="h-5 w-48 rounded-full bg-black/[0.06] dark:bg-white/[0.08] animate-pulse" />
            </div>
          ) : allComplete ? (
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7B8C52]/35 bg-[#A8D98A]/30 dark:border-[var(--moth-sage)]/40 dark:bg-[var(--moth-olive)]/25 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3F4D25] dark:text-[var(--moth-sage)] mb-1.5">
                <Sparkles className="h-3 w-3" strokeWidth={2.2} />
                COMPLETED
              </span>
              <p className="text-base sm:text-lg font-semibold text-ink">
                All stages complete
              </p>
            </div>
          ) : activePart ? (
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5D7038] dark:text-[var(--moth-sage)]">
                {activePart.stageNumber} · Part {activePart.partIndex + 1}
              </p>
              <p className="text-base sm:text-lg font-semibold text-ink mt-0.5">
                {activePart.part.title}
                <span className="hidden sm:inline font-normal text-muted">
                  {" "}
                  — {activePart.stageTitle}
                </span>
              </p>
            </div>
          ) : null}

          <div className="flex items-center gap-2.5">
            {mounted && !allComplete && activePart && (
              <button
                type="button"
                onClick={() => openPart(activePart)}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#A8D98A] to-[#F39AC7] hover:brightness-105 text-[#0F120F] px-5 py-2 text-sm font-semibold shadow-sm transition-all cursor-pointer"
              >
                Continue
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.2} />
              </button>
            )}

            {mounted && allComplete && (
              <button
                type="button"
                onClick={() =>
                  openPart({
                    stageIndex: 0,
                    partIndex: 0,
                    stageTitle: CAMPAIGN_STAGES[0].title,
                    stageNumber: CAMPAIGN_STAGES[0].number,
                    part: CAMPAIGN_STAGES[0].parts[0],
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-full border border-[#7B8C52]/40 bg-[#A8D98A]/25 dark:border-[var(--moth-sage)]/40 dark:bg-[var(--moth-olive)]/20 px-4 py-2 text-xs font-semibold text-[#3F4D25] dark:text-[var(--moth-sage)] hover:opacity-90 transition-opacity cursor-pointer"
              >
                Review
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.2} />
              </button>
            )}
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-black/[0.06] dark:bg-white/[0.07]">
          <div
            style={{ width: `${stageProgressPercent}%` }}
            className="h-full rounded-full bg-gradient-to-r from-[#5D7038] via-[#A8D98A] to-[#E96AAE] dark:from-[var(--moth-sage)] dark:to-[var(--moth-rose)] transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          />
        </div>

        {/* Bottom meta */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs font-medium">
          <span className="text-muted">
            {allComplete
              ? `${completedCount} / ${TOTAL_PARTS} parts completed`
              : `${stageCompletedCount} / ${stageTotalCount} parts in Stage ${
                  (activePart?.stageIndex ?? 0) + 1
                } completed`}
          </span>

          <div className="flex items-center gap-3">
            {mounted && completedCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  if (confirmReset) {
                    resetProgress();
                    setConfirmReset(false);
                    setSelected(null);
                  } else {
                    setConfirmReset(true);
                  }
                }}
                onBlur={() => setConfirmReset(false)}
                className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium transition-colors cursor-pointer ${
                  confirmReset
                    ? "border-[#8C3B62]/50 bg-[#F39AC7]/25 text-[#8C3B62] dark:border-[var(--moth-rose)]/50 dark:bg-[var(--moth-magenta)]/25 dark:text-[var(--moth-rose)]"
                    : "border-line bg-surface/60 text-muted hover:text-ink"
                }`}
              >
                <RotateCcw className="h-2.5 w-2.5" strokeWidth={2} />
                {confirmReset ? "Confirm reset" : "Reset"}
              </button>
            )}

            <span className="font-semibold tabular-nums text-[#5D7038] dark:text-[var(--moth-sage)]">
              {stageProgressPercent}%
            </span>
          </div>
        </div>
      </section>

      {/* Stage map */}
      <div className="space-y-6">
        {CAMPAIGN_STAGES.map((stage, stageIndex) => {
          const unlocked = isStageUnlocked(stageIndex, safeCompleted);
          const stageDoneCount = stage.parts.filter((p) =>
            safeCompleted.includes(p.id)
          ).length;
          const stageComplete = stageDoneCount === stage.parts.length;
          const isExpanded = expandedStages.includes(stage.id);

          return (
            <section
              key={stage.id}
              className={`rounded-2xl border p-5 sm:p-6 backdrop-blur-md transition-colors ${
                unlocked
                  ? "bg-black/[0.015] dark:bg-white/[0.02] border-[#7B8C52]/25 dark:border-white/10"
                  : "bg-black/[0.01] dark:bg-white/[0.01] border-line/70 opacity-80"
              }`}
            >
              <button
                type="button"
                onClick={() => toggleStage(stage.id)}
                aria-expanded={isExpanded}
                aria-controls={`stage-parts-${stage.id}`}
                className="w-full flex flex-wrap items-start justify-between gap-3 text-left cursor-pointer rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5D7038] dark:text-[var(--moth-sage)]">
                      {stage.number}
                    </span>
                    {!unlocked && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-line bg-surface/60 px-2 py-0.5 text-[11px] font-medium text-muted">
                        <Lock className="h-2.5 w-2.5" strokeWidth={2.2} />
                        Locked
                      </span>
                    )}
                    {stageComplete && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#7B8C52]/35 bg-[#A8D98A]/35 dark:border-[var(--moth-sage)]/40 dark:bg-[var(--moth-olive)]/25 px-2 py-0.5 text-[11px] font-semibold text-[#3F4D25] dark:text-[var(--moth-sage)]">
                        <Check className="h-2.5 w-2.5" strokeWidth={2.6} />
                        Complete
                      </span>
                    )}
                  </div>
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-ink">
                    {stage.title}
                  </h2>
                  <p className="text-sm text-muted mt-1 max-w-2xl">
                    {stage.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs font-medium tabular-nums text-muted bg-surface/60 border border-line rounded-full px-3 py-1">
                    {stageDoneCount} / {stage.parts.length}
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface/60 text-muted transition-colors"
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-300 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </div>
              </button>

              <div
                id={`stage-parts-${stage.id}`}
                aria-hidden={!isExpanded}
                className={`grid transition-[grid-template-rows,opacity,margin] duration-300 ease-out ${
                  isExpanded
                    ? "grid-rows-[1fr] opacity-100 mt-6 visible"
                    : "grid-rows-[0fr] opacity-0 mt-0 invisible"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {stage.parts.map((part, partIndex) => {
                  const isCompleted = safeCompleted.includes(part.id);
                  const isUnlocked = isPartUnlocked(
                    stageIndex,
                    partIndex,
                    safeCompleted
                  );

                  if (!isUnlocked) {
                    return (
                      <div
                        key={part.id}
                        aria-disabled="true"
                        className="flex flex-col justify-between rounded-xl border border-line/70 bg-surface/40 dark:bg-white/[0.02] p-5 text-left opacity-60 cursor-not-allowed backdrop-blur-sm"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="text-[11px] font-semibold tracking-[0.18em] text-muted">
                              PART 0{partIndex + 1}
                            </span>
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-line bg-surface/70 text-muted">
                              <Lock className="h-3 w-3" strokeWidth={2.2} />
                            </span>
                          </div>
                          <h3 className="text-base font-semibold text-ink/80">
                            {part.title}
                          </h3>
                          <p className="text-xs text-muted leading-relaxed mt-1.5">
                            {part.description}
                          </p>
                        </div>
                        <p className="text-[11px] text-muted mt-4 pt-3 border-t border-line/60">
                          Complete previous part to unlock
                        </p>
                      </div>
                    );
                  }

                  return (
                    <button
                      key={part.id}
                      type="button"
                      onClick={() =>
                        openPart({
                          stageIndex,
                          partIndex,
                          stageTitle: stage.title,
                          stageNumber: stage.number,
                          part,
                        })
                      }
                      className={`group flex flex-col justify-between rounded-xl border p-5 text-left transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        isCompleted
                          ? "border-[#7B8C52]/35 bg-[#A8D98A]/18 hover:bg-[#A8D98A]/25 dark:border-[var(--moth-sage)]/35 dark:bg-[var(--moth-olive)]/18 dark:hover:bg-[var(--moth-olive)]/26"
                          : "bg-gradient-to-br from-[#D9E7C3]/90 via-[#FAF5F7] to-[#F39AC7]/55 border-[#C97A9E]/40 hover:border-[#8C3B62]/50 hover:shadow-[0_14px_32px_-12px_rgba(140,59,98,0.28)] dark:from-[var(--moth-olive)]/24 dark:via-[var(--surface)] dark:to-[var(--moth-magenta)]/26 dark:border-[var(--moth-rose)]/35 dark:hover:border-[var(--moth-rose)]/65 dark:hover:shadow-2xl"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span
                            className={`text-[11px] font-semibold tracking-[0.18em] ${
                              isCompleted
                                ? "text-[#5D7038] dark:text-[var(--moth-sage)]"
                                : "text-[#8C3B62] dark:text-[var(--moth-rose)]"
                            }`}
                          >
                            PART 0{partIndex + 1}
                          </span>
                          {isCompleted ? (
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#5D7038] text-white dark:bg-[var(--moth-sage)] dark:text-[#0B0D0C]">
                              <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
                            </span>
                          ) : (
                            <span className="text-[11px] font-medium text-muted">
                              ~{part.estimatedMinutes} min
                            </span>
                          )}
                        </div>
                        <h3 className="text-base font-semibold text-ink">
                          {part.title}
                        </h3>
                        <p className="text-xs text-muted leading-relaxed mt-1.5">
                          {part.description}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between text-xs font-semibold">
                        <span
                          className={
                            isCompleted
                              ? "text-[#5D7038] dark:text-[var(--moth-sage)]"
                              : "text-[#8C3B62] dark:text-[var(--moth-rose)]"
                          }
                        >
                          {isCompleted ? "Review part" : "Start part"}
                        </span>
                        <ArrowRight
                          className={`h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 ${
                            isCompleted
                              ? "text-[#5D7038] dark:text-[var(--moth-sage)]"
                              : "text-[#8C3B62] dark:text-[var(--moth-rose)]"
                          }`}
                          strokeWidth={2.2}
                        />
                      </div>
                    </button>
                  );
                })}
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* In-modal Part & Dua Reader */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 dark:bg-black/65 backdrop-blur-sm"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="campaign-part-title"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl border border-[#C97A9E]/35 dark:border-line bg-gradient-to-br from-[#F2F6EC] via-white to-[#FCF4F8] dark:from-[#1B2219] dark:via-[#141715] dark:to-[#22161C] p-6 sm:p-7 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5D7038] dark:text-[var(--moth-sage)]">
                  {selected.stageNumber} · {selected.stageTitle} · Part 0
                  {selected.partIndex + 1}
                </p>
                <h2
                  id="campaign-part-title"
                  className="text-2xl font-semibold tracking-tight text-ink mt-1.5"
                >
                  {selected.part.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close part dialog"
                className="h-8 w-8 shrink-0 inline-flex items-center justify-center rounded-full border border-line bg-surface/70 text-muted hover:text-ink transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={2} />
              </button>
            </div>

            <p className="text-sm text-muted leading-relaxed mb-5">
              {selected.part.description}
            </p>

            {/* In-modal Dua Reader */}
            <div className="rounded-xl border border-line bg-surface/80 dark:bg-white/[0.03] p-5 mb-5">
              {activeDua ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <h3 className="text-base font-semibold text-ink">
                      {activeDua.title}
                    </h3>
                    {partDuas.length > 1 && (
                      <span className="text-xs font-medium tabular-nums text-muted bg-parchment border border-line rounded-full px-2.5 py-0.5">
                        Dua {duaIndex + 1} of {partDuas.length}
                      </span>
                    )}
                  </div>

                  <div className="rounded-xl bg-parchment border border-line px-4 py-5 mb-4">
                    <p
                      dir="rtl"
                      className="font-arabic text-2xl sm:text-3xl leading-[2.05] text-right text-ink"
                    >
                      {activeDua.arabic_text}
                    </p>
                  </div>

                  {activeDua.transliteration && (
                    <p className="text-sm italic text-accent mb-2.5 leading-relaxed">
                      {activeDua.transliteration}
                    </p>
                  )}

                  <p className="text-sm text-ink/90 leading-relaxed mb-4">
                    {activeDua.translation_en}
                  </p>

                  {activeDua.dua_sources.length > 0 && (
                    <div className="pt-3 border-t border-line flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                      <span className="font-semibold text-ink">Source:</span>
                      {activeDua.dua_sources.map((src, idx) => (
                        <span key={idx}>
                          {src.source_name}
                          {src.reference_code ? ` ${src.reference_code}` : ""} ·{" "}
                          <span className="font-medium text-accent">
                            {src.authenticity_grade}
                          </span>
                        </span>
                      ))}
                    </div>
                  )}

                  {partDuas.length > 1 && (
                    <div className="mt-4 pt-3 border-t border-line/70 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        disabled={duaIndex === 0}
                        onClick={() => setDuaIndex((i) => Math.max(0, i - 1))}
                        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink hover:bg-surface-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} />
                        Previous
                      </button>

                      <button
                        type="button"
                        disabled={duaIndex >= partDuas.length - 1}
                        onClick={() =>
                          setDuaIndex((i) => Math.min(partDuas.length - 1, i + 1))
                        }
                        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink hover:bg-surface-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                      >
                        Next
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <p className="text-sm text-muted leading-relaxed">
                  No published duas are tagged for this part yet. Use the
                  practice steps below to review and mark it complete.
                </p>
              )}
            </div>

            {/* Practice Steps */}
            <div className="rounded-xl border border-line/80 bg-surface/65 dark:bg-white/[0.025] p-4 mb-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted mb-3">
                Practice steps
              </p>
              <ol className="space-y-2 text-sm text-ink/90">
                {selected.part.tasks.map((task, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#7B8C52]/35 bg-[#A8D98A]/25 dark:border-[var(--moth-sage)]/35 dark:bg-[var(--moth-olive)]/20 text-[11px] font-semibold text-[#5D7038] dark:text-[var(--moth-sage)]">
                      {idx + 1}
                    </span>
                    <span>{task}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Footer actions (stays inside /learn) */}
            <div className="flex flex-wrap items-center justify-end gap-2.5">
              {selectedCompleted ? (
                nextPart ? (
                  <button
                    type="button"
                    onClick={() => openPart(nextPart)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#A8D98A] to-[#F39AC7] hover:brightness-105 text-[#0F120F] px-5 py-2 text-sm font-semibold shadow-sm transition-all cursor-pointer"
                  >
                    Next part
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7B8C52]/40 bg-[#A8D98A]/35 dark:border-[var(--moth-sage)]/45 dark:bg-[var(--moth-olive)]/25 px-4 py-2 text-sm font-semibold text-[#3F4D25] dark:text-[var(--moth-sage)]">
                    <Check className="h-4 w-4" strokeWidth={2.5} />
                    Campaign Complete
                  </span>
                )
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    markPartComplete(selected.part.id);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#A8D98A] to-[#F39AC7] hover:brightness-105 text-[#0F120F] px-5 py-2 text-sm font-semibold shadow-sm transition-all cursor-pointer"
                >
                  <Check className="h-4 w-4" strokeWidth={2.4} />
                  Mark Part Complete
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

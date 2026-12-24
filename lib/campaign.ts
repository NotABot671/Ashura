export type CampaignPart = {
  id: string;
  title: string;
  description: string;
  estimatedMinutes: number;
  duaQuery: string;
  tasks: string[];
};

export type CampaignStage = {
  id: string;
  number: string;
  title: string;
  description: string;
  parts: CampaignPart[];
};

export const CAMPAIGN_STAGES: CampaignStage[] = [
  {
    id: "stage-1",
    number: "Stage 01",
    title: "Foundations",
    description:
      "Build consistency around the small daily transitions you already make every day.",
    parts: [
      {
        id: "s1-p1",
        title: "Waking & Gratitude",
        description:
          "Begin the morning with remembrance upon waking and a moment of sincere thanks.",
        estimatedMinutes: 3,
        duaQuery: "waking",
        tasks: [
          "Read the dua upon waking slowly three times with its meaning.",
          "Practise reciting the opening phrase without looking.",
          "Set an intention to say it tomorrow before checking your phone.",
        ],
      },
      {
        id: "s1-p2",
        title: "Entering & Leaving Home",
        description:
          "Anchor everyday comings and goings with protection and reliance upon Allah.",
        estimatedMinutes: 4,
        duaQuery: "home",
        tasks: [
          "Compare the short Arabic phrase for leaving home with its translation.",
          "Repeat the transliteration aloud at a calm pace twice.",
          "Review the verified Hadith reference for this daily habit.",
        ],
      },
      {
        id: "s1-p3",
        title: "Before & After Meals",
        description:
          "Bring mindfulness and gratitude into everyday nourishment.",
        estimatedMinutes: 3,
        duaQuery: "eating",
        tasks: [
          "Memorise the brief opening phrase before eating.",
          "Learn the gratitude supplication after finishing a meal.",
          "Pair both phrases together once from memory.",
        ],
      },
    ],
  },
  {
    id: "stage-2",
    number: "Stage 02",
    title: "Daily Anchors",
    description:
      "Steady the morning, evening, and bedtime hours with core prophetic adhkar.",
    parts: [
      {
        id: "s2-p1",
        title: "Morning Adhkar",
        description:
          "Learn the core protective phrases for clarity and steadiness at dawn.",
        estimatedMinutes: 5,
        duaQuery: "morning",
        tasks: [
          "Read one short morning supplication in Arabic and English.",
          "Notice its key root words to make recall easier.",
          "Recite it three times from memory after Fajr or sunrise.",
        ],
      },
      {
        id: "s2-p2",
        title: "Evening Stillness",
        description:
          "Close the active day by seeking refuge, forgiveness, and calm.",
        estimatedMinutes: 5,
        duaQuery: "evening",
        tasks: [
          "Read one evening remembrance slowly after Asr or Maghrib.",
          "Reflect on one line that resonates with your day.",
          "Save it mentally as your evening wind-down anchor.",
        ],
      },
      {
        id: "s2-p3",
        title: "Before Sleeping",
        description:
          "Commit the heart to rest with concise bedtime supplications.",
        estimatedMinutes: 4,
        duaQuery: "sleep",
        tasks: [
          "Review the short bedtime dua before turning off the lights.",
          "Recite it slowly while focusing on its meaning.",
          "Practise recalling it without looking at the screen.",
        ],
      },
    ],
  },
  {
    id: "stage-3",
    number: "Stage 03",
    title: "Deepening",
    description:
      "Carry authentic supplications into decisions, hardship, and quiet reflection.",
    parts: [
      {
        id: "s3-p1",
        title: "Seeking Guidance",
        description:
          "Turn to Allah for wisdom, clarity, and ease in difficult decisions.",
        estimatedMinutes: 5,
        duaQuery: "guidance",
        tasks: [
          "Read a Quranic or prophetic dua asking for guidance and clarity.",
          "Pause on its meaning and apply it to one current decision.",
          "Recite it twice from memory with unhurried focus.",
        ],
      },
      {
        id: "s3-p2",
        title: "Strength in Trials",
        description:
          "Memorise concise supplications for relief, patience, and steadfastness.",
        estimatedMinutes: 5,
        duaQuery: "distress",
        tasks: [
          "Read a short supplication for ease and relief during hardship.",
          "Break the Arabic into two balanced breath pauses.",
          "Repeat both halves smoothly together from memory.",
        ],
      },
      {
        id: "s3-p3",
        title: "Heart & Forgiveness",
        description:
          "Deepen nightly reflection with comprehensive duas for mercy and renewal.",
        estimatedMinutes: 6,
        duaQuery: "forgiveness",
        tasks: [
          "Read a prophetic supplication for forgiveness with full attention.",
          "Study its meaning line by line alongside its source grade.",
          "Recite it once from heart to complete Stage 3.",
        ],
      },
    ],
  },
];

export const TOTAL_PARTS = CAMPAIGN_STAGES.reduce(
  (sum, stage) => sum + stage.parts.length,
  0
);

export function isStageUnlocked(
  stageIndex: number,
  completedParts: string[]
): boolean {
  if (stageIndex <= 0) return true;
  const previousStage = CAMPAIGN_STAGES[stageIndex - 1];
  if (!previousStage) return false;
  return previousStage.parts.every((part) => completedParts.includes(part.id));
}

export function isPartUnlocked(
  stageIndex: number,
  partIndex: number,
  completedParts: string[]
): boolean {
  const stage = CAMPAIGN_STAGES[stageIndex];
  if (!stage || !stage.parts[partIndex]) return false;
  if (!isStageUnlocked(stageIndex, completedParts)) return false;
  if (partIndex === 0) return true;
  return completedParts.includes(stage.parts[partIndex - 1].id);
}

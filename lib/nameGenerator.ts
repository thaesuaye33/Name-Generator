import type { QuizAnswers, GeneratedResults, GeneratedName } from "./types";
import {
  fullNames,
  stageNameParts,
  dramaCharacterTemplates,
} from "./koreanNames";

// Personality match explanations based on traits and vibe
const personalityMatchTemplates: Record<string, string[]> = {
  cheerful: [
    "Your answers show cheerful confidence and stylish charm.",
    "Your bright energy and positive vibe shine through—this name matches that spirit.",
    "You radiate joy and confidence; this name captures that energy.",
  ],
  calm: [
    "Your calm and thoughtful nature is reflected in this elegant name.",
    "You bring a sense of peace and reliability—this name suits that vibe.",
    "Your steady, composed energy pairs perfectly with this name.",
  ],
  creative: [
    "Your creative and artistic side is reflected in this unique name.",
    "You have a distinctive style—this name matches your creative spirit.",
    "Your imagination and originality shine in this name choice.",
  ],
  bold: [
    "Your bold personality and strong presence suit this name perfectly.",
    "You're not afraid to stand out—this name matches that confidence.",
    "Your fearless energy is captured in this strong name.",
  ],
  gentle: [
    "Your gentle and kind nature is reflected in this soft, beautiful name.",
    "You bring warmth and tenderness—this name echoes that feeling.",
    "Your soft energy and caring spirit suit this name well.",
  ],
  default: [
    "Your answers show a wonderful mix of traits that suit this name.",
    "This name reflects the unique combination of qualities you shared.",
    "Your personality and style choices align beautifully with this name.",
  ],
};

// Theme colors based on favorite color
const themeColorMap: Record<string, string> = {
  "#FFB5C2": "from-pink-200 to-rose-300",
  "#E8D5F2": "from-purple-200 to-lavender-300",
  "#B8E8D4": "from-emerald-200 to-teal-300",
  "#FFDAB9": "from-amber-200 to-orange-200",
  "#B5D8FF": "from-sky-200 to-blue-300",
  "#D4C4F0": "from-violet-200 to-purple-300",
  "#FF6B9D": "from-pink-400 to-rose-500",
  "#C44DFF": "from-purple-400 to-fuchsia-500",
  "#00E5FF": "from-cyan-400 to-teal-400",
};

function hashString(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    h = (h << 5) - h + char;
    h |= 0;
  }
  return Math.abs(h);
}

function seededIndex(seed: number, max: number): number {
  return seed % max;
}

function filterByGender<T extends { gender: string }>(
  list: T[],
  preference: string
): T[] {
  if (preference === "any") return list;
  return list.filter(
    (item) => item.gender === preference || item.gender === "neutral"
  );
}

function filterByStyle<T extends { style: string }>(
  list: T[],
  preference: string
): T[] {
  return list.filter(
    (item) => item.style === preference || item.style === "modern"
  );
}

export function generateResults(answers: QuizAnswers): GeneratedResults {
  const seed =
    hashString(answers.birthdate) +
    hashString(answers.favoriteColor) +
    hashString(answers.favoriteSeason) +
    answers.personalityTraits.reduce((a, t) => a + hashString(t), 0) +
    hashString(answers.favoriteVibe) +
    hashString(answers.kpopConcept) +
    hashString(answers.nameStylePreference);

  const filteredNames = filterByStyle(
    filterByGender(fullNames, answers.genderPreference),
    answers.nameStylePreference
  );
  const pool = filteredNames.length > 0 ? filteredNames : fullNames;
  const nameIndex = seededIndex(seed, pool.length);
  const main = pool[nameIndex];

  const personalityTag = main.personalityTags[seededIndex(seed + 1, main.personalityTags.length)];
  const matchTemplates =
    personalityMatchTemplates[personalityTag] ?? personalityMatchTemplates.default;
  const matchIndex = seededIndex(seed + 2, matchTemplates.length);
  const personalityMatch = matchTemplates[matchIndex];

  const mainName: GeneratedName = {
    hangul: main.hangul,
    romanization: main.romanization,
    meaning: main.meaning,
    personalityMatch,
    personalityTags: main.personalityTags,
  };

  const stageIndex = seededIndex(seed + 3, stageNameParts.fullStage.length);
  const stageFull = stageNameParts.fullStage[stageIndex];
  const [stageRoman, stageHangulPart] = stageFull.includes("(")
    ? stageFull.split(" (").map((s) => s.replace(")", "").trim())
    : [main.romanization, main.hangul];

  const dramaIndex = seededIndex(seed + 4, dramaCharacterTemplates.length);
  const drama = dramaCharacterTemplates[dramaIndex];

  const themeColor =
    themeColorMap[answers.favoriteColor] ?? "from-purple-200 to-pink-300";

  return {
    mainName,
    stageName: stageRoman,
    stageNameHangul: main.hangul,
    dramaCharacter: {
      name: drama.romanization,
      nameHangul: drama.full,
      roleLabel: drama.roleLabel,
      rolePitch: drama.rolePitch,
    },
    themeColor,
  };
}

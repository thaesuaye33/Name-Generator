export type GenderPreference = "any" | "feminine" | "masculine" | "neutral";

export type NameStylePreference = "modern" | "traditional" | "unique" | "classic";

export interface QuizAnswers {
  birthdate: string;
  favoriteColor: string;
  favoriteSeason: string;
  personalityTraits: string[];
  favoriteVibe: string;
  kpopConcept: string;
  genderPreference: GenderPreference;
  countryRegion: string;
  nameStylePreference: NameStylePreference;
  nickname?: string;
  optionalNote?: string;
}

export interface GeneratedName {
  hangul: string;
  romanization: string;
  meaning: string;
  personalityMatch: string;
  personalityTags: string[];
}

export interface DramaCharacter {
  name: string;
  nameHangul: string;
  roleLabel: string;   // e.g. "The Second Lead"
  rolePitch: string;  // fun one-liner: "You'd be the one everyone roots for."
}

export interface GeneratedResults {
  mainName: GeneratedName;
  stageName: string;
  stageNameHangul: string;
  dramaCharacter: DramaCharacter;
  themeColor: string;
}

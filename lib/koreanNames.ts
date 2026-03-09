/**
 * Korean name components and full names for generation.
 * Syllables and meanings are used to build personalized names.
 */

export interface NameEntry {
  hangul: string;
  romanization: string;
  meaning: string;
  gender: "neutral" | "feminine" | "masculine";
  style: "modern" | "traditional" | "unique" | "classic";
}

// First syllable (family name style or first character) - common surname syllables
export const familySyllables: NameEntry[] = [
  { hangul: "김", romanization: "Kim", meaning: "gold", gender: "neutral", style: "classic" },
  { hangul: "이", romanization: "Lee", meaning: "plum tree", gender: "neutral", style: "classic" },
  { hangul: "박", romanization: "Park", meaning: "gourd", gender: "neutral", style: "classic" },
  { hangul: "최", romanization: "Choi", meaning: "pinnacle", gender: "neutral", style: "modern" },
  { hangul: "정", romanization: "Jeong", meaning: "righteous", gender: "neutral", style: "traditional" },
  { hangul: "강", romanization: "Kang", meaning: "strong", gender: "neutral", style: "modern" },
  { hangul: "조", romanization: "Jo", meaning: "bright", gender: "neutral", style: "classic" },
  { hangul: "윤", romanization: "Yoon", meaning: "govern", gender: "neutral", style: "traditional" },
  { hangul: "장", romanization: "Jang", meaning: "archer", gender: "neutral", style: "modern" },
  { hangul: "임", romanization: "Im", meaning: "forest", gender: "neutral", style: "unique" },
];

// Given name first syllable
export const givenFirstSyllables: NameEntry[] = [
  { hangul: "민", romanization: "Min", meaning: "quick, clever", gender: "neutral", style: "modern" },
  { hangul: "서", romanization: "Seo", meaning: "felicitous", gender: "neutral", style: "modern" },
  { hangul: "지", romanization: "Ji", meaning: "wisdom", gender: "neutral", style: "modern" },
  { hangul: "하", romanization: "Ha", meaning: "summer, great", gender: "neutral", style: "modern" },
  { hangul: "수", romanization: "Su", meaning: "excellent", gender: "neutral", style: "modern" },
  { hangul: "예", romanization: "Ye", meaning: "art, talent", gender: "feminine", style: "modern" },
  { hangul: "준", romanization: "Jun", meaning: "talented", gender: "neutral", style: "modern" },
  { hangul: "유", romanization: "Yu", meaning: "glass, gentle", gender: "neutral", style: "modern" },
  { hangul: "소", romanization: "So", meaning: "small, pure", gender: "feminine", style: "modern" },
  { hangul: "현", romanization: "Hyeon", meaning: "wise", gender: "neutral", style: "traditional" },
  { hangul: "다", romanization: "Da", meaning: "great", gender: "neutral", style: "modern" },
  { hangul: "은", romanization: "Eun", meaning: "silver, kindness", gender: "neutral", style: "traditional" },
  { hangul: "시", romanization: "Si", meaning: "poem, beginning", gender: "neutral", style: "unique" },
  { hangul: "재", romanization: "Jae", meaning: "talent", gender: "neutral", style: "modern" },
  { hangul: "민", romanization: "Min", meaning: "bright", gender: "neutral", style: "classic" },
  { hangul: "태", romanization: "Tae", meaning: "great", gender: "masculine", style: "modern" },
  { hangul: "지", romanization: "Ji", meaning: "earth, wisdom", gender: "neutral", style: "classic" },
  { hangul: "연", romanization: "Yeon", meaning: "lotus", gender: "feminine", style: "traditional" },
  { hangul: "성", romanization: "Seong", meaning: "success", gender: "masculine", style: "modern" },
  { hangul: "아", romanization: "A", meaning: "elegant", gender: "feminine", style: "unique" },
];

// Given name second syllable
export const givenSecondSyllables: NameEntry[] = [
  { hangul: "지", romanization: "ji", meaning: "wisdom", gender: "neutral", style: "modern" },
  { hangul: "아", romanization: "a", meaning: "beauty", gender: "feminine", style: "modern" },
  { hangul: "윤", romanization: "yun", meaning: "allow", gender: "neutral", style: "traditional" },
  { hangul: "희", romanization: "hui", meaning: "bright", gender: "neutral", style: "modern" },
  { hangul: "수", romanization: "su", meaning: "excellent", gender: "neutral", style: "modern" },
  { hangul: "린", romanization: "rin", meaning: "jade", gender: "feminine", style: "unique" },
  { hangul: "호", romanization: "ho", meaning: "brave", gender: "masculine", style: "modern" },
  { hangul: "민", romanization: "min", meaning: "clever", gender: "neutral", style: "modern" },
  { hangul: "서", romanization: "seo", meaning: "felicitous", gender: "neutral", style: "modern" },
  { hangul: "영", romanization: "yeong", meaning: "flower", gender: "feminine", style: "traditional" },
  { hangul: "현", romanization: "hyeon", meaning: "wise", gender: "neutral", style: "traditional" },
  { hangul: "우", romanization: "u", meaning: "rain", gender: "neutral", style: "modern" },
  { hangul: "빈", romanization: "bin", meaning: "refined", gender: "neutral", style: "modern" },
  { hangul: "율", romanization: "yul", meaning: "law", gender: "neutral", style: "unique" },
  { hangul: "나", romanization: "na", meaning: "grace", gender: "feminine", style: "modern" },
  { hangul: "준", romanization: "jun", meaning: "handsome", gender: "masculine", style: "modern" },
  { hangul: "이", romanization: "i", meaning: "reason", gender: "neutral", style: "classic" },
  { hangul: "온", romanization: "on", meaning: "warmth", gender: "neutral", style: "modern" },
  { hangul: "서", romanization: "seo", meaning: "poem", gender: "neutral", style: "modern" },
  { hangul: "라", romanization: "ra", meaning: "joy", gender: "feminine", style: "unique" },
];

// Pre-built full names for variety (Hangul, Romanized, Meaning)
export const fullNames: Array<{
  hangul: string;
  romanization: string;
  meaning: string;
  gender: "neutral" | "feminine" | "masculine";
  style: "modern" | "traditional" | "unique" | "classic";
  personalityTags: string[];
}> = [
  { hangul: "민지", romanization: "Minji", meaning: "brightness and wisdom", gender: "neutral", style: "modern", personalityTags: ["cheerful", "confident", "stylish"] },
  { hangul: "서준", romanization: "Seojun", meaning: "felicitous and talented", gender: "neutral", style: "modern", personalityTags: ["calm", "reliable", "charming"] },
  { hangul: "지우", romanization: "Jiwoo", meaning: "wisdom and rain", gender: "neutral", style: "modern", personalityTags: ["creative", "gentle", "thoughtful"] },
  { hangul: "하은", romanization: "Haeun", meaning: "great kindness", gender: "feminine", style: "modern", personalityTags: ["elegant", "kind", "graceful"] },
  { hangul: "수아", romanization: "Sua", meaning: "excellent beauty", gender: "feminine", style: "modern", personalityTags: ["bright", "artistic", "dreamy"] },
  { hangul: "예린", romanization: "Yerin", meaning: "artistic jade", gender: "feminine", style: "modern", personalityTags: ["creative", "refined", "expressive"] },
  { hangul: "준호", romanization: "Junho", meaning: "talented and brave", gender: "masculine", style: "modern", personalityTags: ["bold", "confident", "leader"] },
  { hangul: "유나", romanization: "Yuna", meaning: "gentle grace", gender: "feminine", style: "modern", personalityTags: ["soft", "friendly", "warm"] },
  { hangul: "소희", romanization: "Sohee", meaning: "pure brightness", gender: "feminine", style: "modern", personalityTags: ["innocent", "bright", "sweet"] },
  { hangul: "현우", romanization: "Hyunwoo", meaning: "wise and rain", gender: "masculine", style: "modern", personalityTags: ["wise", "calm", "dependable"] },
  { hangul: "다은", romanization: "Daeun", meaning: "great kindness", gender: "feminine", style: "modern", personalityTags: ["generous", "caring", "warm"] },
  { hangul: "은지", romanization: "Eunji", meaning: "kindness and wisdom", gender: "feminine", style: "traditional", personalityTags: ["kind", "wise", "gentle"] },
  { hangul: "시윤", romanization: "Siyoon", meaning: "beginning and allow", gender: "neutral", style: "unique", personalityTags: ["unique", "creative", "bold"] },
  { hangul: "재민", romanization: "Jaemin", meaning: "talent and clever", gender: "neutral", style: "modern", personalityTags: ["talented", "quick", "charming"] },
  { hangul: "연우", romanization: "Yeonwoo", meaning: "lotus and rain", gender: "neutral", style: "traditional", personalityTags: ["elegant", "peaceful", "graceful"] },
  { hangul: "태현", romanization: "Taehyun", meaning: "great and wise", gender: "masculine", style: "modern", personalityTags: ["strong", "wise", "ambitious"] },
  { hangul: "지민", romanization: "Jimin", meaning: "wisdom and clever", gender: "neutral", style: "modern", personalityTags: ["smart", "stylish", "creative"] },
  { hangul: "성준", romanization: "Seongjun", meaning: "success and talented", gender: "masculine", style: "modern", personalityTags: ["driven", "confident", "successful"] },
  { hangul: "아린", romanization: "Arin", meaning: "elegant jade", gender: "feminine", style: "unique", personalityTags: ["elegant", "unique", "artistic"] },
  { hangul: "민서", romanization: "Minseo", meaning: "clever and felicitous", gender: "neutral", style: "modern", personalityTags: ["clever", "lucky", "friendly"] },
];

// Stage name suffixes and prefixes (K-Pop style)
export const stageNameParts = {
  prefix: ["Luna", "Solar", "Star", "Moon", "Sky", "Breeze", "Aurora", "Nova", "Echo", "Luna"],
  suffix: ["-ah", "-ie", "-y", " (예명)", ""],
  fullStage: ["민지 (MINJI)", "수아 (SUA)", "예린 (YERIN)", "지우 (JIWOO)", "하은 (HAEUN)", "서준 (SEOJUN)", "준호 (JUNHO)", "유나 (YUNA)", "다은 (DAEUN)", "재민 (JAEMIN)"],
};

// K-Drama character: name + fun role (trope) and one-line pitch
export const dramaCharacterTemplates = [
  { full: "강민재", romanization: "Kang Minjae", roleLabel: "The Chaebol Heir", rolePitch: "Cold on the outside, secretly buys coffee for the whole office." },
  { full: "윤서연", romanization: "Yoon Seoyeon", roleLabel: "The Second Lead", rolePitch: "The one everyone roots for—too good for the main lead anyway." },
  { full: "김지현", romanization: "Kim Jihyun", roleLabel: "The Genius Rookie", rolePitch: "Just joined the company and already running the show." },
  { full: "이준영", romanization: "Lee Junyoung", roleLabel: "The Childhood Friend", rolePitch: "You've liked them for 10 years. This drama is finally your moment." },
  { full: "박하늘", romanization: "Park Haneul", roleLabel: "The Free Spirit", rolePitch: "Quit your desk job to open a café by the sea. No regrets." },
  { full: "최예나", romanization: "Choi Yena", roleLabel: "The Undercover Idol", rolePitch: "Famous by night, transfer student by day. Nobody knows." },
  { full: "정수진", romanization: "Jeong Sujin", roleLabel: "The Loyal Best Friend", rolePitch: "You'd take a bullet for your squad. They'd do the same." },
  { full: "장민호", romanization: "Jang Minho", roleLabel: "The Reformed Bad Boy", rolePitch: "Used to ride motorcycles. Now you teach kids to read. Character arc: complete." },
  { full: "조유리", romanization: "Jo Yuri", roleLabel: "The Mysterious New Neighbor", rolePitch: "You just moved in. You have a past. Everyone is curious." },
  { full: "임시우", romanization: "Im Siwoo", roleLabel: "The Gentle Doctor", rolePitch: "Always has a warm smile and a spare umbrella. Peak green flag." },
];

export interface Player {
  id: 1 | 2;
  name: string;
  avatar: string;
  score: number;
  color: string;
  bgColor: string;
  borderColor: string;
  glowColor: string;
}

export interface VocabItem {
  id: string;
  emoji: string;
  word: string; // in Spanish
  translation: string; // Armenian translation
}

export interface SentenceItem {
  id: string;
  spanish: string;
  translation: string; // Armenian translation
}

export type GameType = "menu" | "numbers" | "sentences" | "vocab" | "past-verbs" | "scoreboard";

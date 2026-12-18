export type QuestCategory =
  | "Code"
  | "Wellness"
  | "Community"
  | "Hackathon"
  | "Career";

export type QuestDifficulty = "Easy" | "Medium" | "Hard" | "Boss";

export interface Quest {
  id: string;
  title: string;
  summary: string;
  description: string;
  category: QuestCategory;
  difficulty: QuestDifficulty;
  xpReward: number;
  maxParticipants: number;
  currentParticipants: number;
  deadline: string;
  organizer: string;
  tags: string[];
}

export interface StudentProfile {
  id: string;
  name: string;
  handle: string;
  major: string;
  baseXp: number;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  handle: string;
  xp: number;
  questsCompleted: number;
}

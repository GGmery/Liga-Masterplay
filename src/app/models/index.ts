// User model
export interface User {
  id: string;
  email: string;
  username: string;
  avatar?: string;
  createdAt: string;
  points?: number;
  correctBets?: number;
  totalBets?: number;
}

// Match model
export interface Match {
  id: string;
  homeTeam: Team;
  awayTeam: Team;
  status: 'pending' | 'live' | 'finished';
  startTime: string;
  homeScore: number;
  awayScore: number;
  matchday: number;
  events?: MatchEvent[];
}

// Team model
export interface Team {
  id: string;
  name: string;
  code: string;
  badge?: string;
  strength: number;
  players?: Player[];
}

// Player model
export interface Player {
  id: string;
  name: string;
  number: number;
  position: string;
  goals: number;
  teamId: string;
}

// Match Event model
export interface MatchEvent {
  id: string;
  matchId: string;
  type: 'goal' | 'yellow_card' | 'red_card' | 'substitution';
  minute: number;
  player?: Player | string;
  team: Team;
}

// Bet model
export interface Bet {
  id: string;
  userId: string;
  matchId: string;
  predictedHomeScore: number;
  predictedAwayScore: number;
  points: number;
  status: 'pending' | 'won' | 'lost';
  createdAt: Date;
}

// Standing model
export interface Standing {
  position: number;
  team: Team;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
}

// Leaderboard Entry
export interface LeaderboardEntry {
  rank: number;
  user: User;
  points: number;
  betsCorrect: number;
  totalBets: number;
}

// Chat Message
export interface ChatMessage {
  id: string;
  userId: string;
  username: string;
  matchId: string;
  message: string;
  timestamp: Date;
  avatar?: string;
}

// Auth response
export interface AuthResponse {
  token: string;
  user: User;
}

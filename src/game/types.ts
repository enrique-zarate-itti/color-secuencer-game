export type Color = 'red' | 'green' | 'blue' | 'yellow' | 'purple' | 'orange';

export interface Player {
  id: string;
}

export interface GameState {
  players: Player[];
  sequence: Color[];
  currentPlayerIndex: number;
  playerProgress: number;
  score: number;
  gameStarted: boolean;
  message?: string;
  error?: string;
}

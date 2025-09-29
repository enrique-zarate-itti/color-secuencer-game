import { GameState, Color, Player } from './types';

const COLORS: Color[] = ['red', 'green', 'blue', 'yellow', 'purple', 'orange'];
const MIN_PLAYERS = 2;
const MAX_PLAYERS = 5;

export class GameEngine {
    private state: GameState;

    constructor() {
        this.state = this.getInitialState();
    }

    private getInitialState(): GameState {
        return {
            players: [],
            sequence: [],
            currentPlayerIndex: 0,
            playerProgress: 0,
            score: 0,
            gameStarted: false,
        };
    }

    public addPlayer(id: string): GameState {
        if (this.state.players.length >= MAX_PLAYERS) {
            return { ...this.state, error: 'Game is full.' };
        }

        if (this.state.players.find(p => p.id === id)) {
            return this.state; // Player already in game
        }

        const newPlayer: Player = { id };
        this.state.players.push(newPlayer);

        if (this.state.players.length >= MIN_PLAYERS && !this.state.gameStarted) {
            this.startGame();
        }

        return this.state;
    }

    public removePlayer(id: string): GameState {
        const playerIndex = this.state.players.findIndex(p => p.id === id);
        if (playerIndex === -1) {
            return this.state; 
        }

        this.state.players.splice(playerIndex, 1);

        if (this.state.players.length < MIN_PLAYERS && this.state.gameStarted) {
            this.state = this.getInitialState(); 
            this.state.message = 'Game reset. Not enough players.';
        }
        
        return this.state;
    }

    private startGame() {
        this.state.gameStarted = true;
        this.state.score = 0;
        this.generateNewSequence();
    }

    private generateNewSequence() {
        const newColor = COLORS[Math.floor(Math.random() * COLORS.length)];
        this.state.sequence.push(newColor);
        this.state.playerProgress = 0;
        this.state.currentPlayerIndex = 0;
    }

    public handlePlayerAction(playerId: string, color: Color): GameState {
        if (!this.state.gameStarted) {
            return { ...this.state, error: 'Game has not started.' };
        }

        const currentPlayer = this.state.players[this.state.currentPlayerIndex];
        if (currentPlayer.id !== playerId) {
            return { ...this.state, error: 'It is not your turn.' };
        }

        const expectedColor = this.state.sequence[this.state.playerProgress];
        if (color !== expectedColor) {
            // Mistake: reset progress for this sequence, but keep the sequence
            this.state.playerProgress = 0;
            this.state.currentPlayerIndex = 0;
            this.state.message = `Wrong color! ${currentPlayer.id.substring(0,5)} made a mistake. Restarting sequence.`;
            return this.state;
        }

        // Correct move
        this.state.playerProgress++;
        this.state.currentPlayerIndex = (this.state.currentPlayerIndex + 1) % this.state.players.length;
        this.state.message = `Correct!`;

        // Check if sequence is complete
        if (this.state.playerProgress === this.state.sequence.length) {
            this.state.score++;
            this.state.message = `Sequence complete! New color added.`;
            this.generateNewSequence();
        }

        return this.state;
    }

    public getState(): GameState {
        return this.state;
    }
}

import { Server, Socket } from 'socket.io';
import { GameEngine } from './game/engine';
import { Color } from './game/types';

export const configureSocket = (io: Server) => {
    const gameEngine = new GameEngine();

    io.on('connection', (socket: Socket) => {
        console.log(`Player connected: ${socket.id}`);

        // Add player to the game
        const initialState = gameEngine.addPlayer(socket.id);
        io.emit('gameState', initialState);

        // Handle player actions
        socket.on('playerAction', (action: { color: Color }) => {
            const newState = gameEngine.handlePlayerAction(socket.id, action.color);
            io.emit('gameState', newState);
        });

        // Handle player disconnection
        socket.on('disconnect', () => {
            console.log(`Player disconnected: ${socket.id}`);
            const finalState = gameEngine.removePlayer(socket.id);
            io.emit('gameState', finalState);
        });
    });
};
import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import { configureSocket } from './socket';
import path from 'path';

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, '../public')));

// Setup the WebSocket server
configureSocket(io);

app.get('/api/hello', (req, res) => {
    const name = process.env.NAME || 'World';
    res.send(`Hello ${name}!`);
});

const port = parseInt(process.env.PORT || '3000');

server.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});

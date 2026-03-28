import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import path from 'path';
import { Message, User } from './types';

const app = express();
const server = createServer(app);
const io = new Server(server);

const PORT = Number(process.env.PORT) || 3000;

// Serve static files from the root directory
app.use(express.static(path.join(__dirname, '..')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'index.html'));
});

const users: Map<string, string> = new Map();

io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    socket.on('set username', (username: string) => {
        users.set(socket.id, username);
        console.log(`User ${socket.id} set username to ${username}`);
    });

    socket.on('chat message', (content: string) => {
        const username = users.get(socket.id) || 'Anonymous';
        const message: Message = {
            sender: { id: socket.id, username },
            content,
            timestamp: new Date(),
        };
        console.log('Message received:', message);
        io.emit('chat message', message);
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
        users.delete(socket.id);
    });
});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
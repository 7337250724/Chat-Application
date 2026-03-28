"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const http_1 = require("http");
const socket_io_1 = require("socket.io");
const path_1 = __importDefault(require("path"));
const app = (0, express_1.default)();
const server = (0, http_1.createServer)(app);
const io = new socket_io_1.Server(server);
const PORT = Number(process.env.PORT) || 3000;
// Serve static files from the root directory
app.use(express_1.default.static(path_1.default.join(__dirname, '..')));
app.get('/', (req, res) => {
    res.sendFile(path_1.default.join(__dirname, '..', 'index.html'));
});
const users = new Map();
io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);
    socket.on('set username', (username) => {
        users.set(socket.id, username);
        console.log(`User ${socket.id} set username to ${username}`);
    });
    socket.on('chat message', (content) => {
        const username = users.get(socket.id) || 'Anonymous';
        const message = {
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

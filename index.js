const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');
const cors = require('cors');

const authRoutes = require('./auth'); // ملف الـ API
const gameManager = require('./gameManager');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// مسارات الـ API
app.use('/api/auth', authRoutes);

// تشغيل اللعبة
gameManager.init(io);
io.on('connection', (socket) => {
    gameManager.handleConnection(socket);
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});
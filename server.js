require('dotenv').config();
const http = require('http');
const express = require('express');
const { Server } = require('socket.io');

const authRoutes = require('./src/routes/auth');
const notesRoutes = require('./src/routes/notes');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
  },
});

app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/notes', notesRoutes);

io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  socket.on('joinRoom', (room) => {
    socket.join(room);
    console.log(`${socket.id} joined room ${room}`);
  });

  socket.on('chatMessage', ({ room, username, message }) => {
    const targetRoom = room || 'general';
    console.log(`[${targetRoom}] ${username}: ${message}`);
    io.to(targetRoom).emit('chatMessage', { username, message });
  });

  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`[server] listening on http://localhost:${PORT}`);
});

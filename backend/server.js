require('dotenv').config({ path: __dirname + '/.env' });
const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');
const path = require('path');
const methodOverride = require('method-override');
const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

const PORT = process.env.PORT || 5000;

app.use(express.json());

// Middleware
app.use(cors({
  origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  credentials: true,
}));

const userRoutes = require('./routes/userRoutes');
const articleRoutes = require('./routes/articleRoutes');

app.use('/api/user', userRoutes);
app.use('/api/articles', articleRoutes);

app.use(express.static('./public'));
app.use(require('./routes/uploadRoute')); // optional

// =========================
// In-memory user tracking
// =========================
let users = [];

const addUser = (id, username, room) => {
  const user = { id, username, room };
  users.push(user);
  return user;
};

const removeUser = (id) => {
  const index = users.findIndex(user => user.id === id);
  if (index !== -1) return users.splice(index, 1)[0];
};

const getUser = (id) => users.find(user => user.id === id);
const getRoomUsers = (room) => users.filter(user => user.room === room);

// =========================
// Socket.io Events
// =========================
io.on('connection', (socket) => {
  console.log(`⚡ New connection: ${socket.id}`);

  socket.on('joinRoom', ({ username, room }) => {
    const user = addUser(socket.id, username, room);
    socket.join(room);

    // Welcome to current user
    socket.emit('message', {
      username: 'System',
      text: `Welcome to ${room}, ${username}!`,
      time: new Date().toLocaleTimeString(),
    });

    // Broadcast to others
    socket.broadcast.to(room).emit('message', {
      username: 'System',
      text: `${username} has joined the chat.`,
      time: new Date().toLocaleTimeString(),
    });

    // Send updated user list
    io.to(room).emit('roomUsers', {
      room,
      users: getRoomUsers(room),
    });
  });

  socket.on('chatMessage', (msg) => {
    const user = getUser(socket.id);
    if (user) {
      io.to(user.room).emit('message', {
        username: user.username,
        text: msg,
        time: new Date().toLocaleTimeString(),
      });
    }
  });

  socket.on('disconnect', () => {
    const user = removeUser(socket.id);
    if (user) {
      io.to(user.room).emit('message', {
        username: 'System',
        text: `${user.username} has left the chat.`,
        time: new Date().toLocaleTimeString(),
      });

      io.to(user.room).emit('roomUsers', {
        room: user.room,
        users: getRoomUsers(user.room),
      });
    }
  });
});

// Serve frontend (if in production)
if (process.env.NODE_ENV === 'production') {
  const frontendPath = path.join(__dirname, 'client', 'dist');
  app.use(express.static(frontendPath));

  app.get('*', (_, res) => {
    res.sendFile(path.join(frontendPath, 'index.html'));
  });
}

// Start server
server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

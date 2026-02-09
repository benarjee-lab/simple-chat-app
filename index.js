const express = require('express');
const app = express();
const http = require('http').Server(app);
const io = require('socket.io')(http);
const PORT = 3000;

// Serve the HTML file
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

// Logic for handling connections
io.on('connection', (socket) => {
  console.log('A user connected');

  // Listen for a "chat message" event from a user
  socket.on('chat message', (msg) => {
    // Send that message to EVERYONE connected
    io.emit('chat message', msg);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected');
  });
});

// This tells the app to use Render's port OR 3000 locally
const PORT = process.env.PORT || 3000;

http.listen(PORT, () => {
  console.log('Server is running...');
});

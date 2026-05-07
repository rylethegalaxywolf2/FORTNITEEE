const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*'
  }
});

const players = {};

io.on('connection', socket => {

  console.log('Player joined');

  players[socket.id] = {
    x: 0,
    y: 0,
    z: 0
  };

  socket.on('playerMove', data => {
    players[socket.id] = data;

    socket.broadcast.emit('playerMoved', {
      id: socket.id,
      position: data
    });
  });

  socket.on('disconnect', () => {
    delete players[socket.id];
  });
});

server.listen(3000, () => {
  console.log('Server running on port 3000');
});
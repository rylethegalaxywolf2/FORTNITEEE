export function initializeMultiplayer(player) {

  const socket = io('http://localhost:3000');

  socket.on('connect', () => {
    console.log('Connected to server');
  });

  setInterval(() => {

    socket.emit('playerMove', {
      x: player.mesh.position.x,
      y: player.mesh.position.y,
      z: player.mesh.position.z
    });

  }, 50);
}
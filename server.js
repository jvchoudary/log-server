const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const fs = require('fs');
const path = require('path');
const Tail = require('tail').Tail;

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const logFile = path.join(__dirname, '../../logs/emailblast-service/emailblast-service.out');

// Serve static frontend
app.use(express.static('public'));

// Send all logs when client connects
io.on('connection', (socket) => {
  fs.readFile(logFile, 'utf8', (err, data) => {
    if (!err) {
      const lines = data.split('\n').filter(line => line.trim() !== '');
      socket.emit('allLogs', lines);
    }
  });
});

// Tail logs and push new lines
const tail = new Tail(logFile);
tail.on("line", (line) => {
  io.emit("log", line);
});

server.listen(3000, () => {
  console.log("Log viewer running at http://localhost:3000");
});
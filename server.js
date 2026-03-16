const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const Tail = require('tail').Tail;
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public'));

const tail = new Tail(path.join(__dirname, '/home/tricon/logs/emailblast-service/emailblast-service.out'));

tail.on("line", (data) => {
  io.emit("log", data); // broadcast new log line
});

tail.on("error", (error) => {
  console.error("Tail error:", error);
});

server.listen(3000, () => {
  console.log("Dashboard running at http://localhost:3000");
});
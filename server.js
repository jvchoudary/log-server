const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const Tail = require('tail').Tail;
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public'));

const logFile = path.join(__dirname, '../../logs/emailblast-service/emailblast-service.out');

app.get('/logs/all', (req, res) => {
  fs.readFile(logFile, 'utf8', (err, data) => {
    if (err) return res.status(500).send('Error reading logs');
    res.type('text/plain').send(data);
  });
});

const tail = new Tail(path.join(__dirname, logFile);
tail.on("line", (data) => {
  io.emit("log", data); // broadcast new log line
});

tail.on("error", (error) => {
  console.error("Tail error:", error);
});

server.listen(3012, () => {
  console.log("Dashboard running at http://localhost:3012");
});
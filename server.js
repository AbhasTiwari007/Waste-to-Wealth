const express = require("express");
const http = require("http");
const path = require("path");
const { Server } = require("socket.io");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));
const server = http.createServer(app);
let latestLocation = null;

const io = new Server(server, {
  cors: { origin: "*" }
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  if (latestLocation) {
    socket.emit("latest-location", latestLocation);
  }

  socket.on("location", (data) => {
    latestLocation = data;
    console.log("Location received:", data.latitude, data.longitude);
    socket.broadcast.emit("location", data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on ${PORT}`);
});

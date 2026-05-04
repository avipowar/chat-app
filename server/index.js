import express from "express";
import http from "http";
import { Server } from "socket.io";

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const users = {}; // username -> socket.id

io.on("connection", (socket) => {
  console.log("User Connected:", socket.id);

  // register user
  socket.on("register", (username) => {
    users[username] = socket.id;
    console.log("Users:", users);
  });

  // private message
  socket.on("private_message", ({ message, toUser }) => {
    const toSocketId = users[toUser];

    if (toSocketId) {
      socket.to(toSocketId).emit("receive_private_message", message);
    } else {
      console.log("User not found");
    }
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);

    // remove user
    for (let user in users) {
      if (users[user] === socket.id) {
        delete users[user];
      }
    }
  });
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});
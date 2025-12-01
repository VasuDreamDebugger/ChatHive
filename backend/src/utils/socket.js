import { Server } from "socket.io";
import http from "http";
import express from "express";
import "dotenv/config";
import { socketAuthMiddleware } from "../middlewares/socketAuth-middleware.js";

const app = express();

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  },
});

io.use(socketAuthMiddleware);

export const getRecieverSocketId = (receiverId) => {
  return usersSocketMap[receiverId];
};

const usersSocketMap = {}; //{userId:socketId}

io.on("connection", (socket) => {
  console.log("A user connected", socket.userInfo.fullName);
  const userId = socket.userId;
  usersSocketMap[userId] = socket.id;

  io.emit("onlineUsers", Object.keys(usersSocketMap));
  socket.on("disconnect", () => {
    console.log("A user disconnected", socket.userInfo.fullName);
    delete usersSocketMap[userId];
    io.emit("onlineUsers", Object.keys(usersSocketMap));
  });
});

export { io, server, app };

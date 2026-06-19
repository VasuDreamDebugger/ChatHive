import express from "express";
import dotenv from "dotenv";
import path from "path";
import cors from "cors";
import cookieParser from "cookie-parser";
import fs from "fs";

import authRoutes from "./routes/auth-routes.js";
import messageRoutes from "./routes/message-routes.js";
import userRoutes from "./routes/user-routes.js";
import contactRoutes from "./routes/contact-routes.js";
import connectDatabase from "./database/db.js";
import { io, server, app } from "./utils/socket.js";

dotenv.config();

//Middlewares
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);

app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/users", userRoutes);
app.use("/api/contacts", contactRoutes);

//make ready for deployment
const __dirname = path.resolve();

if (process.env.NODE_ENV == "production") {
  const frontendDist = path.join(__dirname, "../frontend/dist");
  if (fs.existsSync(frontendDist)) {
    app.use(express.static(frontendDist));
    app.get("*", (_, res) => {
      res.sendFile(path.join(frontendDist, "index.html"));
    });
  } else {
    app.get("/", (_, res) => {
      res.json({ message: "ChatHive Backend is running (Separate API Mode)." });
    });
  }
}

const PORT = process.env.PORT || 4000;

server.listen(PORT, () => {
  console.log(`server running at port :${PORT}`);
  connectDatabase();
});

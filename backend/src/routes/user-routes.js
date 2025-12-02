import express from "express";
import { protectedRoute } from "../middlewares/auth-middleware.js";
import { searchUsers } from "../controllers/user-controller.js";

const router = express.Router();

router.get("/search", protectedRoute, searchUsers);

export default router;

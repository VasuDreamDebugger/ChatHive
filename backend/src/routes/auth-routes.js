import express from "express";
import {
  signUp,
  login,
  logout,
  updateProfile,
} from "../controllers/auth-controller.js";
import { protectedRoute } from "../middlewares/auth-middleware.js";
import { arcjetProtection } from "../middlewares/arcjet-middleware.js";

const router = express.Router();

// to add arcjet rate limiting projection to all routes
// router.use(arcjetProtection)

router.get("/arcjet", arcjetProtection, (_, res) => {
  res.send("Hello from vasu");
});

router.post("/signup", signUp);

router.post("/login", login);

router.get("/logout", logout);

router.put("/update-profile", protectedRoute, updateProfile);

router.get("/check", protectedRoute, (req, res) => {
  return res.status(200).json(req.userInfo);
});
export default router;

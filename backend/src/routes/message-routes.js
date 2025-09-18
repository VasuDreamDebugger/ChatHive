import express from "express";
import protectedRoute from "../middlewares/auth-middleware.js";

const router = express.Router();
router.use(protectedRoute);

router.get("/contacts", getAllContacts);
router.get("/chats", getChatPartners);
router.get("/:id", getMessagesByUserId);
router.post("/send/:id", sendMessage);

export default router;

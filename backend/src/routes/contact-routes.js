import express from "express";
import { protectedRoute } from "../middlewares/auth-middleware.js";
import {
  sendContactRequest,
  respondToRequest,
  getAcceptedContacts,
  getPendingRequests,
  getSentRequests,
} from "../controllers/contact-controller.js";

const router = express.Router();

// All routes require authentication
router.use(protectedRoute);

router.post("/request", sendContactRequest);
router.post("/respond", respondToRequest);
router.get("/", getAcceptedContacts);
router.get("/pending", getPendingRequests);
router.get("/sent", getSentRequests);

export default router;

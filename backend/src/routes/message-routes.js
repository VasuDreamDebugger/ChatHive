import express from "express";

const router = express.Router();

router.get("/send", (req, res) => {
  res.send("sender page");
});

router.get("/receiver", (req, res) => {
  res.send("receiver page");
});

export default router;

import express from "express";
import Source from "../models/Source.js";

const router = express.Router();

// GET
router.get("/", async (req, res) => {
  const sources = await Source.find({ isActive: true })
    .select("name slug log url")
    .sort("name");

  res.json({ sources });
});

export default router;

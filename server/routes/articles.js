import express from "express";
import Article from "../models/Article.js";
import Source from "../models/Source.js";

import { CATEGORIES } from "../models/Article.js";

const router = express.Router();

// GET
router.get("/", async (req, res) => {
  const page = Math.max(parseInt(req.query.page) || 1, 1);
  const limit = Math.min(parseInt(req.query.limit) || 20, 50);
  const { category, source } = req.query;

  const filter = {};

  if (category && CATEGORIES.includes(category)) {
    filter.category = category;
  }

  if (source) {
    const sourceDoc = await Source.findOne({ slug: source });
    if (!sourceDoc) {
      return res.status(404).json({ message: "Source not found" });
    }

    filter.source = sourceDoc._id;
  }

  const [articles, total] = await Promise.all([
    Article.find(filter)
      .sort({ publishedAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .populate("source", "name slug logo"),
    Article.countDocuments(filter),
  ]);

  res.json({
    articles,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  });
});

// GET
router.get("/search", async (req, res) => {
  const { q } = req.query;
  if (!q || q.trim().length < 2) {
    return res
      .status(400)
      .json({ message: "Query must be at least 2 characters" });
  }

  const articles = await Article.find(
    { $text: { $search: q } },
    { score: { $meta: "textScore" } },
  )
    .sort({ score: { $meta: "textScore" } })
    .limit(30)
    .populate("source", "name slug logo");

  res.json({ articles });
});

export default router;

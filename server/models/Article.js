import mongoose from "mongoose";

const CATEGORIES = [
  "general",
  "politics",
  "economy",
  "sports",
  "technology",
  "world",
  "culture",
  "health",
];

const articleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    excpert: {
      type: String,
      default: "",
      maxLength: 500,
    },
    url: {
      type: String,
      required: true,
      unique: true,
    },
    imageUrl: {
      type: String,
      default: "",
    },
    source: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Source",
      required: true,
    },
    category: {
      type: String,
      enum: CATEGORIES,
      default: "general",
      index: true,
    },
    publishedAt: {
      type: Date,
      required: true,
      index: true,
    },
    fetchedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
);

articleSchema.index({ category: 1, publishedAt: -1 });

articleSchema.index({ title: "text", excerpt: "text" });

export { CATEGORIES };
export default mongoose.model("Article", articleSchema);

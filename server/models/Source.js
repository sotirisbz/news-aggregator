import mongoose from "mongoose";

const sourceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    url: {
      type: String,
      required: true,
    },
    feedUrl: {
      type: String,
      required: true,
    },
    logo: {
      type: String,
      default: "",
    },
    defaultCategory: {
      type: String,
      default: "general",
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    lastFetchedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true },
);

export default mongoose.Model("Source", sourceSchema);

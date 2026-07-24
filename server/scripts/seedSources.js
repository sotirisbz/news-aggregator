import mongoose from "mongoose";
import Source from "../models/Source.js";

const sources = [
  {
    name: "Πρώτο Θέμα",
    slug: "protothema",
    url: "https://www.protothema.gr",
    feedUrl: "https://www.protothema.gr/rss",
    defaultCategory: "general",
  },
  {
    name: "Ναυτεμπορική",
    slug: "naftemporiki",
    url: "https://www.naftemporiki.gr",
    feedUrl: "https://www.naftemporiki.gr/feed/",
    defaultCategory: "economy",
  },
  {
    name: "in.gr",
    slug: "in-gr",
    url: "https://www.in.gr",
    feedUrl: "https://www.in.gr/feed/",
    defaultCategory: "general",
  },
  {
    name: "ΣΚΑΪ",
    slug: "skai",
    url: "https://www.skai.gr",
    feedUrl: "https://www.skai.gr/rss.xml",
    defaultCategory: "general",
  },
  {
    name: "Το Βήμα",
    slug: "tovima",
    url: "https://www.tovima.gr",
    feedUrl: "https://www.tovima.gr/feed",
    defaultCategory: "general",
  },
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  for (const s of sources) {
    await Source.updateOne({ slug: s.slug }, { $set: s }, { upsert: true });
    console.log(`✅ ${s.name}`);
  }

  await mongoose.disconnect();
  console.log("Done.");
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});

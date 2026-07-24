import Parser from "rss-parser";
import Article, { CATEGORIES } from "../models/Article.js";
import Source from "../models/Source.js";

const parser = new Parser({
  timeout: 15000,
  headers: {
    "User-Agent": "NewsAggregatorBot/1.0 (personla project)",
  },
  customFields: {
    item: [
      ["media:content", "mediaContent"],
      ["media:thumbnail", "mediaThumbnail"],
      ["enclosure", "enclosure"],
    ],
  },
});

const CATGORY_MAP = {
  πολιτικη: "politics",
  πολιτική: "politics",
  politics: "politics",
  οικονομια: "economy",
  οικονομία: "economy",
  economy: "economy",
  business: "economy",
  αθλητικα: "sports",
  αθλητικά: "sports",
  sports: "sports",
  τεχνολογια: "technology",
  τεχνολογία: "technology",
  technology: "technology",
  κοσμος: "world",
  κόσμος: "world",
  world: "world",
  διεθνη: "world",
  διεθνή: "world",
  πολιτισμος: "culture",
  πολιτισμός: "culture",
  culture: "culture",
  υγεια: "health",
  υγεία: "health",
  health: "health",
};

function mapCategory(item, fallback) {
  const raw = Array.isArray(item.categories)
    ? item.categories[0]
    : item.categories;
  if (!raw) return fallback;
  const key = String(typeof raw === "object" ? (raw._ ?? "") : raw)
    .trim()
    .toLowerCase();
  return CATGORY_MAP[key] || fallback;
}

function extractImage(item) {
  if (item.enclosure?.url) return item.enclosure.url;
  if (item.mediaContent?.$?.url) return item.mediaContent.$.url;
  if (item.mediaThumbnail?.$?.url) return item.mediaThumbnail.$.url;

  const match = item.content?.match(/<img[^>]+src=["']([^"']+)["']/i);
  return match ? match[1] : "";
}

function cleanExcerpt(item) {
  const raw = item.contentSnippet || item.summary || item.content || "";
  return raw
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, "")
    .trim()
    .slice(0, 500);
}

export async function fetchSource(source) {
  const feed = await parser.parseURL(source.feedUrl);

  const ops = feed.items
    .filter((item) => item.link && item.title)
    .map((item) => {
      const publishedAt = item.isoDate ? new Date(item.isoDate) : new Date();

      return {
        updateOne: {
          filter: { url: item.link },
          update: {
            $set: {
              title: item.title.trim(),
              excerpt: cleanExcerpt(item),
              imageUrl: extractImage(item),
              category: mapCategory(item, source.defaultCategory),
              publishedAt,
            },
            $setOnInsert: {
              url: item.link,
              source: source._id,
              fetchedAt: new Date(),
            },
          },
          upsert: true,
        },
      };
    });

  if (ops.length === 0) return { source: source.name, upserted: 0, matched: 0 };

  const result = await Article.bulkWrite(ops, { ordered: false });

  await Source.findByIdAndUpdate(source._id, { lastFetchedAt: new Date() });

  return {
    source: source.name,
    upserted: result.upsertedCount,
    matched: result.matchedCount,
  };
}

export async function fetchAllSources() {
  const sources = await Source.find({ isActive: true });
  console.log(`Fetching ${sources.length} sourses...`);

  const results = await Promise.allSettled(sources.map(fetchSource));

  results.forEach((r, i) => {
    if (r.status === "fulfilled") {
      console.log(
        `	✅ ${r.value.source}: ${r.value.upserted} new, ${r.value.matched} existing`,
      );
    } else {
      console.log(`  ❌ ${sources[i].name}: ${r.reason.message}`);
    }
  });
}

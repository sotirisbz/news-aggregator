import mongoose from "mongoose";
import { fetchAllSources } from "../services/rssService.js";

await mongoose.connect(process.env.MONGO_URI);
await fetchAllSources();
await mongoose.disconnect();

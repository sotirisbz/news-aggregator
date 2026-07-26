import { useParams } from "react-router";
import { useArticles } from "../hooks/useArticles.js";
import { useState } from "react";
import CategoryNav from "../components/CategoryNav.jsx";
import SourceFilter from "../components/SourceFilter.jsx";
import ArticleGrid from "../components/ArticleGrid.jsx";

export default function HomePage() {
  const { category } = useParams();
  const [source, setSource] = useState("");
  const query = useArticles({ category, source: source || undefined });

  return (
    <main className="mx-auto max-w-7xl px-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <CategoryNav />
        <SourceFilter value={source} onChange={setSource} />
      </div>
      <ArticleGrid query={query} />
    </main>
  );
}

import { useSearchParams } from "react-router";
import { useSearch } from "../hooks/useArticles.js";
import ArticleCard from "../components/ArticleCard";

export default function SearchPage() {
  const [params] = useSearchParams();
  const q = params.get("q") ?? "";
  const { data, isPending, isError } = useSearch(q);

  return (
    <main className="mx-auto max-w-7xl px-4 py-6">
      <h1 className="mg-4 text-lg font-semibold">Αποτελέσματα για "{q}"</h1>
      {isPending && <p className="text-gray-500">Αναζήτηση...</p>}
      {isError && <p className="text-red-600">Σφάλμα αναζήτησης...</p>}
      {data && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {data.articles.map((a) => (
            <ArticleCard key={a._id} article={a} />
          ))}
        </div>
      )}
    </main>
  );
}

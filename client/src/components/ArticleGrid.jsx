import ArticleCard from "./ArticleCard.jsx";

export default function ArticleGrid({ query }) {
  const {
    data,
    isPending,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = query;

  if (isPending)
    return <p className="py-10 text-center text-gray-500">Φόρτωνει...</p>;
  if (isError)
    return (
      <p className="py-10 text-center text-red-600">
        Κάτι πήγε στραβά. Δοκίμασε ξανά.
      </p>
    );

  const articles = data.pages.flatMap((p) => p.articles);

  if (articles.length === 0)
    return (
      <p className="py-10 text-center text-gray-500">Δεν βρέθηκαν άρθρα.</p>
    );

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {articles.map((a) => (
          <ArticleCard key={a._id} article={a} />
        ))}
      </div>

      {hasNextPage && (
        <div className="flex justify-center py-8">
          <button
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className="rounded-lg bg-blue-700 px-6 py-2 text-white hover:bg-blue-800 disabled:opacity-50"
          >
            {isFetchingNextPage ? "Φορτώνει..." : "Περισσότερα..."}
          </button>
        </div>
      )}
    </>
  );
}

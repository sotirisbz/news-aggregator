export default function ArticleCard({ article }) {
  const published = new Date(article.publishedAt).toLocaleString("el-GR", {
    dateStyle: "short",
    timeStyle: "short",
  });

  return (
    <a
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col rounded-xl border border-gray-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow"
    >
      {article.imageUrl && (
        <img
          src={article.imageUrl}
          alt=""
          loading="lazy"
          className="h-44 w-full object-cover"
          onError={(e) => (e.currentTarget.style.display = "none")}
        />
      )}
      <div className="flex flex-col gap-2 p-4">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span className="font-semibold text-blue-700">
            {article.source?.name}
          </span>
          <span>-</span>
          <time>{published}</time>
        </div>
        <h2 className="font-semibold leading-snug line-clamp-3">
          {article.title}
        </h2>
        {article.excerpt && (
          <p className="text-sm text-gray-600 line-clamp-2">
            {article.excerpt}
          </p>
        )}
      </div>
    </a>
  );
}

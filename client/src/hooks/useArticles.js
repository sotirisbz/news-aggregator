import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import {
  fetchArticles,
  searchArticles,
  fetchSources,
} from "../api/articles.js";

export function useArticles({ category, source }) {
  return useInfiniteQuery({
    queryKey: [
      "articles",
      { category: category ?? null, source: source ?? null },
    ],
    queryFn: ({ pageParam }) =>
      fetchArticles({ category, source, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.pagination;
      return page < totalPages ? page + 1 : undefined;
    },
  });
}

export function useSearch(q) {
  return useQuery({
    queryKey: ["search", q],
    queryFn: () => searchArticles(q),
    enabled: q.trim().length >= 2,
  });
}

export function useSources() {
  return useQuery({
    queryKey: ["sources"],
    queryFn: fetchSources,
    staleTime: Infinity,
  });
}

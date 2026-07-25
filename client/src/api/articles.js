async function get(path) {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`API error ${res.status}`);
  return res.json();
}

export function fetchArticles({ category, source, page = 1, limit = 20 }) {
  const params = new URLSearchParams({ page, limit });
  if (category) params.set("category", category);
  if (source) params.set("source", source);
  return get(`/api/articles?${params}`);
}

export function searchArticles(q) {
  return get(`/api/articles/search?q=${encodeURIComponent(q)}`);
}

export function fetchSources() {
  return get("/api/sources");
}

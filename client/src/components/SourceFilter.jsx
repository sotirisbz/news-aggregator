import { useSources } from "../hooks/useArticles.js";

export default function SourceFilter({ value, onChange }) {
  const { data } = useSources();

  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm"
    >
      <option value="">Όλες οι πηγές</option>
      {data?.sources.map((s) => (
        <option key={s.slug} value={s.slug}>
          {s.name}
        </option>
      ))}
    </select>
  );
}

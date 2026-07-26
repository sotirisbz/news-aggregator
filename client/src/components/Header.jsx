import { useState } from "react";
import { useNavigate, Link } from "react-router";

export default function Header() {
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    if (q.trim().length >= 2)
      navigate(`/search?q=${encodeURIComponent(q.trim())}`);
  };

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="text-xl font-bold text-blue-700">
          Τα νέα μου
        </Link>

        <form onSubmit={submit} className="flex-1 max-w-md">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Αναζήτηση..."
            className="w-full rounded-full border border-gray-300 px-4 py-1.5 text-sm"
          />
        </form>
      </div>
    </header>
  );
}

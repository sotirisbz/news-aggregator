import { NavLink } from "react-router";

const CATEGORIES = [
  { slug: "", label: "Όλα" },
  { slug: "politics", label: "Πολιτική" },
  { slug: "economy", label: "Οικονομία" },
  { slug: "sports", label: "Αθλητικά" },
  { slug: "technology", label: "Τεχνολογία" },
  { slug: "world", label: "Κόσμος" },
  { slug: "culture", label: "Πολιτισμός" },
  { slug: "Health", label: "Υγεία" },
];

export default function CategoryNav() {
  return (
    <nav className="flex gap-1 overflow-x-auto py-2">
      {CATEGORIES.map((c) => (
        <NavLink
          key={c.slug}
          to={c.slug ? `/category/${c.slug}` : "/"}
          end
          className={({ isActive }) =>
            `whitespace-nowrap rounded-full px-4 py-1.5 text-sm transition-colors ${
              isActive
                ? "bg-blue-700 text-white"
                : "text-gray-700 hover:bg-gray-100"
            }`
          }
        >
          {c.label}
        </NavLink>
      ))}
    </nav>
  );
}

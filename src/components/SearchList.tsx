import { useState } from "react";
import useDebounce from "../hooks/useDebounce";

export interface SearchItem {
  id: number;
  name: string;
  category: string;
}

export const ITEMS: SearchItem[] = [
  { id: 1, name: "React", category: "Frontend" },
  { id: 2, name: "TypeScript", category: "Language" },
  { id: 3, name: "Tailwind CSS", category: "Styling" },
  { id: 4, name: "Next.js", category: "Framework" },
  { id: 5, name: "Node.js", category: "Backend" },
  { id: 6, name: "PostgreSQL", category: "Database" },
  { id: 7, name: "Docker", category: "DevOps" },
  { id: 8, name: "GraphQL", category: "API" },
  { id: 9, name: "Vite", category: "Build Tool" },
  { id: 10, name: "Redux Toolkit", category: "State Management" },
];

export function SearchList() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 500);
  const term = debouncedQuery.trim().toLocaleLowerCase();

  const filteredItems = ITEMS.filter(
    (item) =>
      item.name.toLocaleLowerCase().includes(term) ||
      item.category.toLocaleLowerCase().includes(term),
  );

  return (
    <div className="mx-auto max-w-md space-y-3 p-4">
      <input
        className="w-full rounded border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search by name or category"
        placeholder="Search by name or category..."
      />

      {query !== debouncedQuery && (
        <p className="text-sm text-gray-500">Searching....</p>
      )}

      <ul className="divide-y divide-gray-200 rounded border border-gray-200">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <li key={item.id} className="flex justify-between px-3 py-2">
              <span className="font-medium">{item.name}</span>
              <span className="text-sm text-gray-500">{item.category}</span>
            </li>
          ))
        ) : (
          <li className="px-3 py-2 text-sm text-gray-500">No results found</li>
        )}
      </ul>
    </div>
  );
}

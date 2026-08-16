import { useEffect, useState } from "react";
import "./ProductFilters.css";

export default function ProductFilters({
  sortKey,
  category,
  search,
  categories,
  onChange,
}) {
  const [searchInput, setSearchInput] = useState(search);

  // Debounce search so we do not hit the API on every keystroke
  useEffect(() => {
    const timer = setTimeout(() => {
      const next = searchInput.trim();
      if (next !== search) {
        onChange({ search: next });
      }
    }, 300);
    return () => clearTimeout(timer);
    // onChange is stable (useCallback in parent); omit to avoid extra timers
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchInput, search]);

  return (
    <div className="filters">
      <label>
        Sort
        <select
          value={sortKey}
          onChange={(event) => onChange({ sortKey: event.target.value })}
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="name-asc">Name: A-Z</option>
        </select>
      </label>

      <label>
        Category
        <select
          value={category}
          onChange={(event) => onChange({ category: event.target.value })}
        >
          <option value="">All categories</option>
          {categories.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </label>

      <label>
        Search
        <input
          type="search"
          placeholder="Filter by name…"
          value={searchInput}
          onChange={(event) => setSearchInput(event.target.value)}
        />
      </label>
    </div>
  );
}

import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchCategories, fetchProducts } from "../api";
import Pagination from "../components/Pagination";
import ProductCard from "../components/ProductCard";
import ProductFilters from "../components/ProductFilters";

const SORT_OPTIONS = {
  newest: { sort: "createdAt", order: "desc" },
  oldest: { sort: "createdAt", order: "asc" },
  "price-asc": { sort: "price", order: "asc" },
  "price-desc": { sort: "price", order: "desc" },
  "name-asc": { sort: "name", order: "asc" },
};

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [metadata, setMetadata] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [categories, setCategories] = useState([]);
  const [sortKey, setSortKey] = useState("newest");
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");

  // Load category options once for the filter dropdown
  useEffect(() => {
    fetchCategories()
      .then((result) => setCategories(result.data || []))
      .catch(() => setCategories([]));
  }, []);

  // Refetch whenever page, sort, category, or search changes
  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError("");
      try {
        const { sort, order } = SORT_OPTIONS[sortKey];
        const result = await fetchProducts({
          page,
          limit: 10,
          sort,
          order,
          category: category || undefined,
          search: search || undefined,
        });
        if (!cancelled) {
          setProducts(result.data);
          setMetadata(result.metadata);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Something went wrong");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [page, sortKey, category, search]);

  // Any filter/sort change resets back to page 1 so metadata stays correct
  const handleFilterChange = useCallback(
    ({ sortKey: nextSort, category: nextCategory, search: nextSearch }) => {
      if (nextSort !== undefined) setSortKey(nextSort);
      if (nextCategory !== undefined) setCategory(nextCategory);
      if (nextSearch !== undefined) setSearch(nextSearch);
      setPage(1);
    },
    []
  );

  return (
    <section className="page">
      <header className="page-header">
        <div>
          <h1>Products</h1>
          <p>Paginated list with Previous / Next and page numbers.</p>
        </div>
        <Link className="nav-link" to="/products/scroll">
          Try infinite scroll →
        </Link>
      </header>

      <ProductFilters
        sortKey={sortKey}
        category={category}
        search={search}
        categories={categories}
        onChange={handleFilterChange}
      />

      {loading ? <p className="status">Loading products…</p> : null}
      {error ? <p className="status error">{error}</p> : null}

      {!loading && !error ? (
        <>
          <div className="product-list">
            {products.length === 0 ? (
              <p className="status">No products found for this page or filter.</p>
            ) : (
              products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            )}
          </div>

          <Pagination
            page={metadata.page}
            totalPages={metadata.totalPages}
            total={metadata.total}
            limit={metadata.limit}
            onPageChange={setPage}
          />
        </>
      ) : null}
    </section>
  );
}

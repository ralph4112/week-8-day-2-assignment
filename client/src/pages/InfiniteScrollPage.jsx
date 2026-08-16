import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { fetchProducts } from "../api";
import ProductCard from "../components/ProductCard";

export default function InfiniteScrollPage() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [error, setError] = useState("");
  const sentinelRef = useRef(null);
  // Tracks in-flight fetch so IntersectionObserver cannot fire duplicates
  const loadingRef = useRef(false);

  const loadPage = useCallback(async (pageToLoad, { append }) => {
    if (loadingRef.current) return;
    loadingRef.current = true;
    setLoading(true);
    setError("");

    try {
      const result = await fetchProducts({ page: pageToLoad, limit: 10 });
      setProducts((prev) => (append ? [...prev, ...result.data] : result.data));
      setHasMore(result.metadata.hasNext);
      setPage(pageToLoad);
    } catch (err) {
      setError(err.message || "Failed to load products");
    } finally {
      loadingRef.current = false;
      setLoading(false);
      setInitialLoading(false);
    }
  }, []);

  // First page on mount
  useEffect(() => {
    loadPage(1, { append: false });
  }, [loadPage]);

  // Watch the bottom sentinel; when it enters the viewport, fetch the next page
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loadingRef.current) {
          loadPage(page + 1, { append: true });
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, page, loadPage]);

  return (
    <section className="page">
      <header className="page-header">
        <div>
          <h1>Infinite Scroll</h1>
          <p>Products append as you scroll — powered by IntersectionObserver.</p>
        </div>
        <Link className="nav-link" to="/">
          ← Back to pagination
        </Link>
      </header>

      {initialLoading ? <p className="status">Loading products…</p> : null}
      {error ? <p className="status error">{error}</p> : null}

      <div className="product-list">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Invisible target the observer watches to know when to load more */}
      <div ref={sentinelRef} className="scroll-sentinel" aria-hidden="true" />

      {loading && !initialLoading ? (
        <p className="status">Loading more…</p>
      ) : null}

      {!hasMore && !initialLoading && !error ? (
        <p className="status end">You have reached the end.</p>
      ) : null}
    </section>
  );
}

import "./Pagination.css";

// Builds up to 5 page numbers centered on the current page (clamped at edges)
function getVisiblePages(page, totalPages) {
  if (totalPages <= 0) return [];

  let start = Math.max(1, page - 2);
  let end = Math.min(totalPages, start + 4);

  if (end - start + 1 < 5) {
    start = Math.max(1, end - 4);
  }

  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

export default function Pagination({
  page,
  totalPages,
  total,
  limit,
  onPageChange,
}) {
  const pages = getVisiblePages(page, totalPages);
  const showing = total === 0 ? 0 : Math.min(limit, Math.max(0, total - (page - 1) * limit));

  return (
    <div className="pagination">
      <p className="pagination-status">
        Page {totalPages === 0 ? 0 : page} of {totalPages} · Showing {showing} of{" "}
        {total} total products
      </p>

      <div className="pagination-controls">
        <button
          type="button"
          disabled={page <= 1 || totalPages === 0}
          onClick={() => onPageChange(page - 1)}
        >
          Previous
        </button>

        {pages.map((pageNumber) => (
          <button
            key={pageNumber}
            type="button"
            className={pageNumber === page ? "page-btn active" : "page-btn"}
            onClick={() => onPageChange(pageNumber)}
          >
            {pageNumber}
          </button>
        ))}

        <button
          type="button"
          disabled={page >= totalPages || totalPages === 0}
          onClick={() => onPageChange(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

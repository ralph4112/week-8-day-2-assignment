const API_BASE = import.meta.env.VITE_API_URL || "";

// Fetches one page of products with optional sort/filter/search query params
export async function fetchProducts({
  page = 1,
  limit = 10,
  sort,
  order,
  category,
  search,
} = {}) {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  if (sort) params.set("sort", sort);
  if (order) params.set("order", order);
  if (category) params.set("category", category);
  if (search) params.set("search", search);

  const response = await fetch(`${API_BASE}/api/products?${params}`);
  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }
  return response.json();
}

// Loads distinct category names for the filter dropdown
export async function fetchCategories() {
  const response = await fetch(`${API_BASE}/api/categories`);
  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }
  return response.json();
}

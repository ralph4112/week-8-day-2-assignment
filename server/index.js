require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { PrismaClient } = require("@prisma/client");

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
  })
);
app.use(express.json());

// Maps ?sort=&order= query values to a Prisma orderBy object
function buildOrderBy(sort, order) {
  const direction = order === "asc" ? "asc" : "desc";
  const allowed = ["createdAt", "price", "name"];
  const field = allowed.includes(sort) ? sort : "createdAt";
  // Default newest-first when sort is omitted; id breaks ties for stable pages
  if (!sort) {
    return [{ createdAt: "desc" }, { id: "desc" }];
  }
  return [{ [field]: direction }, { id: "desc" }];
}

// Builds Prisma where filters from category and search query params
function buildWhere({ category, search }) {
  const where = {};
  if (category) {
    where.category = category;
  }
  if (search) {
    where.name = { contains: search };
  }
  return where;
}

// GET /api/products — server-side pagination with optional sort/filter/search
app.get("/api/products", async (req, res) => {
  try {
    const { sort, order, category, search } = req.query;
    // Parse query numbers carefully so page=0 is rejected (not treated as falsy → 1)
    const page =
      req.query.page === undefined || req.query.page === ""
        ? 1
        : Number.parseInt(req.query.page, 10);
    const limit =
      req.query.limit === undefined || req.query.limit === ""
        ? 10
        : Number.parseInt(req.query.limit, 10);

    if (!Number.isFinite(page) || page < 1) {
      return res.status(400).json({ error: "page must be at least 1" });
    }
    if (!Number.isFinite(limit) || limit < 1 || limit > 100) {
      return res.status(400).json({ error: "limit must be between 1 and 100" });
    }

    const skip = (page - 1) * limit;
    const where = buildWhere({ category, search });
    const orderBy = buildOrderBy(sort, order);

    // Run page query and filtered count together for better performance
    const [data, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip,
        take: limit,
        orderBy,
      }),
      prisma.product.count({ where }),
    ]);

    const totalPages = total === 0 ? 0 : Math.ceil(total / limit);

    res.json({
      data,
      metadata: {
        page,
        limit,
        total,
        totalPages,
        hasNext: totalPages > 0 && page < totalPages,
        hasPrev: page > 1 && totalPages > 0,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

// Distinct categories for the filter dropdown on the frontend
app.get("/api/categories", async (_req, res) => {
  try {
    const rows = await prisma.product.findMany({
      select: { category: true },
      distinct: ["category"],
      orderBy: { category: "asc" },
    });
    res.json({ data: rows.map((row) => row.category) });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch categories" });
  }
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

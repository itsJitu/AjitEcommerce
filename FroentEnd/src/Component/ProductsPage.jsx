import React from "react";
import { Link, useSearchParams } from "react-router-dom";

const PRODUCTS = [
  {
    slug: "floral-midi-dress",
    name: "Floral Midi Dress",
    price: 1999,
    image: "https://via.placeholder.com/600x800?text=Floral+Midi+Dress",
    category: "dresses",
    colors: ["red", "blue"],
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    slug: "linen-white-shirt",
    name: "Linen White Shirt",
    price: 1499,
    image: "https://via.placeholder.com/600x800?text=Linen+White+Shirt",
    category: "tops",
    colors: ["white"],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    slug: "pleated-maxi-skirt",
    name: "Pleated Maxi Skirt",
    price: 1799,
    image: "https://via.placeholder.com/600x800?text=Pleated+Maxi+Skirt",
    category: "bottoms",
    colors: ["black", "pink"],
    sizes: ["S", "M", "L"],
  },
  {
    slug: "silk-saree-emerald",
    name: "Silk Saree - Emerald",
    price: 2999,
    image: "https://via.placeholder.com/600x800?text=Silk+Saree",
    category: "sarees",
    colors: ["green"],
    sizes: ["Free"],
  },
  {
    slug: "cotton-kurti-rose",
    name: "Cotton Kurti - Rose",
    price: 1299,
    image: "https://via.placeholder.com/600x800?text=Cotton+Kurti",
    category: "kurtis",
    colors: ["rose", "beige"],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    slug: "co-ord-ethnic-set",
    name: "Co-ord Ethnic Set",
    price: 2499,
    image: "https://via.placeholder.com/600x800?text=Ethnic+Set",
    category: "ethnic",
    colors: ["maroon"],
    sizes: ["XS", "S", "M", "L"],
  },
];

const formatPrice = (n) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(n);

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") || "all";
  const q = searchParams.get("q") || "";

  const categories = ["all", ...Array.from(new Set(PRODUCTS.map((p) => p.category)))];

  const filtered = PRODUCTS.filter((p) => {
    const byCategory = category === "all" || p.category === category;
    const byQuery =
      !q ||
      p.name.toLowerCase().includes(q.toLowerCase()) ||
      p.slug.toLowerCase().includes(q.toLowerCase());
    return byCategory && byQuery;
  });

  function updateParam(key, value) {
    const next = new URLSearchParams(searchParams);
    if (value && value !== "all") next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  }

  return (
    <div>
      <h1>Products</h1>

      {/* Filters */}
      <div style={{ display: "flex", gap: 12, margin: "12px 0 20px" }}>
        <select
          value={category}
          onChange={(e) => updateParam("category", e.target.value)}
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c[0].toUpperCase() + c.slice(1)}
            </option>
          ))}
        </select>

        <input
          type="search"
          placeholder="Search products…"
          defaultValue={q}
          onChange={(e) => updateParam("q", e.target.value)}
          style={{ flex: 1, padding: "8px 10px" }}
        />
      </div>

      {/* Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 16,
        }}
      >
        {filtered.map((p) => (
          <Link
            key={p.slug}
            to={`/products/${p.slug}`}
            style={{
              textDecoration: "none",
              color: "inherit",
              border: "1px solid #eee",
              borderRadius: 8,
              overflow: "hidden",
            }}
          >
            <img
              src={p.image}
              alt={p.name}
              style={{ width: "100%", height: 240, objectFit: "cover" }}
              loading="lazy"
            />
            <div style={{ padding: 12 }}>
              <div style={{ fontWeight: 600 }}>{p.name}</div>
              <div style={{ color: "#d62828", fontWeight: 600 }}>
                {formatPrice(p.price)}
              </div>
              <div style={{ fontSize: 12, opacity: 0.7, marginTop: 4 }}>
                {p.category}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <p style={{ marginTop: 20 }}>No products found. Try a different search.</p>
      )}
    </div>
  );
}
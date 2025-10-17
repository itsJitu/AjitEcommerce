import React, { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";

const PRODUCTS = [
  {
    slug: "floral-midi-dress",
    name: "Floral Midi Dress",
    price: 1999,
    image: "https://via.placeholder.com/800x1000?text=Floral+Midi+Dress",
    category: "dresses",
    colors: ["red", "blue"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "Lightweight floral dress perfect for summer outings.",
  },
  {
    slug: "linen-white-shirt",
    name: "Linen White Shirt",
    price: 1499,
    image: "https://via.placeholder.com/800x1000?text=Linen+White+Shirt",
    category: "tops",
    colors: ["white"],
    sizes: ["S", "M", "L", "XL"],
    description: "Breathable linen shirt for everyday comfort.",
  },
  {
    slug: "pleated-maxi-skirt",
    name: "Pleated Maxi Skirt",
    price: 1799,
    image: "https://via.placeholder.com/800x1000?text=Pleated+Maxi+Skirt",
    category: "bottoms",
    colors: ["black", "pink"],
    sizes: ["S", "M", "L"],
    description: "Flowy pleated skirt that elevates your look.",
  },
  {
    slug: "silk-saree-emerald",
    name: "Silk Saree - Emerald",
    price: 2999,
    image: "https://via.placeholder.com/800x1000?text=Silk+Saree",
    category: "sarees",
    colors: ["green"],
    sizes: ["Free"],
    description: "Rich silk saree for festive occasions.",
  },
  {
    slug: "cotton-kurti-rose",
    name: "Cotton Kurti - Rose",
    price: 1299,
    image: "https://via.placeholder.com/800x1000?text=Cotton+Kurti",
    category: "kurtis",
    colors: ["rose", "beige"],
    sizes: ["S", "M", "L", "XL"],
    description: "Soft cotton kurti with elegant embroidery.",
  },
  {
    slug: "co-ord-ethnic-set",
    name: "Co-ord Ethnic Set",
    price: 2499,
    image: "https://via.placeholder.com/800x1000?text=Ethnic+Set",
    category: "ethnic",
    colors: ["maroon"],
    sizes: ["XS", "S", "M", "L"],
    description: "Matching co‑ord set for a polished ethnic look.",
  },
];

const formatPrice = (n) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(n);

export default function ProductPage() {
  const { slug } = useParams();
  const product = useMemo(() => PRODUCTS.find((p) => p.slug === slug), [slug]);

  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || "");
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || "");
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <div>
        <p>Product not found.</p>
        <Link to="/products">Back to products</Link>
      </div>
    );
  }

  function addToCart() {
    // Replace with your cart context/store later
    alert(
      `Added to cart:\n${product.name}\nColor: ${selectedColor}\nSize: ${selectedSize}\nQty: ${qty}`
    );
  }

  return (
    <div>
      <Link to={`/products?category=${product.category}`}>&larr; Back to {product.category}</Link>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 24,
          marginTop: 16,
        }}
      >
        {/* Image */}
        <div>
          <img
            src={product.image}
            alt={product.name}
            style={{ width: "100%", borderRadius: 8 }}
          />
        </div>

        {/* Details */}
        <div>
          <h1 style={{ margin: "0 0 6px" }}>{product.name}</h1>
          <div style={{ color: "#d62828", fontWeight: 700, marginBottom: 12 }}>
            {formatPrice(product.price)}
          </div>
          <p style={{ opacity: 0.85 }}>{product.description}</p>

          {/* Color */}
          <div style={{ marginTop: 16 }}>
            <label style={{ display: "block", marginBottom: 6 }}>Color</label>
            <select
              value={selectedColor}
              onChange={(e) => setSelectedColor(e.target.value)}
            >
              {product.colors.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Size */}
          <div style={{ marginTop: 12 }}>
            <label style={{ display: "block", marginBottom: 6 }}>Size</label>
            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
            >
              {product.sizes.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* Qty */}
          <div style={{ marginTop: 12 }}>
            <label style={{ display: "block", marginBottom: 6 }}>Quantity</label>
            <input
              type="number"
              min={1}
              value={qty}
              onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
              style={{ width: 80, padding: "6px 8px" }}
            />
          </div>

          <button
            onClick={addToCart}
            style={{
              marginTop: 16,
              padding: "10px 14px",
              background: "#111",
              color: "#fff",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
            }}
          >
            Add to Cart
          </button>

          <div style={{ marginTop: 12, fontSize: 12, opacity: 0.7 }}>
            Free shipping over ₹999 • Easy 7‑day returns
          </div>
        </div>
      </div>
    </div>
  );
}
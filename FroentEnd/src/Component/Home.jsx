import React from "react";
import { Link } from "react-router-dom";
import './Home.css';

function Home() {
  const categories = [
    { key: "dresses", label: "Dresses", img: "https://via.placeholder.com/600x400?text=Dresses" },
    { key: "tops", label: "Tops", img: "https://via.placeholder.com/600x400?text=Tops" },
    { key: "bottoms", label: "Bottoms", img: "https://via.placeholder.com/600x400?text=Bottoms" },
    { key: "sarees", label: "Sarees", img: "https://via.placeholder.com/600x400?text=Sarees" },
    { key: "kurtis", label: "Kurtis", img: "https://via.placeholder.com/600x400?text=Kurtis" },
    { key: "ethnic", label: "Ethnic Sets", img: "https://via.placeholder.com/600x400?text=Ethnic+Sets" },
  ];

  const trending = [
    { slug: "floral-midi-dress", name: "Floral Midi Dress", price: "₹1,999", img: "https://via.placeholder.com/600x400?text=Floral+Midi+Dress" },
    { slug: "linen-white-shirt", name: "Linen White Shirt", price: "₹1,499", img: "https://via.placeholder.com/600x400?text=Linen+White+Shirt" },
    { slug: "pleated-maxi-skirt", name: "Pleated Maxi Skirt", price: "₹1,799", img: "https://via.placeholder.com/600x400?text=Pleated+Maxi+Skirt" },
  ];

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-inner">
          <h1>New Season, New You</h1>
          <p>Discover the latest women’s styles — from casual to occasion wear.</p>
          <div className="hero-actions">
            <Link to="/products" className="btn btn-primary">Shop All</Link>
            <Link to="/products?category=dresses" className="btn btn-secondary">Shop Dresses</Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container">
        <h2>Shop by Category</h2>
        <div className="grid grid-3">
          {categories.map(c => (
            <Link key={c.key} to={`/products?category=${c.key}`} className="card">
              <img src={c.img} alt={c.label} />
              <div className="card-body">
                <h3>{c.label}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending */}
      <section className="container">
        <h2>Trending Now</h2>
        <div className="grid grid-3">
          {trending.map(p => (
            <Link key={p.slug} to={`/products/${p.slug}`} className="card">
              <img src={p.img} alt={p.name} />
              <div className="card-body">
                <h3>{p.name}</h3>
                <p className="price">{p.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Perks */}
      <section className="container perks">
        <div className="perk"><span>🚚</span><p>Free shipping over ₹999</p></div>
        <div className="perk"><span>↩️</span><p>Easy 7‑day returns</p></div>
        <div className="perk"><span>🔒</span><p>Secure checkout</p></div>
      </section>
    </div>
  );
}

export default Home;
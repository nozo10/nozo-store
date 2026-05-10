import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import { ArrowRight, Star, SlidersHorizontal } from 'lucide-react';
import './Home.css';

export default function Home() {
    const [activeCategory, setActiveCategory] = useState('All');
    const categories = ['All', ...new Set(products.map(p => p.category))];

    const filtered = activeCategory === 'All'
        ? products
        : products.filter(p => p.category === activeCategory);

    return (
        <div className="home-page">
            <header className="hero">
                <div className="container hero-content">
                    <div className="hero-text">
                        <p className="hero-tag">🔥 New Arrivals 2026</p>
                        <h1 className="hero-title">
                            Discover <span className="text-gradient">Next-Gen</span> Tech
                        </h1>
                        <p className="hero-subtitle">
                            Elevate your digital lifestyle with our curated collection of premium gadgets. Uncompromising performance meets unparalleled design.
                        </p>
                        <div className="hero-stats">
                            <div className="stat"><span className="stat-num">12+</span><span className="stat-label">Products</span></div>
                            <div className="stat-divider"></div>
                            <div className="stat"><span className="stat-num">4.8</span><span className="stat-label">Avg Rating</span></div>
                            <div className="stat-divider"></div>
                            <div className="stat"><span className="stat-num">24/7</span><span className="stat-label">Support</span></div>
                        </div>
                        <button className="btn-primary" style={{ marginTop: '24px' }}>Shop Collection</button>
                    </div>
                    <div className="hero-image-wrapper">
                        <div className="hero-glow"></div>
                        <img src={products[0].image} alt="Featured Product" className="hero-image" />
                    </div>
                </div>
            </header>

            <section className="container section">
                <div className="section-header">
                    <div>
                        <h2 className="section-title">Trending Now</h2>
                        <p className="section-desc">Handpicked premium tech for you</p>
                    </div>
                    <a href="#" className="view-all">View All <ArrowRight size={16} /></a>
                </div>

                <div className="category-filter">
                    <SlidersHorizontal size={16} />
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`filter-chip ${activeCategory === cat ? 'active' : ''}`}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="product-grid">
                    {filtered.map(product => (
                        <Link to={`/product/${product.id}`} key={product.id} className="product-card glass">
                            <div className="card-image-box">
                                <img src={product.image} alt={product.name} className="card-image" />
                                <div className="card-overlay">
                                    <span className="view-details">View Details</span>
                                </div>
                            </div>
                            <div className="card-info">
                                <p className="card-category">{product.category}</p>
                                <h3 className="card-name">{product.name}</h3>
                                <div className="card-footer">
                                    <span className="card-price">${product.price.toFixed(2)}</span>
                                    <div className="rating">
                                        <Star size={14} fill="var(--primary)" color="var(--primary)" />
                                        <span>{product.rating}</span>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
}

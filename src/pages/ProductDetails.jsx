import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { ArrowLeft, CheckCircle, Star, Truck, RotateCcw, ShieldCheck, ShoppingCart, Zap } from 'lucide-react';
import './ProductDetails.css';

export default function ProductDetails() {
    const { id } = useParams();
    const product = products.find(p => p.id === id);
    const { addToCart } = useCart();
    const [added, setAdded] = useState(false);

    if (!product) {
        return <div className="container" style={{ paddingTop: '120px' }}><h2>Product not found</h2></div>;
    }

    const handleAddToCart = () => {
        addToCart(product);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    return (
        <div className="product-details-page container">
            <Link to="/" className="back-btn text-gradient">
                <ArrowLeft size={20} /> Back to Products
            </Link>

            <div className="pd-grid">
                <div className="pd-image-col">
                    <div className="glass pd-image-wrapper">
                        <img src={product.image} alt={product.name} className="pd-image" />
                    </div>
                </div>

                <div className="pd-info-col">
                    <p className="pd-category">{product.category}</p>
                    <h1 className="pd-title">{product.name}</h1>

                    <div className="pd-rating-row">
                        <div className="pd-stars">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} size={18} fill={i < Math.round(product.rating) ? 'var(--primary)' : 'transparent'} color="var(--primary)" />
                            ))}
                        </div>
                        <span className="pd-rating-num">{product.rating} / 5.0</span>
                    </div>

                    <p className="pd-price">${product.price.toFixed(2)}</p>

                    <div className="pd-badges">
                        <span className="pd-badge"><Truck size={14} /> Free Shipping</span>
                        <span className="pd-badge"><RotateCcw size={14} /> 30-Day Returns</span>
                        <span className="pd-badge"><ShieldCheck size={14} /> 2-Year Warranty</span>
                    </div>

                    <p className="pd-description">{product.description}</p>

                    <div className="pd-features">
                        <h3>Key Features</h3>
                        <ul>
                            {product.features.map((feat, idx) => (
                                <li key={idx}><CheckCircle size={16} color="var(--primary)" /> {feat}</li>
                            ))}
                        </ul>
                    </div>

                    <div className="pd-actions">
                        <button className={`btn-primary buy-btn ${added ? 'added' : ''}`} onClick={handleAddToCart}>
                            {added ? (
                                <><CheckCircle size={18} /> Added to Cart!</>
                            ) : (
                                <><ShoppingCart size={18} /> Add to Cart</>
                            )}
                        </button>
                        <Link to="/checkout" className="btn-secondary buy-btn" onClick={() => { addToCart(product); }}>
                            <Zap size={18} /> Buy Now
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

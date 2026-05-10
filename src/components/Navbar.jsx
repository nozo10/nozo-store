import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Search, Menu } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Navbar.css';

export default function Navbar() {
    const { totalItems, setIsCartOpen } = useCart();

    return (
        <nav className="navbar glass">
            <div className="container nav-content">
                <Link to="/" className="brand">
                    <span className="brand-icon">⚡</span>
                    <span className="brand-name text-gradient">Nozo-Store</span>
                </Link>

                <div className="nav-links">
                    <Link to="/" className="nav-link">Home</Link>
                    <a href="#" className="nav-link">Categories</a>
                    <a href="#" className="nav-link">Deals</a>
                </div>

                <div className="nav-actions">
                    <button className="icon-btn"><Search size={20} /></button>
                    <button className="icon-btn cart-icon-btn" onClick={() => setIsCartOpen(true)}>
                        <ShoppingCart size={20} />
                        {totalItems > 0 && <span className="nav-cart-count">{totalItems}</span>}
                    </button>
                    <button className="icon-btn mobile-menu"><Menu size={20} /></button>
                </div>
            </div>
        </nav>
    );
}

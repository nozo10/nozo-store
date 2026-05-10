import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Minus, Plus, X, ShoppingBag, ArrowRight } from 'lucide-react';
import './CartDrawer.css';

export default function CartDrawer() {
    const { items, totalItems, totalPrice, updateQty, removeFromCart, isCartOpen, setIsCartOpen } = useCart();

    return (
        <>
            <div className={`cart-overlay ${isCartOpen ? 'open' : ''}`} onClick={() => setIsCartOpen(false)} />
            <aside className={`cart-drawer ${isCartOpen ? 'open' : ''}`}>
                <div className="cart-header">
                    <h2><ShoppingBag size={22} /> Cart <span className="cart-badge">{totalItems}</span></h2>
                    <button className="cart-close" onClick={() => setIsCartOpen(false)}><X size={22} /></button>
                </div>

                {items.length === 0 ? (
                    <div className="cart-empty">
                        <ShoppingBag size={48} strokeWidth={1} />
                        <p>Your cart is empty</p>
                        <button className="btn-secondary" onClick={() => setIsCartOpen(false)}>Continue Shopping</button>
                    </div>
                ) : (
                    <>
                        <div className="cart-items">
                            {items.map(item => (
                                <div className="cart-item" key={item.id}>
                                    <img src={item.image} alt={item.name} className="cart-item-img" />
                                    <div className="cart-item-info">
                                        <h4>{item.name}</h4>
                                        <p className="cart-item-price">${item.price.toFixed(2)}</p>
                                        <div className="qty-controls">
                                            <button onClick={() => updateQty(item.id, item.qty - 1)}><Minus size={14} /></button>
                                            <span>{item.qty}</span>
                                            <button onClick={() => updateQty(item.id, item.qty + 1)}><Plus size={14} /></button>
                                        </div>
                                    </div>
                                    <button className="cart-item-remove" onClick={() => removeFromCart(item.id)}><X size={16} /></button>
                                </div>
                            ))}
                        </div>
                    

                        <div className="cart-footer">
                            <div className="cart-total">
                                <span>Total</span>
                                <span className="cart-total-price">${totalPrice.toFixed(2)}</span>
                            </div>
                            <Link to="/checkout" className="btn-primary checkout-btn" onClick={() => setIsCartOpen(false)}>
                                Checkout <ArrowRight size={18} />
                            </Link>
                        </div>
                    </>
                )}
            </aside>
        </>
    );
}

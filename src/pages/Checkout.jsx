import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ArrowLeft, CreditCard, ShieldCheck, Truck, CheckCircle2 } from 'lucide-react';
import './Checkout.css';

export default function Checkout() {
    const { items, totalPrice, clearCart } = useCart();
    const navigate = useNavigate();
    const [step, setStep] = useState(1); // 1=shipping, 2=payment, 3=done
    const [paymentMethod, setPaymentMethod] = useState('card');
    const [orderId] = useState('#NXS-' + Math.random().toString(36).substr(2, 8).toUpperCase());

    const [shipping, setShipping] = useState({ name: '', email: '', address: '', city: '', zip: '', phone: '' });
    const [payment, setPayment] = useState({ cardName: '', cardNumber: '', expiry: '', cvv: '', paypalEmail: '', walletAddr: '' });

    if (items.length === 0 && step !== 3) {
        return (
            <div className="checkout-page container">
                <div className="empty-checkout glass">
                    <h2>Your cart is empty</h2>
                    <p>Add some products before checking out.</p>
                    <Link to="/" className="btn-primary" style={{ display: 'inline-block', marginTop: '16px' }}>Browse Products</Link>
                </div>
            </div>
        );
    }

    const handleShippingSubmit = (e) => { e.preventDefault(); setStep(2); };
    const handlePaymentSubmit = (e) => {
        e.preventDefault();
        setStep(3);
        clearCart();
    };

    return (
        <div className="checkout-page container">
            <Link to="/" className="back-btn text-gradient"><ArrowLeft size={20} /> Back to Shop</Link>

            {/* Progress Steps */}
            <div className="checkout-steps">
                <div className={`step-item ${step >= 1 ? 'active' : ''} ${step > 1 ? 'done' : ''}`}>
                    <div className="step-num">{step > 1 ? <CheckCircle2 size={18} /> : '1'}</div>
                    <span>Shipping</span>
                </div>
                <div className="step-line" />
                <div className={`step-item ${step >= 2 ? 'active' : ''} ${step > 2 ? 'done' : ''}`}>
                    <div className="step-num">{step > 2 ? <CheckCircle2 size={18} /> : '2'}</div>
                    <span>Payment</span>
                </div>
                <div className="step-line" />
                <div className={`step-item ${step >= 3 ? 'active' : ''}`}>
                    <div className="step-num">3</div>
                    <span>Confirmation</span>
                </div>
            </div>

            <div className="checkout-grid">
                {/* Left: Forms */}
                <div className="checkout-form-col">
                    {step === 1 && (
                        <div className="glass checkout-card">
                            <h3><Truck size={20} /> Shipping Information</h3>
                            <form onSubmit={handleShippingSubmit} className="checkout-form">
                                <div className="form-group">
                                    <label>Full Name</label>
                                    <input type="text" value={shipping.name} onChange={e => setShipping({ ...shipping, name: e.target.value })} placeholder="John Doe" required />
                                </div>
                                <div className="form-group">
                                    <label>Email Address</label>
                                    <input type="email" value={shipping.email} onChange={e => setShipping({ ...shipping, email: e.target.value })} placeholder="john@example.com" required />
                                </div>
                                <div className="form-group">
                                    <label>Street Address</label>
                                    <input type="text" value={shipping.address} onChange={e => setShipping({ ...shipping, address: e.target.value })} placeholder="123 Main St" required />
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>City</label>
                                        <input type="text" value={shipping.city} onChange={e => setShipping({ ...shipping, city: e.target.value })} placeholder="Tbilisi" required />
                                    </div>
                                    <div className="form-group">
                                        <label>ZIP Code</label>
                                        <input type="text" value={shipping.zip} onChange={e => setShipping({ ...shipping, zip: e.target.value })} placeholder="0100" required />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Phone Number</label>
                                    <input type="tel" value={shipping.phone} onChange={e => setShipping({ ...shipping, phone: e.target.value })} placeholder="+995 5XX XXX XXX" required />
                                </div>
                                <button type="submit" className="btn-primary full-btn">Continue to Payment</button>
                            </form>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="glass checkout-card">
                            <h3><CreditCard size={20} /> Payment Method</h3>
                            <div className="payment-methods">
                                <button className={`method-btn ${paymentMethod === 'card' ? 'active' : ''}`} onClick={() => setPaymentMethod('card')}>💳 Credit Card</button>
                                <button className={`method-btn ${paymentMethod === 'paypal' ? 'active' : ''}`} onClick={() => setPaymentMethod('paypal')}>🅿️ PayPal</button>
                                <button className={`method-btn ${paymentMethod === 'crypto' ? 'active' : ''}`} onClick={() => setPaymentMethod('crypto')}>₿ Crypto</button>
                            </div>
                            <form onSubmit={handlePaymentSubmit} className="checkout-form">
                                {paymentMethod === 'card' && (
                                    <>
                                        <div className="form-group">
                                            <label>Cardholder Name</label>
                                            <input type="text" value={payment.cardName} onChange={e => setPayment({ ...payment, cardName: e.target.value })} placeholder="John Doe" required />
                                        </div>
                                        <div className="form-group">
                                            <label>Card Number</label>
                                            <input type="text" value={payment.cardNumber} onChange={e => setPayment({ ...payment, cardNumber: e.target.value })} placeholder="4242 4242 4242 4242" required />
                                        </div>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label>Expiry (MM/YY)</label>
                                                <input type="text" value={payment.expiry} onChange={e => setPayment({ ...payment, expiry: e.target.value })} placeholder="12/26" required />
                                            </div>
                                            <div className="form-group">
                                                <label>CVV</label>
                                                <input type="text" value={payment.cvv} onChange={e => setPayment({ ...payment, cvv: e.target.value })} placeholder="123" required />
                                            </div>
                                        </div>
                                    </>
                                )}
                                {paymentMethod === 'paypal' && (
                                    <div className="form-group">
                                        <label>PayPal Email</label>
                                        <input type="email" value={payment.paypalEmail} onChange={e => setPayment({ ...payment, paypalEmail: e.target.value })} placeholder="your@paypal.com" required />
                                    </div>
                                )}
                                {paymentMethod === 'crypto' && (
                                    <div className="form-group">
                                        <label>Wallet Address</label>
                                        <input type="text" value={payment.walletAddr} onChange={e => setPayment({ ...payment, walletAddr: e.target.value })} placeholder="0x..." required />
                                    </div>
                                )}
                                <div className="form-actions-row">
                                    <button type="button" className="btn-secondary" onClick={() => setStep(1)}>← Back</button>
                                    <button type="submit" className="btn-primary flex-1">Pay ${totalPrice.toFixed(2)}</button>
                                </div>
                                <div className="secure-badge"><ShieldCheck size={14} /> 256-bit SSL Encryption</div>
                            </form>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="glass checkout-card order-success-card">
                            <div className="success-anim">✅</div>
                            <h2>Order Confirmed!</h2>
                            <p className="order-id-label">Order ID</p>
                            <p className="order-id-value">{orderId}</p>
                            <p className="success-msg">Your order has been placed successfully. You'll receive a confirmation email shortly.</p>
                            <div className="success-details glass">
                                <div className="detail-row"><span>Shipped to</span><strong>{shipping.name}</strong></div>
                                <div className="detail-row"><span>Address</span><strong>{shipping.address}, {shipping.city}</strong></div>
                                <div className="detail-row"><span>Payment</span><strong>{paymentMethod === 'card' ? '💳 Credit Card' : paymentMethod === 'paypal' ? '🅿️ PayPal' : '₿ Crypto'}</strong></div>
                            </div>
                            <Link to="/" className="btn-primary full-btn" style={{ marginTop: '24px' }}>Continue Shopping</Link>
                        </div>
                    )}
                </div>

                {/* Right: Order Summary */}
                {step < 3 && (
                    <div className="order-summary-col">
                        <div className="glass order-summary">
                            <h3>Order Summary</h3>
                            <div className="summary-items">
                                {items.map(item => (
                                    <div className="summary-item" key={item.id}>
                                        <img src={item.image} alt={item.name} />
                                        <div className="summary-item-info">
                                            <p className="summary-item-name">{item.name}</p>
                                            <p className="summary-item-qty">Qty: {item.qty}</p>
                                        </div>
                                        <p className="summary-item-total">${(item.price * item.qty).toFixed(2)}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="summary-divider" />
                            <div className="summary-line"><span>Subtotal</span><span>${totalPrice.toFixed(2)}</span></div>
                            <div className="summary-line"><span>Shipping</span><span className="free-ship">FREE</span></div>
                            <div className="summary-divider" />
                            <div className="summary-line total-line"><span>Total</span><span>${totalPrice.toFixed(2)}</span></div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

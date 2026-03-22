import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Check, Lock } from 'lucide-react';
import { useCart } from '../context/CartContext';

type Step = 'contact' | 'shipping' | 'payment';

interface FormData {
  // Contact
  email: string;
  phone: string;
  // Shipping
  firstName: string;
  lastName: string;
  address: string;
  suburb: string;
  state: string;
  postcode: string;
  country: string;
  // Delivery
  deliveryOption: 'standard' | 'express';
  // Payment
  cardNumber: string;
  cardName: string;
  expiry: string;
  cvv: string;
  // Gift
  giftMessage: string;
  isGift: boolean;
}

const STATES = ['ACT', 'NSW', 'NT', 'QLD', 'SA', 'TAS', 'VIC', 'WA'];

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>('contact');
  const [form, setForm] = useState<FormData>({
    email: '',
    phone: '',
    firstName: '',
    lastName: '',
    address: '',
    suburb: '',
    state: '',
    postcode: '',
    country: 'Australia',
    deliveryOption: 'standard',
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
    giftMessage: '',
    isGift: false,
  });

  const update = (field: keyof FormData, value: string | boolean) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const shipping = form.deliveryOption === 'express' ? 14.99 : total >= 75 ? 0 : 9.99;
  const orderTotal = total + shipping;

  const steps: { id: Step; label: string; emoji: string }[] = [
    { id: 'contact', label: 'Contact', emoji: '👤' },
    { id: 'shipping', label: 'Delivery', emoji: '🚚' },
    { id: 'payment', label: 'Payment', emoji: '💳' },
  ];

  const stepIndex = steps.findIndex((s) => s.id === step);

  const handlePlaceOrder = () => {
    clearCart();
    navigate('/order-confirmation');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <span className="text-5xl block mb-4">🛒</span>
          <h2 className="font-display text-2xl text-gray-600 mb-4">Your cart is empty!</h2>
          <Link to="/shop" className="btn-primary">Shop Now</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link to="/cart" className="flex items-center gap-2 text-gray-500 hover:text-primary-600 transition-colors font-semibold text-sm">
            <ArrowLeft size={18} /> Back to cart
          </Link>
          <div className="flex-1 flex justify-center">
            <div className="flex items-center gap-2 text-2xl font-display">
              🎁 Checkout
            </div>
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <Lock size={14} className="text-fun-mint" />
            Secure
          </div>
        </div>

        {/* Step Progress */}
        <div className="flex items-center justify-center mb-10">
          {steps.map((s, i) => (
            <div key={s.id} className="flex items-center">
              <button
                onClick={() => i < stepIndex && setStep(s.id)}
                className={`flex flex-col items-center gap-1 ${i < stepIndex ? 'cursor-pointer' : 'cursor-default'}`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold transition-all ${
                  s.id === step
                    ? 'bg-primary-500 text-white shadow-md scale-110'
                    : i < stepIndex
                    ? 'bg-fun-mint text-white'
                    : 'bg-gray-200 text-gray-400'
                }`}>
                  {i < stepIndex ? <Check size={18} /> : s.emoji}
                </div>
                <span className={`text-xs font-bold hidden sm:block ${s.id === step ? 'text-primary-600' : 'text-gray-400'}`}>
                  {s.label}
                </span>
              </button>
              {i < steps.length - 1 && (
                <div className={`w-16 sm:w-24 h-1 mx-1 rounded-full transition-all ${i < stepIndex ? 'bg-fun-mint' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Form */}
          <div className="lg:col-span-2">
            {/* ── STEP 1: Contact ── */}
            {step === 'contact' && (
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="font-display text-2xl text-gray-900 mb-5">👤 Contact Details</h2>
                <div className="space-y-4">
                  <div>
                    <label className="label">Email Address *</label>
                    <input type="email" value={form.email} onChange={(e) => update('email', e.target.value)}
                      placeholder="you@email.com" className="input-field" />
                  </div>
                  <div>
                    <label className="label">Phone Number *</label>
                    <input type="tel" value={form.phone} onChange={(e) => update('phone', e.target.value)}
                      placeholder="+61 400 000 000" className="input-field" />
                  </div>

                  {/* Gift option */}
                  <div className="bg-primary-50 border border-primary-100 rounded-xl p-4">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.isGift}
                        onChange={(e) => update('isGift', e.target.checked)}
                        className="w-5 h-5 rounded accent-primary-500"
                      />
                      <span className="font-bold text-primary-700">🎁 This is a gift! Add a message</span>
                    </label>
                    {form.isGift && (
                      <textarea
                        value={form.giftMessage}
                        onChange={(e) => update('giftMessage', e.target.value)}
                        placeholder="Write your gift message here..."
                        rows={3}
                        className="input-field mt-3 resize-none"
                      />
                    )}
                  </div>
                </div>
                <button
                  onClick={() => setStep('shipping')}
                  disabled={!form.email || !form.phone}
                  className="btn-primary w-full mt-6 py-4 text-base disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Continue to Delivery →
                </button>
              </div>
            )}

            {/* ── STEP 2: Shipping ── */}
            {step === 'shipping' && (
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="font-display text-2xl text-gray-900 mb-5">🚚 Delivery Details</h2>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="label">First Name *</label>
                    <input type="text" value={form.firstName} onChange={(e) => update('firstName', e.target.value)}
                      placeholder="Emma" className="input-field" />
                  </div>
                  <div>
                    <label className="label">Last Name *</label>
                    <input type="text" value={form.lastName} onChange={(e) => update('lastName', e.target.value)}
                      placeholder="Smith" className="input-field" />
                  </div>
                </div>
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="label">Street Address *</label>
                    <input type="text" value={form.address} onChange={(e) => update('address', e.target.value)}
                      placeholder="123 Party Street" className="input-field" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="label">Suburb *</label>
                      <input type="text" value={form.suburb} onChange={(e) => update('suburb', e.target.value)}
                        placeholder="Sydney" className="input-field" />
                    </div>
                    <div>
                      <label className="label">Postcode *</label>
                      <input type="text" value={form.postcode} onChange={(e) => update('postcode', e.target.value)}
                        placeholder="2000" className="input-field" />
                    </div>
                  </div>
                  <div>
                    <label className="label">State *</label>
                    <select value={form.state} onChange={(e) => update('state', e.target.value)} className="input-field cursor-pointer">
                      <option value="">Select state</option>
                      {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>

                {/* Delivery options */}
                <div className="mb-6">
                  <h3 className="font-bold text-gray-700 mb-3">Delivery Option</h3>
                  <div className="space-y-3">
                    <label className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${form.deliveryOption === 'standard' ? 'border-primary-400 bg-primary-50' : 'border-gray-200 hover:border-gray-300'}`}>
                      <input type="radio" name="delivery" value="standard"
                        checked={form.deliveryOption === 'standard'} onChange={() => update('deliveryOption', 'standard')}
                        className="accent-primary-500 w-4 h-4" />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-gray-800">🚚 Standard Delivery</span>
                          <span className="font-bold text-gray-700">{total >= 75 ? '🎉 FREE' : '$9.99'}</span>
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5">3–5 business days</p>
                      </div>
                    </label>
                    <label className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${form.deliveryOption === 'express' ? 'border-primary-400 bg-primary-50' : 'border-gray-200 hover:border-gray-300'}`}>
                      <input type="radio" name="delivery" value="express"
                        checked={form.deliveryOption === 'express'} onChange={() => update('deliveryOption', 'express')}
                        className="accent-primary-500 w-4 h-4" />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-gray-800">⚡ Express Delivery</span>
                          <span className="font-bold text-gray-700">$14.99</span>
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5">Next business day (order before 2pm)</p>
                      </div>
                    </label>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep('contact')} className="btn-outline flex-1 py-3">
                    ← Back
                  </button>
                  <button
                    onClick={() => setStep('payment')}
                    disabled={!form.firstName || !form.lastName || !form.address || !form.suburb || !form.postcode || !form.state}
                    className="btn-primary flex-1 py-3 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Continue to Payment →
                  </button>
                </div>
              </div>
            )}

            {/* ── STEP 3: Payment ── */}
            {step === 'payment' && (
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="font-display text-2xl text-gray-900 mb-2">💳 Payment</h2>
                <div className="flex items-center gap-2 text-xs text-gray-500 mb-5">
                  <Lock size={12} className="text-fun-mint" />
                  Your payment info is secure and encrypted
                </div>
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="label">Card Number *</label>
                    <input type="text" value={form.cardNumber} onChange={(e) => update('cardNumber', e.target.value)}
                      placeholder="1234 5678 9012 3456" maxLength={19} className="input-field" />
                  </div>
                  <div>
                    <label className="label">Name on Card *</label>
                    <input type="text" value={form.cardName} onChange={(e) => update('cardName', e.target.value)}
                      placeholder="Emma Smith" className="input-field" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="label">Expiry Date *</label>
                      <input type="text" value={form.expiry} onChange={(e) => update('expiry', e.target.value)}
                        placeholder="MM/YY" maxLength={5} className="input-field" />
                    </div>
                    <div>
                      <label className="label">CVV *</label>
                      <input type="text" value={form.cvv} onChange={(e) => update('cvv', e.target.value)}
                        placeholder="123" maxLength={4} className="input-field" />
                    </div>
                  </div>
                </div>

                {/* Order summary */}
                <div className="bg-gray-50 rounded-xl p-4 mb-6 space-y-2">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Subtotal</span><span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>{form.deliveryOption === 'express' ? '⚡ Express' : '🚚 Standard'} Delivery</span>
                    <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="border-t border-gray-200 pt-2 flex justify-between font-display text-lg">
                    <span>Total</span>
                    <span className="text-primary-600">${orderTotal.toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep('shipping')} className="btn-outline flex-1 py-3">
                    ← Back
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    disabled={!form.cardNumber || !form.cardName || !form.expiry || !form.cvv}
                    className="flex-1 bg-gradient-to-r from-fun-orange to-primary-500 text-white font-bold py-4 px-6 rounded-full shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <Lock size={16} /> Place Order — ${orderTotal.toFixed(2)}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-5 shadow-sm sticky top-24">
              <h3 className="font-display text-lg text-gray-900 mb-4">Your Order</h3>
              <div className="space-y-3 mb-4">
                {items.map((item) => (
                  <div key={item.product.id} className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${item.product.colorScheme} flex items-center justify-center text-lg flex-shrink-0`}>
                      {item.product.emoji}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-800 truncate">{item.product.name}</p>
                      <p className="text-xs text-gray-400">×{item.quantity}</p>
                    </div>
                    <span className="text-sm font-bold text-gray-700">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-100 pt-3 space-y-2 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span><span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery</span>
                  <span className={shipping === 0 ? 'text-fun-mint font-bold' : ''}>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between font-display text-xl pt-2 border-t border-gray-100">
                  <span>Total</span>
                  <span className="text-primary-600">${orderTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

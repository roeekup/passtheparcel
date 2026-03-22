import { Link } from 'react-router-dom';
import { Trash2, ArrowLeft, ShoppingBag, ArrowRight, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, total, itemCount } = useCart();

  const shipping = total >= 75 ? 0 : 9.99;
  const orderTotal = total + shipping;

  const relatedBadges = [
    { emoji: '🔒', text: 'Secure Checkout' },
    { emoji: '🚚', text: 'Fast Dispatch' },
    { emoji: '🎁', text: 'Gift Wrapped' },
    { emoji: '↩️', text: '30-day Returns' },
  ];

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center text-center py-20 px-4">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-100 to-purple-100 flex items-center justify-center text-5xl mb-5 animate-bounce-slow">
          🛒
        </div>
        <h1 className="font-display text-3xl text-gray-600 mb-3">Your cart is empty!</h1>
        <p className="text-gray-400 mb-8 max-w-sm">
          You haven't added any parcels yet. Go find something amazing!
        </p>
        <Link to="/shop" className="btn-primary text-lg px-10 py-4">
          Start Shopping 🎁
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link to="/shop" className="flex items-center gap-2 text-gray-500 hover:text-primary-600 transition-colors font-semibold text-sm">
            <ArrowLeft size={18} /> Continue shopping
          </Link>
          <div className="flex-1" />
          <div className="flex items-center gap-2">
            <ShoppingBag size={22} className="text-primary-500" />
            <h1 className="font-display text-2xl text-gray-900">Your Cart ({itemCount} item{itemCount !== 1 ? 's' : ''})</h1>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.product.id} className="bg-white rounded-2xl p-5 shadow-sm flex gap-4">
                {/* Image */}
                <Link to={`/product/${item.product.id}`}>
                  <div className={`w-20 h-20 rounded-xl bg-gradient-to-br ${item.product.colorScheme} flex items-center justify-center text-3xl flex-shrink-0 hover:scale-105 transition-transform`}>
                    {item.product.emoji}
                  </div>
                </Link>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link to={`/product/${item.product.id}`} className="font-bold text-gray-900 hover:text-primary-600 transition-colors">
                        {item.product.name}
                      </Link>
                      <p className="text-sm text-gray-400 capitalize mt-0.5">{item.product.category.replace('-', ' ')} • {item.product.playerCount}</p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-gray-300 hover:text-red-400 transition-colors flex-shrink-0 p-1"
                      title="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  {/* Customization summary */}
                  {item.customization && Object.keys(item.customization).length > 0 && (
                    <div className="mt-2 bg-purple-50 rounded-lg px-3 py-2 text-xs text-purple-700">
                      {Object.entries(item.customization)
                        .filter(([, v]) => v)
                        .map(([k, v]) => (
                          <span key={k} className="mr-3 font-semibold">
                            {k.replace(/_/g, ' ')}: <span className="font-normal">{v}</span>
                          </span>
                        ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between mt-3">
                    {/* Qty */}
                    <div className="flex items-center gap-1.5 bg-gray-100 rounded-full px-2 py-1">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-gray-600 hover:text-primary-600 font-bold shadow-sm transition-all"
                      >
                        −
                      </button>
                      <span className="w-7 text-center font-bold text-sm text-gray-800">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-gray-600 hover:text-primary-600 font-bold shadow-sm transition-all"
                      >
                        +
                      </button>
                    </div>
                    <span className="font-display text-xl text-primary-600">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))}

            {/* Promo code */}
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <h3 className="font-bold text-gray-700 text-sm mb-3 flex items-center gap-2">
                <Tag size={16} className="text-primary-400" /> Got a promo code?
              </h3>
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="Enter code (e.g. PARTY10)"
                  className="input-field flex-1 text-sm py-2.5"
                />
                <button className="bg-gray-800 text-white font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-gray-700 transition-colors">
                  Apply
                </button>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
              <h2 className="font-display text-xl text-gray-900 mb-5">Order Summary</h2>

              <div className="space-y-3 mb-5">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal ({itemCount} item{itemCount !== 1 ? 's' : ''})</span>
                  <span className="font-semibold">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Delivery</span>
                  <span className={shipping === 0 ? 'text-fun-mint font-bold' : 'font-semibold'}>
                    {shipping === 0 ? '🎉 FREE!' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-gray-400">
                    💡 Add ${(75 - total).toFixed(2)} more for free delivery!
                  </p>
                )}
              </div>

              <div className="border-t border-gray-100 pt-4 mb-6">
                <div className="flex justify-between">
                  <span className="font-display text-lg text-gray-900">Total</span>
                  <span className="font-display text-2xl text-primary-600">${orderTotal.toFixed(2)}</span>
                </div>
                <p className="text-xs text-gray-400 mt-1">Incl. GST</p>
              </div>

              <Link
                to="/checkout"
                className="btn-primary w-full text-center block py-4 text-base flex items-center justify-center gap-2"
              >
                Proceed to Checkout <ArrowRight size={18} />
              </Link>

              {/* Trust badges */}
              <div className="grid grid-cols-2 gap-2 mt-5">
                {relatedBadges.map((b) => (
                  <div key={b.text} className="flex items-center gap-1.5 text-xs text-gray-500">
                    <span>{b.emoji}</span>
                    <span>{b.text}</span>
                  </div>
                ))}
              </div>

              {/* Payment icons */}
              <div className="mt-5 pt-4 border-t border-gray-100">
                <p className="text-xs text-gray-400 text-center mb-2">We accept:</p>
                <div className="flex justify-center gap-2">
                  {['💳', '🅿️', '🍎'].map((icon, i) => (
                    <div key={i} className="w-10 h-6 bg-gray-100 rounded flex items-center justify-center text-sm">
                      {icon}
                    </div>
                  ))}
                  <div className="bg-gray-100 rounded px-2 h-6 flex items-center text-xs text-gray-500 font-bold">Visa</div>
                  <div className="bg-gray-100 rounded px-2 h-6 flex items-center text-xs text-gray-500 font-bold">MC</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

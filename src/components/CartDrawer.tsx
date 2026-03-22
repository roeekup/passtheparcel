import { X, Trash2, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, removeFromCart, updateQuantity, total, itemCount } = useCart();

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gradient-to-r from-primary-50 to-purple-50">
          <div className="flex items-center gap-2">
            <ShoppingBag size={22} className="text-primary-500" />
            <h2 className="font-display text-xl text-gray-800">Your Cart</h2>
            {itemCount > 0 && (
              <span className="bg-primary-500 text-white text-xs font-black px-2 py-0.5 rounded-full">
                {itemCount}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-500"
          >
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <span className="text-6xl mb-4">🛒</span>
              <h3 className="font-display text-xl text-gray-500 mb-2">Your cart is empty!</h3>
              <p className="text-gray-400 text-sm mb-6">Add some parcels to get the party started!</p>
              <Link
                to="/shop"
                onClick={onClose}
                className="btn-primary text-sm py-2 px-5"
              >
                Shop Now
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.product.id} className="flex gap-3 bg-gray-50 rounded-xl p-3">
                  {/* Emoji image */}
                  <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${item.product.colorScheme} flex items-center justify-center text-2xl flex-shrink-0`}>
                    {item.product.emoji}
                  </div>
                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm text-gray-800 truncate">{item.product.name}</p>
                    <p className="text-xs text-gray-500 capitalize mb-2">{item.product.category.replace('-', ' ')}</p>
                    <div className="flex items-center justify-between">
                      {/* Qty controls */}
                      <div className="flex items-center gap-1 bg-white rounded-full border border-gray-200 px-1">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="w-6 h-6 flex items-center justify-center text-gray-500 hover:text-primary-600 font-bold text-lg"
                        >
                          −
                        </button>
                        <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="w-6 h-6 flex items-center justify-center text-gray-500 hover:text-primary-600 font-bold text-lg"
                        >
                          +
                        </button>
                      </div>
                      <span className="font-display text-primary-600 text-base">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                  {/* Remove */}
                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    className="text-gray-300 hover:text-red-400 transition-colors flex-shrink-0"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-4 border-t border-gray-100 bg-gray-50">
            <div className="flex justify-between items-center mb-1">
              <span className="text-gray-600 font-semibold">Subtotal</span>
              <span className="font-display text-xl text-gray-800">${total.toFixed(2)}</span>
            </div>
            {total < 75 && (
              <p className="text-xs text-gray-500 mb-3">
                🚚 Add ${(75 - total).toFixed(2)} more for free delivery!
              </p>
            )}
            {total >= 75 && (
              <p className="text-xs text-fun-mint font-bold mb-3">🎉 You've got FREE delivery!</p>
            )}
            <Link
              to="/checkout"
              onClick={onClose}
              className="btn-primary w-full text-center block py-3 text-base"
            >
              Checkout →
            </Link>
            <Link
              to="/cart"
              onClick={onClose}
              className="mt-2 text-center block text-sm text-gray-500 hover:text-primary-600 transition-colors font-semibold"
            >
              View full cart
            </Link>
          </div>
        )}
      </div>
    </>
  );
}

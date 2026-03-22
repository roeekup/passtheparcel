import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, Gift } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { itemCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/shop', label: 'Shop All' },
    { to: '/shop?category=off-the-shelf', label: 'Off the Shelf' },
    { to: '/shop?category=customized', label: 'Customise' },
    { to: '/shop?category=surprise', label: 'Surprise Me!' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname === path.split('?')[0];
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-md border-b-2 border-primary-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-fun-purple flex items-center justify-center text-2xl shadow-md group-hover:scale-110 transition-transform">
              🎁
            </div>
            <div>
              <span className="font-display text-xl text-primary-600 leading-none block">
                Pass the
              </span>
              <span className="font-display text-xl text-fun-purple leading-none block">
                Parcel
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-3 py-2 rounded-full text-sm font-bold transition-all duration-200 ${
                  isActive(link.to)
                    ? 'bg-primary-100 text-primary-700'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-primary-600'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <Link
              to="/cart"
              className="relative flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-bold py-2 px-4 rounded-full transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <ShoppingCart size={18} />
              <span className="hidden sm:inline text-sm">Cart</span>
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-fun-yellow text-gray-900 text-xs font-black w-5 h-5 rounded-full flex items-center justify-center shadow-sm">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-full hover:bg-gray-100 text-gray-600 transition-colors"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 py-3 px-4">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className={`block px-4 py-3 rounded-xl text-sm font-bold mb-1 transition-colors ${
                isActive(link.to)
                  ? 'bg-primary-100 text-primary-700'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-3 pt-3 border-t border-gray-100 flex items-center gap-2 text-sm text-gray-500 px-4">
            <Gift size={16} className="text-primary-400" />
            <span>Free delivery on orders over $75!</span>
          </div>
        </div>
      )}

      {/* Promo bar */}
      <div className="bg-gradient-to-r from-primary-500 via-fun-purple to-secondary-500 text-white text-center py-1.5 text-xs font-bold tracking-wide">
        🎉 FREE delivery on orders over $75 • Order by 2pm for next-day dispatch! 🎁
      </div>
    </nav>
  );
}

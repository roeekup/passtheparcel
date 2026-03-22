import { Link } from 'react-router-dom';
import { Mail, Instagram, Facebook, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-fun-purple flex items-center justify-center text-2xl">
                🎁
              </div>
              <div>
                <span className="font-display text-lg text-white leading-none block">Pass the</span>
                <span className="font-display text-lg text-primary-300 leading-none block">Parcel</span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400 mb-4">
              Bringing joy, laughter, and unforgettable memories to every party — big or small!
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-500 transition-colors">
                <Instagram size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-secondary-500 transition-colors">
                <Facebook size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-fun-orange transition-colors">
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="font-display text-white text-lg mb-4">Shop</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/shop?category=off-the-shelf" className="hover:text-primary-400 transition-colors">Off the Shelf Parcels</Link></li>
              <li><Link to="/shop?category=customized" className="hover:text-primary-400 transition-colors">Customised Parcels</Link></li>
              <li><Link to="/shop?category=surprise" className="hover:text-primary-400 transition-colors">Surprise Parcels</Link></li>
              <li><Link to="/shop?audience=kids" className="hover:text-primary-400 transition-colors">Kids Birthdays</Link></li>
              <li><Link to="/shop?audience=bachelor" className="hover:text-primary-400 transition-colors">Hen & Bucks Parties</Link></li>
              <li><Link to="/shop?audience=work" className="hover:text-primary-400 transition-colors">Work Events</Link></li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="font-display text-white text-lg mb-4">Help</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary-400 transition-colors">How It Works</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Delivery Info</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Returns Policy</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">FAQs</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-display text-white text-lg mb-4">Party Perks</h3>
            <p className="text-sm text-gray-400 mb-3">
              Join our party crew for exclusive deals, new arrivals, and party inspiration!
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-gray-800 border border-gray-700 rounded-full px-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary-400 transition-colors"
              />
              <button
                type="submit"
                className="bg-primary-500 hover:bg-primary-600 text-white font-bold px-4 py-2 rounded-full text-sm transition-colors"
              >
                Join!
              </button>
            </form>
            <p className="text-xs text-gray-500 mt-2">🎁 Get 10% off your first order!</p>
          </div>
        </div>
      </div>

      {/* Trust badges */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-wrap justify-center gap-6 text-xs text-gray-500">
            <span className="flex items-center gap-1">🔒 Secure Checkout</span>
            <span className="flex items-center gap-1">🚚 Fast Delivery</span>
            <span className="flex items-center gap-1">🌟 500+ 5-Star Reviews</span>
            <span className="flex items-center gap-1">🎁 Gift Wrapping Included</span>
            <span className="flex items-center gap-1">💳 All Major Cards Accepted</span>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-gray-500">
          <p>© 2026 Pass the Parcel. Made with <Heart size={12} className="inline text-primary-400" /> in Australia.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

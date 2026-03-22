import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Check, ChevronRight, Truck, Shield, RefreshCw } from 'lucide-react';
import { products, reviews } from '../data/products';
import { useCart } from '../context/CartContext';
import StarRating from '../components/StarRating';
import ProductCard from '../components/ProductCard';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = products.find((p) => p.id === id);
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [customization, setCustomization] = useState<Record<string, string>>({});
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center py-20">
        <span className="text-6xl mb-4">😢</span>
        <h1 className="font-display text-3xl text-gray-600 mb-4">Parcel not found!</h1>
        <Link to="/shop" className="btn-primary">Back to Shop</Link>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.id !== product.id && (p.audience.some(a => product.audience.includes(a)) || p.category === product.category))
    .slice(0, 3);

  const productReviews = reviews.filter((_, i) => i < 3);

  const handleAddToCart = () => {
    addToCart(product, qty, customization);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, qty, customization);
    navigate('/checkout');
  };

  const categoryLabel = {
    'off-the-shelf': 'Off the Shelf',
    'customized': 'Customised',
    'surprise': 'Surprise',
  }[product.category];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 text-sm text-gray-500">
          <Link to="/" className="hover:text-primary-600 transition-colors">Home</Link>
          <ChevronRight size={14} />
          <Link to="/shop" className="hover:text-primary-600 transition-colors">Shop</Link>
          <ChevronRight size={14} />
          <Link to={`/shop?category=${product.category}`} className="hover:text-primary-600 transition-colors capitalize">
            {categoryLabel}
          </Link>
          <ChevronRight size={14} />
          <span className="text-gray-700 font-semibold truncate">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-10 mb-16">
          {/* Left: Image Gallery */}
          <div>
            {/* Main image */}
            <div className={`rounded-3xl bg-gradient-to-br ${product.images[activeImage].bg} h-80 md:h-96 flex items-center justify-center mb-4 relative overflow-hidden pattern-dots shadow-lg`}>
              {product.badge && (
                <span className={`absolute top-4 left-4 badge text-sm ${product.badgeColor}`}>
                  {product.badge}
                </span>
              )}
              {product.originalPrice && (
                <div className="absolute top-4 right-4 bg-red-500 text-white text-sm font-black px-3 py-1 rounded-full">
                  -{Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                </div>
              )}
              <span className="text-9xl md:text-[10rem] filter drop-shadow-2xl animate-float">
                {product.images[activeImage].emoji}
              </span>
              <div className="absolute bottom-4 left-4 bg-white/80 backdrop-blur rounded-xl px-3 py-1 text-sm font-bold text-gray-700">
                {product.images[activeImage].label}
              </div>
            </div>
            {/* Thumbnails */}
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`flex-1 rounded-2xl h-20 flex items-center justify-center text-3xl bg-gradient-to-br ${img.bg} transition-all duration-200 ${
                    activeImage === i ? 'ring-3 ring-primary-500 scale-105 shadow-md' : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  {img.emoji}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Info */}
          <div>
            {/* Category + New badges */}
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="badge text-xs bg-primary-100 text-primary-700 capitalize">{categoryLabel}</span>
              {product.isNew && <span className="badge text-xs bg-fun-mint text-white">New!</span>}
              {product.isBestseller && <span className="badge text-xs bg-fun-orange text-white">Bestseller</span>}
              {product.audience.includes('kids') && <span className="badge text-xs bg-yellow-100 text-yellow-700">🎂 Kids</span>}
              {product.audience.includes('bachelor') && <span className="badge text-xs bg-pink-100 text-pink-700">💍 Hen/Bucks</span>}
              {product.audience.includes('work') && <span className="badge text-xs bg-blue-100 text-blue-700">💼 Work</span>}
            </div>

            <h1 className="font-display text-4xl md:text-5xl text-gray-900 leading-tight mb-3">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-4">
              <StarRating rating={product.rating} showValue reviewCount={product.reviewCount} />
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-5">
              <span className="font-display text-4xl text-primary-600">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <>
                  <span className="text-xl text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
                  <span className="badge bg-red-100 text-red-600">Save ${(product.originalPrice - product.price).toFixed(2)}</span>
                </>
              )}
            </div>

            <p className="text-gray-600 mb-5 leading-relaxed">{product.longDescription}</p>

            {/* Key info pills */}
            <div className="flex flex-wrap gap-3 mb-6">
              <span className="flex items-center gap-1.5 bg-gray-100 text-gray-700 px-3 py-2 rounded-full text-sm font-semibold">
                👥 {product.playerCount}
              </span>
              {product.ageRange && (
                <span className="flex items-center gap-1.5 bg-gray-100 text-gray-700 px-3 py-2 rounded-full text-sm font-semibold">
                  🎂 Ages {product.ageRange}
                </span>
              )}
              {product.inStock ? (
                <span className="flex items-center gap-1.5 bg-green-100 text-green-700 px-3 py-2 rounded-full text-sm font-semibold">
                  <Check size={14} /> In Stock
                </span>
              ) : (
                <span className="flex items-center gap-1.5 bg-red-100 text-red-600 px-3 py-2 rounded-full text-sm font-semibold">
                  Out of Stock
                </span>
              )}
            </div>

            {/* Customization Options */}
            {product.customizationOptions && product.customizationOptions.length > 0 && (
              <div className="bg-purple-50 border border-purple-100 rounded-2xl p-5 mb-6">
                <h3 className="font-display text-xl text-purple-800 mb-4 flex items-center gap-2">
                  ✏️ Personalise Your Parcel
                </h3>
                <div className="space-y-4">
                  {product.customizationOptions.map((opt) => (
                    <div key={opt.id}>
                      <label className="label text-purple-700">{opt.label}</label>
                      {opt.type === 'text' ? (
                        <input
                          type="text"
                          placeholder={opt.placeholder}
                          value={customization[opt.id] || ''}
                          onChange={(e) => setCustomization((prev) => ({ ...prev, [opt.id]: e.target.value }))}
                          className="input-field border-purple-200 focus:border-purple-400"
                        />
                      ) : opt.type === 'select' ? (
                        <select
                          value={customization[opt.id] || ''}
                          onChange={(e) => setCustomization((prev) => ({ ...prev, [opt.id]: e.target.value }))}
                          className="input-field border-purple-200 focus:border-purple-400 cursor-pointer"
                        >
                          <option value="">Select an option</option>
                          {opt.options?.map((o) => (
                            <option key={o} value={o}>{o}</option>
                          ))}
                        </select>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity + Add to Cart */}
            <div className="flex items-center gap-4 mb-4">
              {/* Qty */}
              <div className="flex items-center gap-2 bg-gray-100 rounded-full px-2 py-1.5">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-600 hover:text-primary-600 font-bold text-lg shadow-sm hover:shadow transition-all"
                >
                  −
                </button>
                <span className="w-8 text-center font-bold text-gray-800">{qty}</span>
                <button
                  onClick={() => setQty(qty + 1)}
                  className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-600 hover:text-primary-600 font-bold text-lg shadow-sm hover:shadow transition-all"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`flex-1 flex items-center justify-center gap-2 font-bold py-3.5 px-6 rounded-full transition-all duration-200 text-base ${
                  added
                    ? 'bg-fun-mint text-white'
                    : product.inStock
                    ? 'bg-primary-500 hover:bg-primary-600 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                {added ? (
                  <>
                    <Check size={18} /> Added to Cart!
                  </>
                ) : (
                  <>
                    <ShoppingCart size={18} /> Add to Cart — ${(product.price * qty).toFixed(2)}
                  </>
                )}
              </button>
            </div>

            <button
              onClick={handleBuyNow}
              disabled={!product.inStock}
              className="w-full bg-gradient-to-r from-fun-orange to-primary-500 hover:from-orange-500 hover:to-primary-600 text-white font-bold py-3.5 px-6 rounded-full transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 text-base mb-5"
            >
              Buy Now 🎉
            </button>

            {/* Trust */}
            <div className="grid grid-cols-3 gap-3 text-center text-xs">
              <div className="flex flex-col items-center gap-1 text-gray-500">
                <Truck size={18} className="text-secondary-500" />
                <span className="font-semibold">Fast Dispatch</span>
              </div>
              <div className="flex flex-col items-center gap-1 text-gray-500">
                <Shield size={18} className="text-fun-mint" />
                <span className="font-semibold">Safe Checkout</span>
              </div>
              <div className="flex flex-col items-center gap-1 text-gray-500">
                <RefreshCw size={18} className="text-fun-purple" />
                <span className="font-semibold">Easy Returns</span>
              </div>
            </div>
          </div>
        </div>

        {/* What's Included + Reviews */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* What's included */}
          <div className="bg-white rounded-3xl p-7 shadow-sm">
            <h2 className="font-display text-2xl text-gray-900 mb-5">What's Included 🎁</h2>
            <ul className="space-y-3">
              {product.includes.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-fun-mint flex items-center justify-center flex-shrink-0">
                    <Check size={14} className="text-white" />
                  </span>
                  <span className="text-gray-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Audience info */}
          <div className="bg-gradient-to-br from-primary-50 to-purple-50 rounded-3xl p-7 border border-primary-100">
            <h2 className="font-display text-2xl text-gray-900 mb-5">Perfect For 🌟</h2>
            <div className="space-y-3">
              {product.audience.includes('kids') && (
                <div className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm">
                  <span className="text-3xl">🎂</span>
                  <div>
                    <p className="font-bold text-gray-800">Kids' Birthdays</p>
                    <p className="text-sm text-gray-500">Ages 4–8, fun and age-appropriate</p>
                  </div>
                </div>
              )}
              {product.audience.includes('bachelor') && (
                <div className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm">
                  <span className="text-3xl">💍</span>
                  <div>
                    <p className="font-bold text-gray-800">Hen & Bucks Parties</p>
                    <p className="text-sm text-gray-500">Cheeky fun for the bride/groom's crew</p>
                  </div>
                </div>
              )}
              {product.audience.includes('work') && (
                <div className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm">
                  <span className="text-3xl">💼</span>
                  <div>
                    <p className="font-bold text-gray-800">Work Events</p>
                    <p className="text-sm text-gray-500">Inclusive and professional fun</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mb-16">
          <h2 className="font-display text-3xl text-gray-900 mb-6">Customer Reviews ⭐</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {productReviews.map((review) => (
              <div key={review.id} className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-300 to-purple-400 flex items-center justify-center text-lg font-bold text-white">
                    {review.author.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-gray-800 text-sm">{review.author}</p>
                    <p className="text-xs text-gray-400">{review.date}</p>
                  </div>
                </div>
                <StarRating rating={review.rating} size={14} />
                <p className="text-gray-600 text-sm mt-3 leading-relaxed">"{review.comment}"</p>
              </div>
            ))}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="font-display text-3xl text-gray-900 mb-6">You Might Also Like 🎁</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

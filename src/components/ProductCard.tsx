import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import type { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export default function ProductCard({ product, compact = false }: ProductCardProps) {
  const { addToCart } = useCart();

  const categoryLabel = {
    'off-the-shelf': 'Off the Shelf',
    'customized': 'Customised',
    'surprise': 'Surprise',
  }[product.category];

  const categoryColor = {
    'off-the-shelf': 'bg-secondary-100 text-secondary-700',
    'customized': 'bg-purple-100 text-purple-700',
    'surprise': 'bg-orange-100 text-orange-700',
  }[product.category];

  return (
    <div className="card group flex flex-col h-full">
      {/* Image area */}
      <Link to={`/product/${product.id}`} className="block relative">
        <div className={`relative h-48 bg-gradient-to-br ${product.colorScheme} flex items-center justify-center pattern-dots overflow-hidden`}>
          {/* Floating emoji */}
          <span className="text-8xl filter drop-shadow-lg group-hover:scale-110 transition-transform duration-300 animate-float">
            {product.emoji}
          </span>

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1">
            {product.badge && (
              <span className={`badge text-xs ${product.badgeColor}`}>
                {product.badge}
              </span>
            )}
            {product.isNew && !product.badge && (
              <span className="badge text-xs bg-fun-mint text-white">New!</span>
            )}
          </div>

          {product.originalPrice && (
            <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-black px-2 py-1 rounded-full">
              -{Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
            </div>
          )}

          {/* Category pill overlay */}
          <div className="absolute bottom-3 left-3">
            <span className={`badge text-xs ${categoryColor} shadow-sm`}>{categoryLabel}</span>
          </div>
        </div>
      </Link>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <Link to={`/product/${product.id}`} className="group/title">
          <h3 className={`font-display text-gray-900 group-hover/title:text-primary-600 transition-colors leading-tight mb-1 ${compact ? 'text-lg' : 'text-xl'}`}>
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={13}
                className={star <= Math.floor(product.rating) ? 'text-fun-yellow fill-fun-yellow' : 'text-gray-200 fill-gray-200'}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500 font-semibold">
            {product.rating} ({product.reviewCount})
          </span>
        </div>

        {!compact && (
          <p className="text-sm text-gray-500 mb-3 line-clamp-2 flex-1">
            {product.description}
          </p>
        )}

        {/* Player count + age */}
        <div className="flex flex-wrap gap-2 mb-3">
          <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full font-semibold">
            👥 {product.playerCount}
          </span>
          {product.ageRange && (
            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full font-semibold">
              🎂 {product.ageRange}
            </span>
          )}
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-100">
          <div>
            <span className="text-2xl font-display text-primary-600">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through ml-2">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>
          <button
            onClick={() => addToCart(product)}
            className="flex items-center gap-1.5 bg-primary-500 hover:bg-primary-600 text-white text-sm font-bold py-2 px-3 rounded-full transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
          >
            <ShoppingCart size={14} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

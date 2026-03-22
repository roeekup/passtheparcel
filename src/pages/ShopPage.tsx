import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import type { ProductCategory, AudienceType } from '../types';

const categoryFilters: { value: ProductCategory | 'all'; label: string; emoji: string; desc: string }[] = [
  { value: 'all', label: 'All Parcels', emoji: '🎁', desc: 'Show everything' },
  { value: 'off-the-shelf', label: 'Off the Shelf', emoji: '📦', desc: 'Ready to go' },
  { value: 'customized', label: 'Customised', emoji: '✏️', desc: 'Made for you' },
  { value: 'surprise', label: 'Surprise Me!', emoji: '🎭', desc: 'Mystery fun' },
];

const audienceFilters: { value: AudienceType | 'all'; label: string; emoji: string }[] = [
  { value: 'all', label: 'All Occasions', emoji: '🌟' },
  { value: 'kids', label: "Kids' Birthdays", emoji: '🎂' },
  { value: 'bachelor', label: 'Hen & Bucks', emoji: '💍' },
  { value: 'work', label: 'Work Events', emoji: '💼' },
];

const sortOptions = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'new', label: 'New Arrivals' },
];

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('popular');

  const categoryParam = searchParams.get('category') || 'all';
  const audienceParam = searchParams.get('audience') || 'all';

  const setCategory = (val: string) => {
    const params = new URLSearchParams(searchParams);
    if (val === 'all') params.delete('category');
    else params.set('category', val);
    setSearchParams(params);
  };

  const setAudience = (val: string) => {
    const params = new URLSearchParams(searchParams);
    if (val === 'all') params.delete('audience');
    else params.set('audience', val);
    setSearchParams(params);
  };

  const filtered = useMemo(() => {
    let result = [...products];

    if (categoryParam !== 'all') {
      result = result.filter((p) => p.category === categoryParam);
    }
    if (audienceParam !== 'all') {
      result = result.filter((p) => p.audience.includes(audienceParam as AudienceType) || p.audience.includes('all'));
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.includes(q)
      );
    }

    switch (sortBy) {
      case 'price-asc': return result.sort((a, b) => a.price - b.price);
      case 'price-desc': return result.sort((a, b) => b.price - a.price);
      case 'rating': return result.sort((a, b) => b.rating - a.rating);
      case 'new': return result.sort((a) => (a.isNew ? -1 : 1));
      default: return result.sort((a, b) => b.reviewCount - a.reviewCount);
    }
  }, [categoryParam, audienceParam, search, sortBy]);

  const activeFilterCount = (categoryParam !== 'all' ? 1 : 0) + (audienceParam !== 'all' ? 1 : 0);

  const pageTitle = () => {
    const catLabel = categoryFilters.find(c => c.value === categoryParam)?.label;
    const audLabel = audienceFilters.find(a => a.value === audienceParam)?.label;
    if (categoryParam === 'all' && audienceParam === 'all') return 'All Parcels';
    if (categoryParam !== 'all' && audienceParam !== 'all') return `${catLabel} for ${audLabel}`;
    if (categoryParam !== 'all') return catLabel!;
    return `${audLabel} Parcels`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Page Header */}
      <div className="bg-gradient-to-br from-primary-500 to-fun-purple text-white py-12 relative overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl md:text-5xl text-white mb-2">
            {pageTitle()} 🎁
          </h1>
          <p className="text-primary-100 text-lg">
            {filtered.length} parcel{filtered.length !== 1 ? 's' : ''} ready to make your party legendary!
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Category Pills */}
        <div className="flex flex-wrap gap-3 mb-6">
          {categoryFilters.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setCategory(cat.value)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full font-bold text-sm transition-all duration-200 ${
                categoryParam === cat.value
                  ? 'bg-primary-500 text-white shadow-md'
                  : 'bg-white text-gray-600 border-2 border-gray-200 hover:border-primary-300 hover:text-primary-600'
              }`}
            >
              <span>{cat.emoji}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Audience + search + sort row */}
        <div className="flex flex-wrap gap-3 mb-6 items-center justify-between">
          {/* Audience pills */}
          <div className="flex flex-wrap gap-2">
            {audienceFilters.map((aud) => (
              <button
                key={aud.value}
                onClick={() => setAudience(aud.value)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  audienceParam === aud.value
                    ? 'bg-fun-purple text-white shadow-sm'
                    : 'bg-white text-gray-500 border border-gray-200 hover:border-purple-300 hover:text-purple-600'
                }`}
              >
                <span>{aud.emoji}</span>
                {aud.label}
              </button>
            ))}
          </div>

          {/* Search + Sort */}
          <div className="flex items-center gap-3 ml-auto">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search parcels..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 pr-4 py-2 border-2 border-gray-200 rounded-full text-sm focus:outline-none focus:border-primary-400 transition-colors bg-white w-44"
              />
              {search && (
                <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  <X size={14} />
                </button>
              )}
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border-2 border-gray-200 rounded-full px-4 py-2 text-sm text-gray-600 focus:outline-none focus:border-primary-400 transition-colors bg-white cursor-pointer"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Active filter chips */}
        {activeFilterCount > 0 && (
          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm text-gray-500 font-semibold">Active filters:</span>
            {categoryParam !== 'all' && (
              <button
                onClick={() => setCategory('all')}
                className="flex items-center gap-1 bg-primary-100 text-primary-700 text-xs font-bold px-3 py-1 rounded-full hover:bg-primary-200 transition-colors"
              >
                {categoryFilters.find(c => c.value === categoryParam)?.label}
                <X size={12} />
              </button>
            )}
            {audienceParam !== 'all' && (
              <button
                onClick={() => setAudience('all')}
                className="flex items-center gap-1 bg-purple-100 text-purple-700 text-xs font-bold px-3 py-1 rounded-full hover:bg-purple-200 transition-colors"
              >
                {audienceFilters.find(a => a.value === audienceParam)?.label}
                <X size={12} />
              </button>
            )}
            <button
              onClick={() => { setCategory('all'); setAudience('all'); setSearch(''); }}
              className="text-xs text-gray-400 hover:text-red-500 font-semibold transition-colors ml-1"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Results count */}
        <p className="text-sm text-gray-500 mb-6">
          Showing <span className="font-bold text-gray-700">{filtered.length}</span> parcel{filtered.length !== 1 ? 's' : ''}
        </p>

        {/* Product Grid */}
        {filtered.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <span className="text-6xl block mb-4">😢</span>
            <h3 className="font-display text-2xl text-gray-500 mb-2">No parcels found!</h3>
            <p className="text-gray-400 mb-6">Try adjusting your filters or search term.</p>
            <button
              onClick={() => { setCategory('all'); setAudience('all'); setSearch(''); }}
              className="btn-outline"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Promo Banner */}
        <div className="mt-16 rounded-3xl bg-gradient-to-r from-primary-500 to-fun-purple p-8 text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 pattern-dots opacity-20" />
          <div className="relative">
            <h2 className="font-display text-3xl text-white mb-2">Can't decide? 🤔</h2>
            <p className="text-primary-100 mb-5">Try our Surprise Me! range and let our experts choose the perfect parcel for you!</p>
            <button
              onClick={() => { setCategory('surprise'); setAudience('all'); }}
              className="bg-white text-primary-600 font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5 inline-block"
            >
              Surprise Me! 🎭
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

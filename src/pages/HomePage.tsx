import { Link } from 'react-router-dom';
import { ArrowRight, Star, Truck, Shield, RefreshCw, Sparkles } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, reviews } from '../data/products';
import StarRating from '../components/StarRating';

const audienceCards = [
  {
    emoji: '🎂',
    title: 'Kids Birthdays',
    subtitle: 'Ages 4–8',
    description: "Colourful, safe, and packed with age-appropriate prizes that'll have little ones squealing with delight!",
    color: 'from-yellow-400 to-orange-400',
    bg: 'bg-gradient-to-br from-yellow-50 to-orange-50',
    border: 'border-orange-200',
    link: '/shop?audience=kids',
    tag: 'Most Popular',
    tagColor: 'bg-fun-orange text-white',
  },
  {
    emoji: '💍',
    title: 'Hen & Bucks Parties',
    subtitle: 'Bride + Groom Crew',
    description: 'Cheeky dares, hilarious prizes, and personalised fun for the ultimate pre-wedding celebration!',
    color: 'from-pink-500 to-rose-500',
    bg: 'bg-gradient-to-br from-pink-50 to-rose-50',
    border: 'border-pink-200',
    link: '/shop?audience=bachelor',
    tag: 'Party Hit',
    tagColor: 'bg-primary-500 text-white',
  },
  {
    emoji: '💼',
    title: 'Work & Team Events',
    subtitle: 'Office All-Stars',
    description: 'Inclusive, professionally fun parcels that bring teams together — from small team lunches to big company days.',
    color: 'from-blue-500 to-indigo-500',
    bg: 'bg-gradient-to-br from-blue-50 to-indigo-50',
    border: 'border-blue-200',
    link: '/shop?audience=work',
    tag: 'Team Building',
    tagColor: 'bg-secondary-500 text-white',
  },
];

const howItWorks = [
  { emoji: '🛒', step: '1', title: 'Choose Your Parcel', desc: 'Browse our three ranges — off-the-shelf, customised, or surprise. There\'s something for every occasion!' },
  { emoji: '✏️', step: '2', title: 'Personalise It', desc: 'For customised orders, add names, themes, and special messages. We\'ll make it uniquely yours!' },
  { emoji: '📦', step: '3', title: 'We Pack & Dispatch', desc: 'Our team handcrafts every parcel with care and ships it fast. Free delivery on orders over $75!' },
  { emoji: '🎉', step: '4', title: 'Play & Celebrate!', desc: 'Unwrap the fun! Every layer reveals a new surprise — sit back and enjoy the smiles!' },
];

export default function HomePage() {
  const featuredProducts = products.filter((p) => p.isBestseller || p.isNew).slice(0, 4);
  const bestsellers = products.filter((p) => p.isBestseller);

  return (
    <div className="min-h-screen">
      {/* ─── HERO ─── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-purple-50 to-blue-50 confetti-bg">
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-primary-200 rounded-full opacity-20 -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary-200 rounded-full opacity-20 translate-y-1/2 -translate-x-1/4" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-purple-200 rounded-full opacity-10 -translate-x-1/2 -translate-y-1/2" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text */}
            <div>
              <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm border border-primary-100 mb-6">
                <Sparkles size={16} className="text-primary-500" />
                <span className="text-sm font-bold text-primary-600">🎉 Australia's #1 Party Parcel Shop</span>
              </div>
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-gray-900 leading-tight mb-4">
                Make Every{' '}
                <span className="gradient-text">Party</span>
                <br />
                Unforgettable!
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed max-w-lg">
                From kids' birthdays to hen parties and work events — our handcrafted pass the parcels are bursting with surprises, laughs, and memories waiting to happen! 🎁
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <Link to="/shop" className="btn-primary text-base px-8 py-4 text-lg">
                  Shop Now 🎁
                </Link>
                <Link to="/shop?category=customized" className="btn-outline text-base px-8 py-4 text-lg">
                  Customise Mine ✏️
                </Link>
              </div>
              {/* Social proof */}
              <div className="flex items-center gap-4">
                <div className="flex -space-x-2">
                  {['🧑', '👩', '👦', '👧', '🧔'].map((e, i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-300 to-purple-400 border-2 border-white flex items-center justify-center text-sm">
                      {e}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map(s => <Star key={s} size={14} className="text-fun-yellow fill-fun-yellow" />)}
                    <span className="text-sm font-bold text-gray-700 ml-1">4.9</span>
                  </div>
                  <p className="text-xs text-gray-500">Loved by 2,000+ happy customers</p>
                </div>
              </div>
            </div>

            {/* Hero visual */}
            <div className="relative flex items-center justify-center">
              <div className="relative">
                {/* Central big emoji */}
                <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-primary-400 to-fun-purple flex items-center justify-center shadow-2xl animate-float">
                  <span className="text-8xl md:text-9xl">🎁</span>
                </div>

                {/* Orbiting emojis */}
                <div className="absolute -top-6 -right-6 w-16 h-16 rounded-full bg-gradient-to-br from-yellow-300 to-orange-400 flex items-center justify-center text-3xl shadow-lg animate-bounce">
                  🎉
                </div>
                <div className="absolute -bottom-4 -left-8 w-14 h-14 rounded-full bg-gradient-to-br from-green-300 to-teal-400 flex items-center justify-center text-2xl shadow-lg animate-wiggle">
                  ⭐
                </div>
                <div className="absolute top-1/2 -left-12 w-12 h-12 rounded-full bg-gradient-to-br from-pink-300 to-rose-400 flex items-center justify-center text-2xl shadow-lg animate-bounce delay-150">
                  🦄
                </div>
                <div className="absolute -top-2 left-8 w-12 h-12 rounded-full bg-gradient-to-br from-blue-300 to-indigo-400 flex items-center justify-center text-2xl shadow-lg animate-wiggle delay-300">
                  🎈
                </div>
                <div className="absolute bottom-2 -right-10 w-14 h-14 rounded-full bg-gradient-to-br from-purple-300 to-pink-400 flex items-center justify-center text-2xl shadow-lg animate-float delay-500">
                  🍬
                </div>

                {/* Floating tag */}
                <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-white rounded-2xl shadow-lg px-4 py-2 text-center border border-gray-100">
                  <p className="text-xs text-gray-500 font-semibold">Starting from</p>
                  <p className="font-display text-2xl text-primary-600">$24.99</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CATEGORY HIGHLIGHTS ─── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">Three Ways to Party</h2>
          <p className="section-subtitle">Choose the parcel style that's right for you — or mix and match!</p>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                emoji: '📦',
                title: 'Off the Shelf',
                subtitle: 'Ready to Go!',
                desc: 'Grab and go! Beautifully curated parcels ready to play right out of the box. Perfect when you need something amazing, fast.',
                gradient: 'from-secondary-500 to-teal-500',
                bg: 'from-secondary-50 to-teal-50',
                link: '/shop?category=off-the-shelf',
                features: ['Instant dispatch', 'Curated prizes', 'Full instructions'],
              },
              {
                emoji: '✏️',
                title: 'Customised',
                subtitle: 'Made for You!',
                desc: 'Add names, themes, personal messages, and more. Our team handcrafts your one-of-a-kind parcel with love.',
                gradient: 'from-primary-500 to-fun-purple',
                bg: 'from-primary-50 to-purple-50',
                link: '/shop?category=customized',
                features: ['Personalised layers', 'Custom themes', 'Name on every prize'],
              },
              {
                emoji: '🎭',
                title: 'Surprise Me!',
                subtitle: 'Mystery Magic!',
                desc: 'Trust our party experts! We\'ll curate the perfect mystery parcel — you won\'t know what\'s inside until the big reveal!',
                gradient: 'from-fun-orange to-red-500',
                bg: 'from-orange-50 to-red-50',
                link: '/shop?category=surprise',
                features: ['Mystery theme', 'Guaranteed wow-factor', 'Double the surprise'],
              },
            ].map((cat) => (
              <div key={cat.title} className={`relative rounded-2xl bg-gradient-to-br ${cat.bg} border border-gray-100 p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group`}>
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center text-3xl mb-4 shadow-md group-hover:scale-110 transition-transform`}>
                  {cat.emoji}
                </div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">{cat.subtitle}</div>
                <h3 className="font-display text-2xl text-gray-900 mb-2">{cat.title}</h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{cat.desc}</p>
                <ul className="space-y-1 mb-5">
                  {cat.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="text-fun-mint font-bold">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to={cat.link}
                  className={`inline-flex items-center gap-2 bg-gradient-to-r ${cat.gradient} text-white font-bold text-sm py-2.5 px-5 rounded-full shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5`}
                >
                  Shop {cat.title} <ArrowRight size={15} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── AUDIENCE SECTION ─── */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-purple-50 confetti-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">A Parcel for Every Occasion</h2>
          <p className="section-subtitle">Whether you're throwing a unicorn party or a corporate shindig, we've got you covered!</p>

          <div className="grid md:grid-cols-3 gap-6">
            {audienceCards.map((card) => (
              <Link
                key={card.title}
                to={card.link}
                className={`relative rounded-2xl ${card.bg} border ${card.border} p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group block text-center`}
              >
                {/* Tag */}
                <span className={`badge text-xs ${card.tagColor} mb-4 inline-block`}>{card.tag}</span>

                <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${card.color} flex items-center justify-center text-4xl mb-4 mx-auto shadow-lg group-hover:scale-110 transition-transform`}>
                  {card.emoji}
                </div>
                <h3 className="font-display text-2xl text-gray-900 mb-1">{card.title}</h3>
                <p className="text-sm text-gray-500 font-semibold mb-3">{card.subtitle}</p>
                <p className="text-gray-600 text-sm leading-relaxed mb-5">{card.description}</p>
                <span className={`inline-flex items-center gap-2 bg-gradient-to-r ${card.color} text-white font-bold text-sm py-2.5 px-5 rounded-full shadow-md`}>
                  Shop Now <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURED PRODUCTS ─── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-gray-900 mb-1">Fan Favourites 🌟</h2>
              <p className="text-gray-500">Our most loved parcels, chosen by real customers</p>
            </div>
            <Link to="/shop" className="hidden md:flex items-center gap-2 text-primary-600 font-bold hover:text-primary-700 transition-colors">
              View all <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-8 md:hidden">
            <Link to="/shop" className="btn-outline">View All Parcels →</Link>
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="py-16 bg-gradient-to-br from-primary-600 to-fun-purple text-white relative overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl md:text-4xl text-center text-white mb-3">How It Works</h2>
          <p className="text-center text-primary-200 mb-12 text-lg">From click to celebration in 4 simple steps!</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorks.map((step) => (
              <div key={step.step} className="text-center">
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-3xl mb-4 mx-auto border-2 border-white/30">
                  {step.emoji}
                </div>
                <div className="inline-block bg-white/20 text-white text-xs font-black px-3 py-1 rounded-full mb-3">
                  STEP {step.step}
                </div>
                <h3 className="font-display text-xl text-white mb-2">{step.title}</h3>
                <p className="text-primary-100 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/shop" className="bg-white text-primary-600 hover:bg-primary-50 font-bold py-4 px-10 rounded-full shadow-xl hover:shadow-2xl transition-all duration-200 inline-block text-lg">
              Start Shopping 🎁
            </Link>
          </div>
        </div>
      </section>

      {/* ─── TRUST SIGNALS ─── */}
      <section className="py-10 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: <Truck size={28} />, title: 'Fast Delivery', desc: 'Next-day dispatch on orders placed before 2pm', color: 'text-secondary-500' },
              { icon: <Shield size={28} />, title: 'Safe & Secure', desc: 'SSL encrypted checkout & trusted payment methods', color: 'text-fun-mint' },
              { icon: <Star size={28} />, title: '4.9★ Rating', desc: 'Over 2,000 glowing reviews from happy customers', color: 'text-fun-yellow' },
              { icon: <RefreshCw size={28} />, title: 'Easy Returns', desc: 'Not happy? Easy 30-day returns, no questions asked', color: 'text-fun-purple' },
            ].map((t) => (
              <div key={t.title} className="flex flex-col items-center gap-2">
                <div className={`${t.color}`}>{t.icon}</div>
                <h4 className="font-display text-lg text-gray-900">{t.title}</h4>
                <p className="text-xs text-gray-500 leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── REVIEWS ─── */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">What Our Customers Say 💬</h2>
          <p className="section-subtitle">Real reviews from real party people!</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <div key={review.id} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-300 to-purple-400 flex items-center justify-center text-lg font-bold text-white">
                      {review.author.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-gray-800 text-sm">{review.author}</p>
                      <p className="text-xs text-gray-400">{review.date}</p>
                    </div>
                  </div>
                  <span className="badge text-xs bg-primary-50 text-primary-600">{review.audience}</span>
                </div>
                <StarRating rating={review.rating} size={14} />
                <p className="text-gray-600 text-sm mt-3 leading-relaxed">"{review.comment}"</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <div className="inline-flex items-center gap-3 bg-white rounded-2xl px-8 py-4 shadow-md">
              <div className="flex">
                {[1,2,3,4,5].map(s => <Star key={s} size={20} className="text-fun-yellow fill-fun-yellow" />)}
              </div>
              <div className="text-left">
                <p className="font-display text-xl text-gray-800">4.9 out of 5</p>
                <p className="text-sm text-gray-500">Based on 1,500+ reviews</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── BESTSELLERS STRIP ─── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-gray-900 mb-1">Bestsellers 🏆</h2>
              <p className="text-gray-500">The parcels everyone is talking about!</p>
            </div>
            <Link to="/shop" className="hidden md:flex items-center gap-2 text-primary-600 font-bold hover:text-primary-700 transition-colors">
              All products <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {bestsellers.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* ─── CTA BANNER ─── */}
      <section className="py-14 bg-gradient-to-r from-fun-yellow via-fun-orange to-primary-500 relative overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-20" />
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-display text-4xl md:text-5xl text-white mb-4">Ready to Party? 🎉</h2>
          <p className="text-white/90 text-lg mb-8">
            Order by 2pm and get next-day dispatch! Free delivery on orders over $75.
          </p>
          <Link
            to="/shop"
            className="bg-white text-fun-orange hover:bg-orange-50 font-display text-xl py-4 px-12 rounded-full shadow-xl hover:shadow-2xl transition-all duration-200 inline-block"
          >
            Shop All Parcels 🎁
          </Link>
        </div>
      </section>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight, Package, Mail, Clock } from 'lucide-react';

export default function OrderConfirmationPage() {
  const orderNumber = `PTP-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
  const estimatedDate = new Date();
  estimatedDate.setDate(estimatedDate.getDate() + 3);
  const dateStr = estimatedDate.toLocaleDateString('en-AU', { weekday: 'long', day: 'numeric', month: 'long' });

  const nextSteps = [
    { emoji: '📧', title: 'Confirmation Email', desc: 'Check your inbox! A confirmation email is on its way.' },
    { emoji: '📦', title: 'We\'re Packing It!', desc: 'Our team is handcrafting your parcel with lots of love.' },
    { emoji: '🚚', title: 'On Its Way', desc: `Estimated delivery: ${dateStr}` },
    { emoji: '🎉', title: 'Party Time!', desc: 'Let the fun begin — have an amazing celebration!' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-primary-50 to-purple-50 confetti-bg">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16 text-center">
        {/* Success animation */}
        <div className="relative inline-block mb-8">
          <div className="w-28 h-28 rounded-full bg-gradient-to-br from-fun-mint to-secondary-500 flex items-center justify-center shadow-2xl mx-auto animate-bounce">
            <CheckCircle size={56} className="text-white" />
          </div>
          {/* Confetti dots */}
          {['🎉', '⭐', '🎈', '🎁', '✨'].map((e, i) => (
            <span
              key={i}
              className="absolute text-2xl animate-bounce"
              style={{
                top: `${['-10%', '-15%', '80%', '85%', '-5%'][i]}`,
                left: `${['80%', '-15%', '-20%', '85%', '40%'][i]}`,
                animationDelay: `${i * 0.15}s`,
              }}
            >
              {e}
            </span>
          ))}
        </div>

        {/* Headline */}
        <h1 className="font-display text-5xl md:text-6xl text-gray-900 mb-3">
          Order Placed! 🎁
        </h1>
        <p className="text-xl text-gray-600 mb-2">
          Woohoo! Your parcel is on its way to being legendary!
        </p>
        <div className="inline-flex items-center gap-2 bg-white rounded-full px-5 py-2 shadow-sm border border-gray-100 mb-10">
          <Package size={16} className="text-primary-500" />
          <span className="font-bold text-gray-700">Order #</span>
          <span className="font-display text-lg text-primary-600">{orderNumber}</span>
        </div>

        {/* Next Steps */}
        <div className="bg-white rounded-3xl p-8 shadow-md mb-8 text-left">
          <h2 className="font-display text-2xl text-gray-900 text-center mb-6">What Happens Next?</h2>
          <div className="space-y-4">
            {nextSteps.map((step, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-100 to-purple-100 flex items-center justify-center text-2xl flex-shrink-0 shadow-sm">
                  {step.emoji}
                </div>
                <div>
                  <p className="font-bold text-gray-900">{step.title}</p>
                  <p className="text-sm text-gray-500">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery estimate */}
        <div className="bg-gradient-to-r from-secondary-50 to-teal-50 border border-secondary-100 rounded-2xl p-5 mb-8 flex items-center gap-4">
          <Clock size={32} className="text-secondary-500 flex-shrink-0" />
          <div className="text-left">
            <p className="font-bold text-gray-800">Estimated Delivery</p>
            <p className="text-secondary-700 font-display text-xl">{dateStr}</p>
            <p className="text-xs text-gray-500 mt-0.5">You'll receive tracking details via email</p>
          </div>
        </div>

        {/* Email reminder */}
        <div className="bg-primary-50 border border-primary-100 rounded-2xl p-5 mb-10 flex items-center gap-4">
          <Mail size={28} className="text-primary-500 flex-shrink-0" />
          <div className="text-left">
            <p className="font-bold text-primary-800">Confirmation Email Sent!</p>
            <p className="text-sm text-primary-600">Check your inbox (and spam folder) for your order confirmation and receipt.</p>
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/shop"
            className="btn-primary flex items-center justify-center gap-2 text-base py-4 px-8"
          >
            Shop More <ArrowRight size={18} />
          </Link>
          <Link
            to="/"
            className="btn-outline flex items-center justify-center gap-2 text-base py-4 px-8"
          >
            Go Home 🏠
          </Link>
        </div>

        {/* Share */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-gray-500 text-sm mb-4">Love us? Share the joy! 🎉</p>
          <div className="flex justify-center gap-3">
            {[
              { label: '📘 Share on Facebook', color: 'bg-blue-500' },
              { label: '📸 Share on Instagram', color: 'bg-gradient-to-r from-purple-500 to-pink-500' },
              { label: '🐦 Share on X', color: 'bg-gray-900' },
            ].map((s) => (
              <button
                key={s.label}
                className={`${s.color} text-white text-xs font-bold px-4 py-2 rounded-full hover:opacity-90 transition-opacity`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

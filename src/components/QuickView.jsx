import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, ShoppingBag, Heart, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export default function QuickView({ product, onClose }) {
  const { addToCart } = useCart();
  const { toggle, isWishlisted } = useWishlist();
  const wishlisted = product ? isWishlisted(product.id) : false;

  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 backdrop-custom"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl mx-4 rounded-3xl overflow-hidden bg-white"
            style={{ boxShadow: '0 24px 80px rgba(107, 94, 255, 0.18)', border: '1px solid #f0f0ff' }}
            dir="rtl"
          >
            <div className="flex flex-col md:flex-row">
              {/* Image */}
              <div className="md:w-1/2 min-h-[300px] relative overflow-hidden bg-gray-50">
                <img
                  src={product.image}
                  alt={product.nameAr || product.name}
                  className="w-full h-full object-cover"
                />
                {product.badge && (
                  <span className={`badge-${product.badgeType} absolute top-3 right-3`}>
                    {product.badgeAr || product.badge}
                  </span>
                )}
              </div>

              {/* Info */}
              <div className="md:w-1/2 p-6 flex flex-col">
                <div className="flex items-start justify-between mb-1">
                  <span className="text-xs text-primary-500 font-bold uppercase capitalize">
                    {product.categoryAr || product.category}
                  </span>
                  <button
                    onClick={onClose}
                    className="w-8 h-8 rounded-xl flex items-center justify-center text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-all"
                  >
                    <X size={18} />
                  </button>
                </div>

                <h2 className="font-display text-xl font-bold text-gray-900 mb-3 leading-tight">
                  {product.nameAr || product.name}
                </h2>

                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-0.5 flex-row-reverse">
                    {[1,2,3,4,5].map(s => (
                      <Star key={s} size={13}
                        className={s <= Math.round(product.rating) ? 'star-filled fill-current' : 'star-empty'} />
                    ))}
                  </div>
                  <span className="text-xs text-gray-400">
                    {product.rating} ({product.reviews.toLocaleString('ar-EG')} تقييم)
                  </span>
                </div>

                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl font-bold text-gradient">{product.price.toFixed(2)} ر.س</span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-300 line-through">{product.originalPrice.toFixed(2)}</span>
                  )}
                </div>

                <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-3">
                  {product.descriptionAr || product.description}
                </p>

                {/* Feature tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {(product.featuresAr || product.features).slice(0, 3).map(f => (
                    <span key={f} className="feature-tag">{f}</span>
                  ))}
                </div>

                <div className="flex gap-3 mt-auto">
                  <button
                    onClick={() => { addToCart(product); onClose(); }}
                    className="btn-primary flex-1 flex items-center justify-center gap-2"
                  >
                    <ShoppingBag size={16} />
                    أضف للسلة
                  </button>
                  <button
                    onClick={() => toggle(product)}
                    className={`w-11 h-11 rounded-xl flex items-center justify-center border-2 transition-all duration-300 ${
                      wishlisted
                        ? 'bg-red-50 border-red-200 text-red-400'
                        : 'border-gray-200 text-gray-400 hover:border-red-200 hover:text-red-400 hover:bg-red-50'
                    }`}
                  >
                    <Heart size={18} className={wishlisted ? 'fill-current' : ''} />
                  </button>
                </div>

                <Link
                  to={`/products/${product.id}`}
                  onClick={onClose}
                  className="flex items-center justify-center gap-1 mt-3 text-sm text-gray-400 hover:text-primary-600 transition-colors"
                >
                  عرض التفاصيل الكاملة <ExternalLink size={13} />
                </Link>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

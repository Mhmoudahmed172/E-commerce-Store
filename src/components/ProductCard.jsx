import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Star, Eye, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(star => (
        <Star
          key={star}
          size={12}
          className={star <= Math.round(rating) ? 'star-filled fill-current' : 'star-empty'}
        />
      ))}
    </div>
  );
}

export default function ProductCard({ product, onQuickView }) {
  const [addingToCart, setAddingToCart] = useState(false);
  const [justAdded, setJustAdded]       = useState(false);
  const { addToCart }                   = useCart();
  const { toggle, isWishlisted }        = useWishlist();
  const wishlisted                      = isWishlisted(product.id);

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (addingToCart) return;
    setAddingToCart(true);
    addToCart(product);
    setTimeout(() => {
      setAddingToCart(false);
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 1500);
    }, 600);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="product-card group relative"
      dir="rtl"
    >
      {/* Image */}
      <Link to={`/products/${product.id}`} className="block relative overflow-hidden">
        <div className="aspect-square overflow-hidden relative bg-gray-50">
          <img
            src={product.image}
            alt={product.nameAr || product.name}
            className="w-full h-full object-cover product-img-zoom"
            loading="lazy"
          />
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
        </div>

        {/* Badges */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          {product.badge && (
            <span className={`badge-${product.badgeType}`}>
              {product.badgeAr || product.badge}
            </span>
          )}
          {discount && (
            <span className="badge bg-emerald-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">
              -{discount}٪
            </span>
          )}
        </div>

        {/* Quick Actions */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 -translate-x-12 group-hover:translate-x-0 transition-transform duration-300 ease-out">
          {/* Wishlist btn */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={e => { e.preventDefault(); e.stopPropagation(); toggle(product); }}
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 tooltip shadow-card ${
              wishlisted
                ? 'bg-red-400 text-white'
                : 'bg-white text-gray-500 hover:bg-red-50 hover:text-red-400'
            }`}
            data-tip={wishlisted ? 'إزالة من المفضلة' : 'أضف للمفضلة'}
          >
            <Heart size={15} className={wishlisted ? 'fill-current' : ''} />
          </motion.button>

          {/* Quick view btn */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={e => { e.preventDefault(); e.stopPropagation(); onQuickView && onQuickView(product); }}
            className="w-9 h-9 rounded-xl flex items-center justify-center bg-white text-gray-500 shadow-card hover:bg-primary-50 hover:text-primary-600 transition-all duration-300 tooltip"
            data-tip="معاينة سريعة"
          >
            <Eye size={15} />
          </motion.button>
        </div>

        {/* Low stock */}
        {product.stock <= 5 && (
          <div className="absolute bottom-3 right-3">
            <span className="px-2 py-1 rounded-lg text-xs font-bold text-orange-600 bg-orange-50 border border-orange-100">
              آخر {product.stock} قطع!
            </span>
          </div>
        )}
      </Link>

      {/* Info */}
      <div className="p-4">
        <span className="text-xs text-primary-500 font-semibold mb-1 block">
          {product.categoryAr || product.category}
        </span>

        <Link to={`/products/${product.id}`}>
          <h3 className="text-sm font-bold text-gray-800 hover:text-primary-600 transition-colors leading-snug mb-2 line-clamp-2">
            {product.nameAr || product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-2 mb-3">
          <StarRating rating={product.rating} />
          <span className="text-xs text-gray-400">
            ({product.reviews.toLocaleString('ar-EG')})
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-gradient">
              {product.price.toFixed(0)} <span className="text-sm">ر.س</span>
            </span>
            {product.originalPrice && (
              <span className="text-xs text-gray-300 line-through">
                {product.originalPrice.toFixed(0)}
              </span>
            )}
          </div>

          {/* Add to cart */}
          <motion.button
            whileTap={{ scale: 0.85 }}
            animate={addingToCart ? { scale: [1, 1.35, 1] } : {}}
            onClick={handleAddToCart}
            className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ripple tooltip"
            data-tip={justAdded ? 'تمت الإضافة ✓' : 'أضف للسلة'}
            style={{
              background: justAdded
                ? 'linear-gradient(135deg, #10b981, #059669)'
                : addingToCart
                  ? 'linear-gradient(135deg, #8b83ff, #e06cff)'
                  : 'linear-gradient(135deg, #6b5eff, #cc3dff)',
              boxShadow: '0 4px 14px rgba(107, 94, 255, 0.30)',
              transition: 'background 0.3s, box-shadow 0.3s, transform 0.15s',
            }}
          >
            {justAdded
              ? <Check size={16} className="text-white" />
              : <ShoppingBag size={16} className="text-white" />
            }
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

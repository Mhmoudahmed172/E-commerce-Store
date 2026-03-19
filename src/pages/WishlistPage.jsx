import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';
import QuickView from '../components/QuickView';

export default function WishlistPage() {
  const { items } = useWishlist();
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 pb-20 bg-surface-2"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-10">
          <Heart size={26} className="text-red-400 fill-red-400" />
          <h1 className="section-title">
            قائمة <span className="text-gradient">المفضلة</span>
          </h1>
          {items.length > 0 && (
            <span className="px-3 py-1 rounded-full text-sm font-bold text-white"
              style={{ background: 'linear-gradient(135deg, #ff2db5, #ff6b35)' }}>
              {items.length} منتجات
            </span>
          )}
        </div>

        {items.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-2xl card">
            <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5 bg-red-50">
              <Heart size={36} className="text-red-300" />
            </div>
            <p className="text-xl font-bold text-gray-700 mb-2">قائمة المفضلة فارغة</p>
            <p className="text-gray-400 mb-6 text-sm">احفظ المنتجات التي تعجبك لتجدها هنا لاحقاً</p>
            <Link to="/products" className="btn-primary inline-flex items-center gap-2">
              <ShoppingBag size={16} />
              تصفح المنتجات
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {items.map(product => (
              <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
            ))}
          </div>
        )}
      </div>
      <QuickView product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </motion.div>
  );
}

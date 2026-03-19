import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, Heart, Star, Shield, Truck, RotateCcw, ChevronLeft, Minus, Plus } from 'lucide-react';
import { getProductById, getRelatedProducts } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';
import QuickView from '../components/QuickView';

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = getProductById(id);
  const { addToCart } = useCart();
  const { toggle, isWishlisted } = useWishlist();
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [adding, setAdding] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24" dir="rtl">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-700 mb-4">المنتج غير موجود</h2>
          <Link to="/products" className="btn-primary">العودة للمنتجات</Link>
        </div>
      </div>
    );
  }

  const related = getRelatedProducts(product);
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = () => {
    setAdding(true);
    for (let i = 0; i < qty; i++) addToCart(product);
    setTimeout(() => setAdding(false), 800);
  };

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 pb-20 bg-surface-2"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
          <Link to="/" className="hover:text-primary-600 transition-colors">الرئيسية</Link>
          <ChevronLeft size={14} />
          <Link to="/products" className="hover:text-primary-600 transition-colors">المنتجات</Link>
          <ChevronLeft size={14} />
          <span className="text-gray-700 font-medium">{product.categoryAr}</span>
          <ChevronLeft size={14} />
          <span className="text-gray-700 line-clamp-1">{product.nameAr}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Gallery */}
          <div className="space-y-4">
            <motion.div
              key={activeImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="aspect-square rounded-2xl overflow-hidden bg-white card"
            >
              <img
                src={product.images[activeImage]}
                alt={product.nameAr}
                className="w-full h-full object-cover"
              />
            </motion.div>
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                    activeImage === i ? 'border-primary-500 scale-95 shadow-card' : 'border-gray-200 hover:border-primary-200'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col">
            {product.badge && (
              <span className={`badge-${product.badgeType} self-start mb-4`}>{product.badgeAr}</span>
            )}

            <span className="text-sm text-primary-500 font-bold mb-1">{product.categoryAr}</span>

            <h1 className="font-display text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
              {product.nameAr}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-5">
              <div className="flex items-center gap-0.5 flex-row-reverse">
                {[1,2,3,4,5].map(s => (
                  <Star key={s} size={16}
                    className={s <= Math.round(product.rating) ? 'star-filled fill-current' : 'star-empty'} />
                ))}
              </div>
              <span className="text-sm text-gray-400">
                {product.rating} ({product.reviews.toLocaleString('ar-EG')} تقييم)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4 mb-5">
              <span className="text-4xl font-black text-gradient">{product.price.toFixed(2)} ر.س</span>
              {product.originalPrice && (
                <>
                  <span className="text-xl text-gray-300 line-through">{product.originalPrice.toFixed(2)}</span>
                  <span className="badge-sale">وفر {discount}٪</span>
                </>
              )}
            </div>

            {/* Description */}
            <p className="text-gray-500 leading-relaxed mb-5">{product.descriptionAr}</p>

            {/* Features */}
            <div className="flex flex-wrap gap-2 mb-6">
              {(product.featuresAr || product.features).map(f => (
                <span key={f} className="feature-tag">{f}</span>
              ))}
            </div>

            {/* Stock */}
            <div className={`flex items-center gap-2 mb-5 text-sm font-semibold ${product.stock <= 5 ? 'text-orange-500' : 'text-green-600'}`}>
              <div className={`w-2 h-2 rounded-full ${product.stock <= 5 ? 'bg-orange-400' : 'bg-green-400'}`} />
              {product.stock <= 5 ? `آخر ${product.stock} قطع! اطلب الآن` : 'متوفر في المخزن وجاهز للشحن'}
            </div>

            {/* Qty + Actions */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-2 bg-gray-50 rounded-xl p-1 border border-gray-200">
                <button onClick={() => setQty(q => Math.max(1, q - 1))} className="qty-btn"><Minus size={14} /></button>
                <span className="w-8 text-center font-bold text-gray-800">{qty}</span>
                <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} className="qty-btn"><Plus size={14} /></button>
              </div>

              <motion.button
                whileTap={{ scale: 0.97 }}
                animate={adding ? { scale: [1, 1.04, 1] } : {}}
                onClick={handleAddToCart}
                className="btn-primary flex-1 flex items-center justify-center gap-2"
              >
                <ShoppingBag size={18} />
                {adding ? 'تمت الإضافة! ✓' : 'أضف إلى السلة'}
              </motion.button>

              <button
                onClick={() => toggle(product)}
                className={`w-12 h-12 rounded-xl flex items-center justify-center border-2 transition-all duration-300 ${
                  wishlisted
                    ? 'bg-red-50 border-red-200 text-red-400'
                    : 'border-gray-200 text-gray-400 hover:border-red-200 hover:text-red-400 hover:bg-red-50'
                }`}
              >
                <Heart size={20} className={wishlisted ? 'fill-current' : ''} />
              </button>
            </div>

            <Link to="/checkout" onClick={handleAddToCart} className="btn-outline text-center mb-8">
              اشتر الآن
            </Link>

            {/* Perks */}
            <div className="border-t border-gray-100 pt-5 space-y-3">
              {[
                { icon: Truck, text: 'شحن مجاني على هذا الطلب' },
                { icon: Shield, text: 'ضمان الشركة المصنعة لمدة سنتين' },
                { icon: RotateCcw, text: 'إرجاع مجاني خلال 30 يوماً' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-sm text-gray-500">
                  <Icon size={16} className="text-primary-500 flex-shrink-0" />
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div className="mb-16 pt-10 border-t border-gray-100">
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-8">
            تقييمات <span className="text-gradient">العملاء</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { name: 'أحمد ع.', rating: 5, date: 'قبل يومين', text: 'منتج رائع بكل المقاييس. التغليف أنيق والتوصيل سريع. الجودة تفوق التوقعات بالفعل.' },
              { name: 'رنا م.', rating: 5, date: 'قبل أسبوع', text: 'كنت متترددة في الشراء أونلاين لكن المنتج مطابق للوصف تماماً. سأرجع حتماً!' },
              { name: 'خالد ر.', rating: 4, date: 'قبل أسبوعين', text: 'منتج جيد جداً وصناعته ممتازة. أخذت نجمة لأن الشحن استغرق وقتاً أطول من المتوقع.' },
            ].map((r, i) => (
              <div key={i} className="card bg-white p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white"
                    style={{ background: 'linear-gradient(135deg, #6b5eff, #cc3dff)' }}>
                    {r.name[0]}
                  </div>
                  <div>
                    <p className="font-bold text-sm text-gray-900">{r.name}</p>
                    <p className="text-xs text-gray-400">{r.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-0.5 flex-row-reverse justify-end mb-2">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} size={12}
                      className={s <= r.rating ? 'star-filled fill-current' : 'star-empty'} />
                  ))}
                </div>
                <p className="text-sm text-gray-500 leading-relaxed">{r.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="border-t border-gray-100 pt-10">
            <h2 className="font-display text-2xl font-bold text-gray-900 mb-8">
              قد يعجبك <span className="text-gradient">أيضاً</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map(p => (
                <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
              ))}
            </div>
          </div>
        )}
      </div>
      <QuickView product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </motion.div>
  );
}

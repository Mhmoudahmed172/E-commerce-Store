import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 pb-20 bg-surface-2"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="section-title mb-10">
          سلة <span className="text-gradient">التسوق</span>
          {items.length > 0 && (
            <span className="text-gray-400 text-2xl font-normal mr-3">({items.length} منتجات)</span>
          )}
        </h1>

        {items.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-2xl card">
            <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5 bg-primary-50">
              <ShoppingBag size={36} className="text-primary-300" />
            </div>
            <p className="text-xl font-bold text-gray-700 mb-2">سلّتك فارغة</p>
            <p className="text-gray-400 mb-6 text-sm">أضف منتجاتك المفضلة للبدء</p>
            <Link to="/products" className="btn-primary inline-flex items-center gap-2">
              تسوق الآن <ArrowLeft size={16} />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <AnimatePresence>
                {items.map(item => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 50, height: 0, marginBottom: 0 }}
                    className="card bg-white rounded-2xl p-4 flex gap-4"
                  >
                    <Link to={`/products/${item.id}`}>
                      <img
                        src={item.image}
                        alt={item.nameAr || item.name}
                        className="w-24 h-24 object-cover rounded-xl flex-shrink-0 bg-gray-50"
                      />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Link to={`/products/${item.id}`}>
                            <h3 className="font-bold text-gray-800 hover:text-primary-600 transition-colors line-clamp-2 text-sm leading-snug">
                              {item.nameAr || item.name}
                            </h3>
                          </Link>
                          <p className="text-xs text-gray-400 mt-0.5 capitalize">{item.categoryAr || item.category}</p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-300 hover:text-red-400 transition-colors p-1.5 rounded-lg hover:bg-red-50"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-2 border border-gray-200 rounded-xl p-1 bg-gray-50">
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="qty-btn border-0 bg-white"><Minus size={12} /></button>
                          <span className="w-7 text-center text-sm font-bold text-gray-800">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="qty-btn border-0 bg-white"><Plus size={12} /></button>
                        </div>
                        <div className="text-left">
                          <p className="font-bold text-gradient text-base">{(item.price * item.quantity).toFixed(2)} ر.س</p>
                          <p className="text-xs text-gray-400">{item.price.toFixed(2)} ر.س / قطعة</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              <button
                onClick={clearCart}
                className="text-xs text-gray-400 hover:text-red-400 transition-colors flex items-center gap-1 mt-2"
              >
                <Trash2 size={12} /> إفراغ السلة
              </button>
            </div>

            {/* Summary */}
            <div>
              <div className="card bg-white rounded-2xl p-6 sticky top-28">
                <h2 className="font-display text-lg font-bold text-gray-900 mb-5">ملخص الطلب</h2>

                {/* Promo */}
                <div className="flex gap-2 mb-5">
                  <div className="relative flex-1">
                    <Tag size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="text" placeholder="كود الخصم" className="input-field pr-9 text-sm" />
                  </div>
                  <button className="px-4 py-2 rounded-xl border-2 border-primary-500 text-primary-600 text-sm font-bold hover:bg-primary-50 transition-all">
                    تطبيق
                  </button>
                </div>

                <div className="space-y-3 text-sm mb-5">
                  <div className="flex justify-between text-gray-500">
                    <span>المجموع الفرعي</span><span>{totalPrice.toFixed(2)} ر.س</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>الشحن</span><span className="text-green-600 font-semibold">مجاني</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>ضريبة القيمة المضافة (15٪)</span><span>{(totalPrice * 0.15).toFixed(2)} ر.س</span>
                  </div>
                  <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-base">
                    <span className="text-gray-900">الإجمالي</span>
                    <span className="text-gradient">{(totalPrice * 1.15).toFixed(2)} ر.س</span>
                  </div>
                </div>

                <Link to="/checkout" className="btn-primary w-full flex items-center justify-center gap-2 mb-3">
                  اتمام الشراء <ArrowLeft size={16} />
                </Link>
                <Link to="/products" className="btn-outline w-full flex items-center justify-center gap-2 text-sm">
                  مواصلة التسوق
                </Link>
                <p className="text-xs text-gray-400 text-center mt-4">🔒 دفع آمن ومشفر بالكامل</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

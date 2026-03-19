import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Trash2, ArrowLeft, Minus, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CartDrawer() {
  const { items, isOpen, toggleDrawer, removeFromCart, updateQuantity, totalItems, totalPrice } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => toggleDrawer(false)}
            className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm"
          />

          {/* Drawer from left (RTL) */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 left-0 h-full w-full max-w-md z-50 flex flex-col bg-white"
            style={{ boxShadow: '4px 0 40px rgba(107, 94, 255, 0.12)', borderRight: '1px solid #f0f0ff' }}
            dir="rtl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-primary-50">
                  <ShoppingBag size={18} className="text-primary-600" />
                </div>
                <h2 className="font-display text-lg font-bold text-gray-900">سلة التسوق</h2>
                {totalItems > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-xs font-bold text-white"
                    style={{ background: 'linear-gradient(135deg, #6b5eff, #cc3dff)' }}>
                    {totalItems}
                  </span>
                )}
              </div>
              <button
                onClick={() => toggleDrawer(false)}
                className="w-9 h-9 rounded-xl flex items-center justify-center text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-all duration-300"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-5 text-center">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center bg-primary-50">
                    <ShoppingBag size={36} className="text-primary-300" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-gray-800 mb-1">سلتك فارغة</p>
                    <p className="text-gray-500 text-sm">أضف منتجات رائعة لتبدأ التسوق</p>
                  </div>
                  <Link
                    to="/products"
                    onClick={() => toggleDrawer(false)}
                    className="btn-primary"
                  >
                    تسوق الآن
                  </Link>
                </div>
              ) : (
                <AnimatePresence>
                  {items.map(item => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 30, height: 0, marginBottom: 0 }}
                      className="flex gap-3 p-3 rounded-2xl border border-gray-100 bg-gray-50/50"
                    >
                      <Link to={`/products/${item.id}`} onClick={() => toggleDrawer(false)}>
                        <img
                          src={item.image}
                          alt={item.nameAr || item.name}
                          className="w-18 h-18 min-w-[4.5rem] min-h-[4.5rem] object-cover rounded-xl"
                        />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <Link
                          to={`/products/${item.id}`}
                          onClick={() => toggleDrawer(false)}
                          className="text-sm font-bold text-gray-800 hover:text-primary-600 transition-colors line-clamp-2 leading-snug"
                        >
                          {item.nameAr || item.name}
                        </Link>
                        <div className="mt-2 flex items-center justify-between">
                          <span className="text-gradient font-bold text-sm">{item.price.toFixed(2)} ر.س</span>
                          <div className="flex items-center gap-1.5">
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="qty-btn">
                              <Minus size={12} />
                            </button>
                            <span className="text-sm font-bold w-5 text-center">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="qty-btn">
                              <Plus size={12} />
                            </button>
                          </div>
                        </div>
                        <div className="mt-1 flex items-center justify-between">
                          <span className="text-xs text-gray-400">
                            الإجمالي: <span className="text-gray-600 font-semibold">{(item.price * item.quantity).toFixed(2)} ر.س</span>
                          </span>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-gray-300 hover:text-red-400 transition-colors p-1 rounded-lg hover:bg-red-50"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-5 border-t border-gray-100 bg-white space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>المجموع الفرعي</span>
                    <span>{totalPrice.toFixed(2)} ر.س</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>الشحن</span>
                    <span className="text-green-600 font-semibold">مجاني</span>
                  </div>
                  <div className="flex justify-between font-bold text-base pt-2 border-t border-gray-100">
                    <span className="text-gray-900">الإجمالي</span>
                    <span className="text-gradient">{totalPrice.toFixed(2)} ر.س</span>
                  </div>
                </div>

                <Link
                  to="/checkout"
                  onClick={() => toggleDrawer(false)}
                  className="btn-primary w-full flex items-center justify-center gap-2"
                >
                  اتمام الشراء
                  <ArrowLeft size={18} />
                </Link>

                <Link
                  to="/cart"
                  onClick={() => toggleDrawer(false)}
                  className="btn-outline w-full flex items-center justify-center gap-2 text-sm"
                >
                  عرض السلة الكاملة
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { categoryCards } from '../data/products';

export default function CategoriesPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 pb-20 bg-surface-2"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="section-label mb-3 inline-flex">اختر قسمك</span>
          <h1 className="section-title mt-2">
            تسوق حسب <span className="text-gradient">الفئة</span>
          </h1>
          <p className="text-gray-400 mt-3">اكتشف أقسامنا المتنوعة المختارة بعناية</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoryCards.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ y: -5 }}
            >
              <Link
                to={`/products?category=${cat.id}`}
                className="group block relative overflow-hidden rounded-2xl card hover:border-primary-200 transition-all duration-400"
              >
                <div className="aspect-video overflow-hidden relative bg-gray-50">
                  <img
                    src={cat.image}
                    alt={cat.nameAr}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-bold bg-white/90 text-gray-700 shadow-sm">
                    {cat.count} منتج
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-display text-lg font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
                        {cat.nameAr}
                      </h3>
                      <p className="text-sm text-gray-400 mt-0.5">{cat.descriptionAr}</p>
                    </div>
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-primary-50 group-hover:bg-primary-100 transition-colors">
                      <ArrowLeft size={16} className="text-primary-500" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link to="/products" className="btn-primary inline-flex items-center gap-2">
            عرض جميع المنتجات
            <ArrowLeft size={16} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

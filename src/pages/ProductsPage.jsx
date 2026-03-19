import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, ChevronDown, X, Search } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import QuickView from '../components/QuickView';
import { products, categories } from '../data/products';

const sortOptions = [
  { value: 'featured',   label: 'الأكثر تميزاً'    },
  { value: 'price-asc',  label: 'السعر: من الأقل'  },
  { value: 'price-desc', label: 'السعر: من الأعلى' },
  { value: 'rating',     label: 'الأعلى تقييماً'   },
  { value: 'newest',     label: 'الأحدث'           },
];

export default function ProductsPage() {
  const [searchParams, setSearchParams]     = useSearchParams();
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'all');
  const [sort, setSort]                     = useState('featured');
  const [maxPrice, setMaxPrice]             = useState(2000);
  const [minRating, setMinRating]           = useState(0);
  const [showFilters, setShowFilters]       = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [searchQuery, setSearchQuery]       = useState(searchParams.get('search') || '');

  useEffect(() => {
    const cat    = searchParams.get('category');
    const search = searchParams.get('search');
    if (cat) setActiveCategory(cat);
    if (search) setSearchQuery(search);
  }, [searchParams]);

  const filtered = products.filter(p => {
    if (activeCategory !== 'all' && p.category !== activeCategory) return false;
    if (p.price > maxPrice) return false;
    if (p.rating < minRating) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchAr = (p.nameAr  && p.nameAr.includes(searchQuery)) ||
                      (p.categoryAr && p.categoryAr.includes(searchQuery));
      const matchEn = p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
      if (!matchAr && !matchEn) return false;
    }
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    switch (sort) {
      case 'price-asc':  return a.price - b.price;
      case 'price-desc': return b.price - a.price;
      case 'rating':     return b.rating - a.rating;
      case 'newest':     return b.id - a.id;
      default: return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    }
  });

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    const params = {};
    if (catId !== 'all') params.category = catId;
    if (searchQuery)     params.search   = searchQuery;
    setSearchParams(params);
  };

  const clearAll = () => {
    setMaxPrice(2000);
    setMinRating(0);
    setActiveCategory('all');
    setSearchQuery('');
    setSearchParams({});
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 pb-20 bg-surface-2 min-h-screen"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-10">
          <span className="section-label mb-3 inline-flex">استكشف وتسوق</span>
          <h1 className="section-title mt-2">
            جميع <span className="text-gradient">المنتجات</span>
          </h1>
          <p className="text-gray-400 mt-2 text-sm">
            {sorted.length} منتج متاح
            {searchQuery && (
              <span className="mr-2 text-primary-500 font-semibold">
                — نتائج البحث عن: "{searchQuery}"
              </span>
            )}
          </p>
        </div>

        {/* Search bar */}
        <div className="relative mb-5">
          <input
            type="text"
            value={searchQuery}
            onChange={e => {
              setSearchQuery(e.target.value);
              const params = {};
              if (activeCategory !== 'all') params.category = activeCategory;
              if (e.target.value) params.search = e.target.value;
              setSearchParams(params);
            }}
            placeholder="ابحث في المنتجات..."
            className="input-field pr-12"
          />
          <Search size={18} className="absolute top-1/2 -translate-y-1/2 right-4 text-gray-400 pointer-events-none" />
          {searchQuery && (
            <button
              onClick={() => { setSearchQuery(''); const params = {}; if (activeCategory !== 'all') params.category = activeCategory; setSearchParams(params); }}
              className="absolute top-1/2 -translate-y-1/2 left-3 text-gray-400 hover:text-gray-700 transition-colors"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-3 mb-5">
          {/* Category tabs */}
          <div className="flex flex-wrap gap-2 flex-1">
            {categories.map(cat => (
              <motion.button
                key={cat.id}
                whileTap={{ scale: 0.96 }}
                onClick={() => handleCategoryChange(cat.id)}
                className={`filter-tag ${activeCategory === cat.id ? 'active' : ''}`}
              >
                {cat.nameAr}
              </motion.button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {/* Sort */}
            <div className="relative">
              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
                className="appearance-none px-4 py-2 pr-8 rounded-xl bg-white border border-gray-200 text-gray-700 text-sm outline-none focus:border-primary-400 cursor-pointer transition-all duration-200"
                dir="rtl"
              >
                {sortOptions.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>

            {/* Filter toggle */}
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-semibold transition-all duration-300 ${
                showFilters
                  ? 'bg-primary-50 border-primary-300 text-primary-600'
                  : 'bg-white border-gray-200 text-gray-600 hover:border-primary-300 hover:text-primary-600'
              }`}
            >
              <SlidersHorizontal size={16} />
              فلاتر
            </motion.button>
          </div>
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white rounded-2xl p-6 mb-6 border border-gray-100 shadow-soft"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">
                  الحد الأقصى للسعر:{' '}
                  <span className="text-gradient">{maxPrice.toLocaleString('ar-EG')} ر.س</span>
                </label>
                <input
                  type="range"
                  min={50} max={2000} step={50}
                  value={maxPrice}
                  onChange={e => setMaxPrice(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>2000 ر.س</span>
                  <span>50 ر.س</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">
                  الحد الأدنى للتقييم:{' '}
                  <span className="text-gradient">{minRating > 0 ? `${minRating}★` : 'الكل'}</span>
                </label>
                <div className="flex gap-2 flex-wrap">
                  {[0, 4, 4.5, 4.8].map(r => (
                    <button
                      key={r}
                      onClick={() => setMinRating(r)}
                      className={`filter-tag text-xs ${minRating === r ? 'active' : ''}`}
                    >
                      {r === 0 ? 'الكل' : `${r}+ ★`}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <button
              onClick={clearAll}
              className="flex items-center gap-1 mt-5 text-xs text-gray-400 hover:text-red-500 transition-colors font-semibold"
            >
              <X size={13} /> مسح جميع الفلاتر
            </button>
          </motion.div>
        )}

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {sorted.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <ProductCard product={product} onQuickView={setQuickViewProduct} />
            </motion.div>
          ))}
        </div>

        {sorted.length === 0 && (
          <div className="text-center py-24 bg-white rounded-2xl card mt-4">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-gray-500 text-lg font-bold mb-2">
              لا توجد منتجات بهذه المعايير
            </p>
            <p className="text-gray-400 text-sm mb-6">
              حاول تغيير الفلاتر أو البحث بكلمات مختلفة
            </p>
            <button
              onClick={clearAll}
              className="btn-primary"
            >
              مسح الفلاتر
            </button>
          </div>
        )}
      </div>

      <QuickView product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </motion.div>
  );
}

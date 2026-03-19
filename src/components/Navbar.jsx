import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Heart, Search, Menu, X, Zap } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { products } from '../data/products';

const navLinks = [
  { to: '/',          label: 'الرئيسية' },
  { to: '/products',  label: 'المنتجات' },
  { to: '/categories',label: 'الأقسام'  },
  { to: '/about',     label: 'من نحن'   },
  { to: '/contact',   label: 'تواصل معنا'},
];

export default function Navbar() {
  const [scrolled, setScrolled]       = useState(false);
  const [mobileOpen, setMobileOpen]   = useState(false);
  const [searchOpen, setSearchOpen]   = useState(false);
  const [query, setQuery]             = useState('');
  const [results, setResults]         = useState([]);
  const searchRef                     = useRef(null);
  const { totalItems, toggleDrawer }  = useCart();
  const { items: wishlistItems }      = useWishlist();
  const location                      = useLocation();
  const navigate                      = useNavigate();

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handle);
    return () => window.removeEventListener('scroll', handle);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location]);

  /* Live search */
  useEffect(() => {
    if (!query.trim()) { setResults([]); return; }
    const q = query.toLowerCase();
    setResults(
      products
        .filter(p =>
          (p.nameAr && p.nameAr.includes(query)) ||
          (p.categoryAr && p.categoryAr.includes(query)) ||
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
        )
        .slice(0, 6)
    );
  }, [query]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/products?search=${encodeURIComponent(query.trim())}`);
      setSearchOpen(false);
      setQuery('');
    }
  };

  const handleResultClick = (id) => {
    navigate(`/products/${id}`);
    setSearchOpen(false);
    setQuery('');
    setResults([]);
  };

  /* Close search on outside click */
  useEffect(() => {
    const handler = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setResults([]);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/96 backdrop-blur-xl border-b border-gray-100 py-3 shadow-soft'
            : 'bg-white/85 backdrop-blur-sm py-4'
        }`}
        dir="rtl"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center relative overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #6b5eff, #cc3dff)' }}
              >
                <ShoppingBag size={18} className="text-white" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-white transition-opacity duration-300" />
              </div>
              <span className="font-display font-bold text-xl">
                <span className="text-gradient">لوكس</span>
                <span className="text-gray-800">ستور</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1" aria-label="التنقل الرئيسي" dir="rtl">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative px-4 py-2 text-sm font-semibold transition-all duration-300 rounded-xl ${
                    location.pathname === link.to
                      ? 'text-primary-600 bg-primary-50'
                      : 'text-gray-600 hover:text-primary-600 hover:bg-primary-50/60'
                  }`}
                >
                  {link.label}
                  {location.pathname === link.to && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute inset-0 rounded-xl bg-primary-50"
                      style={{ zIndex: -1 }}
                    />
                  )}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-1">
              {/* Search toggle */}
              <button
                onClick={() => { setSearchOpen(!searchOpen); if (searchOpen) setQuery(''); }}
                className={`w-10 h-10 flex items-center justify-center rounded-xl transition-all duration-300 ${
                  searchOpen
                    ? 'text-primary-600 bg-primary-50'
                    : 'text-gray-500 hover:text-primary-600 hover:bg-primary-50'
                }`}
                aria-label="بحث"
              >
                <Search size={20} />
              </button>

              {/* Wishlist */}
              <Link
                to="/wishlist"
                className="relative w-10 h-10 flex items-center justify-center rounded-xl text-gray-500 hover:text-primary-600 hover:bg-primary-50 transition-all duration-300"
                aria-label="المفضلة"
              >
                <Heart
                  size={20}
                  className={wishlistItems.length > 0 ? 'text-red-400 fill-red-400' : ''}
                />
                {wishlistItems.length > 0 && (
                  <motion.span
                    key={wishlistItems.length}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -left-0.5 w-4 h-4 text-xs flex items-center justify-center rounded-full text-white font-bold"
                    style={{ background: 'linear-gradient(135deg, #ff2db5, #ff6b35)', fontSize: '10px' }}
                  >
                    {wishlistItems.length}
                  </motion.span>
                )}
              </Link>

              {/* Cart */}
              <button
                onClick={() => toggleDrawer(true)}
                className="relative w-10 h-10 flex items-center justify-center rounded-xl text-gray-500 hover:text-primary-600 hover:bg-primary-50 transition-all duration-300"
                aria-label="سلة التسوق"
              >
                <ShoppingBag size={20} />
                {totalItems > 0 && (
                  <motion.span
                    key={totalItems}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -left-0.5 w-5 h-5 text-xs flex items-center justify-center rounded-full text-white font-bold"
                    style={{ background: 'linear-gradient(135deg, #6b5eff, #cc3dff)', fontSize: '11px' }}
                  >
                    {totalItems}
                  </motion.span>
                )}
              </button>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl text-gray-500 hover:text-primary-600 hover:bg-primary-50 transition-all duration-300"
                aria-label="القائمة"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {/* Live Search Bar */}
          <AnimatePresence>
            {searchOpen && (
              <motion.div
                ref={searchRef}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-visible mt-3"
              >
                <form onSubmit={handleSearchSubmit} className="relative">
                  <input
                    autoFocus
                    type="text"
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                    placeholder="ابحث عن منتجات، ماركات، أقسام..."
                    className="input-field pr-12"
                    onKeyDown={e => e.key === 'Escape' && setSearchOpen(false)}
                  />
                  <Search
                    size={18}
                    className="absolute top-1/2 -translate-y-1/2 right-4 text-gray-400 pointer-events-none"
                  />
                </form>

                {/* Search Results Dropdown */}
                <AnimatePresence>
                  {results.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="absolute right-4 left-4 top-full mt-1 bg-white rounded-2xl border border-gray-100 overflow-hidden z-50"
                      style={{ boxShadow: '0 16px 48px rgba(107, 94, 255, 0.14)' }}
                    >
                      {results.map(product => (
                        <button
                          key={product.id}
                          onClick={() => handleResultClick(product.id)}
                          className="w-full flex items-center gap-3 px-4 py-3 hover:bg-primary-50/60 transition-colors duration-200 text-right"
                        >
                          <img
                            src={product.image}
                            alt={product.nameAr}
                            className="w-10 h-10 rounded-xl object-cover flex-shrink-0 bg-gray-50"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-gray-800 truncate">{product.nameAr || product.name}</p>
                            <p className="text-xs text-primary-500 font-medium">{product.categoryAr}</p>
                          </div>
                          <span className="text-sm font-bold text-gradient whitespace-nowrap">
                            {product.price.toFixed(0)} ر.س
                          </span>
                        </button>
                      ))}
                      <button
                        onClick={handleSearchSubmit}
                        className="w-full py-3 text-center text-sm text-primary-600 font-semibold hover:bg-primary-50 transition-colors border-t border-gray-100"
                      >
                        عرض جميع نتائج "{query}"
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-gray-100 bg-white"
              dir="rtl"
            >
              <div className="px-4 py-3 flex flex-col gap-1">
                {navLinks.map(link => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                      location.pathname === link.to
                        ? 'bg-primary-50 text-primary-600'
                        : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}

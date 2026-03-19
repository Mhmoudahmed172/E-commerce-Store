import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import {
  ArrowLeft, ShoppingBag, Star, Sparkles, Shield, Truck,
  RotateCcw, Headphones, Heart, Zap, Award, TrendingUp,
} from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import ProductCard from '../components/ProductCard';
import QuickView from '../components/QuickView';
import { featuredProducts, categoryCards } from '../data/products';

const heroBanners = [
  {
    id: 1,
    tagline: 'مجموعة الموسم الجديد',
    title: 'تسوق',
    titleAccent: 'بلا حدود',
    subtitle: 'اكتشف مجموعة مختارة من أفضل المنتجات العصرية التي تجمع بين الجودة العالية والتصميم الأنيق لتمنحك تجربة تسوق فريدة.',
    cta: 'استكشف المنتجات',
    cta2: 'تصفح الأقسام',
    image: '/images/laptop_product_1773614771505.png',
    bgFrom: '#f0f0ff',
    bgTo: '#eff6ff',
    accentColor: '#6b5eff',
    accentColor2: '#3b82f6',
  },
  {
    id: 2,
    tagline: 'عالم الصوت الاحترافي',
    title: 'صوت',
    titleAccent: 'لا حدود له',
    subtitle: 'استمتع بأجهزة صوت احترافية مختارة خصيصاً لمحبي الموسيقى والتقنية في أعلى مستويات الجودة والأداء.',
    cta: 'استكشف الإلكترونيات',
    cta2: 'تصفح الكل',
    image: '/images/headphones_product_1773614585774.png',
    bgFrom: '#fdf2ff',
    bgTo: '#f0f0ff',
    accentColor: '#cc3dff',
    accentColor2: '#6b5eff',
  },
  {
    id: 3,
    tagline: 'الأزياء العصرية',
    title: 'الأناقة',
    titleAccent: 'على طريقتك',
    subtitle: 'استعرض أحدث صيحات الموضة من أرقى المصممين العالميين، وعبّر عن شخصيتك بأسلوب مميز.',
    cta: 'استكشف الأزياء',
    cta2: 'تصفح الكل',
    image: '/images/dress_fashion_1773614966269.png',
    bgFrom: '#fff0f6',
    bgTo: '#fdf2ff',
    accentColor: '#f43f5e',
    accentColor2: '#cc3dff',
  },
];

const perks = [
  { icon: Truck,       title: 'توصيل مجاني',   desc: 'على جميع الطلبات فوق 200 ر.س',   color: 'text-blue-500',    bg: 'bg-blue-50'   },
  { icon: Shield,      title: 'دفع آمن 100٪',  desc: 'معاملات مشفّرة وآمنة تماماً',    color: 'text-primary-500', bg: 'bg-primary-50'},
  { icon: RotateCcw,   title: 'إرجاع مجاني',   desc: 'إرجاع سهل خلال 30 يوم',          color: 'text-green-500',   bg: 'bg-green-50'  },
  { icon: Headphones,  title: 'دعم 24/7',       desc: 'فريقنا دائماً بجانبك',           color: 'text-accent-500',  bg: 'bg-accent-50' },
];

const stats = [
  { icon: TrendingUp, value: '+50 ألف', label: 'عميل سعيد',        color: '#6b5eff' },
  { icon: ShoppingBag,value: '+15 ألف', label: 'منتج متوفر',       color: '#3b82f6' },
  { icon: Star,        value: '4.9★',   label: 'تقييم العملاء',    color: '#f59e0b' },
  { icon: Award,       value: '+5 سنوات',label: 'من الخبرة',       color: '#cc3dff' },
];

const reviews = [
  {
    name: 'سارة المنصور',
    avatar: 'س',
    rating: 5,
    text: 'تجربة تسوق رائعة، المنتجات بجودة ممتازة والتوصيل كان سريع جداً. بالتأكيد سأعود للشراء مرة أخرى.',
    date: 'منذ أسبوع',
    verified: true,
  },
  {
    name: 'محمد الخالدي',
    avatar: 'م',
    rating: 5,
    text: 'أعجبني كثيراً تنوع المنتجات وجودة التغليف. تعامل راقٍ وخدمة عملاء ممتازة في كل الأوقات.',
    date: 'منذ أسبوعين',
    verified: true,
  },
  {
    name: 'ليلى العتيبي',
    avatar: 'ل',
    rating: 5,
    text: 'اشتريت ساعة ذكية وفاقت توقعاتي بالجمال والجودة. التوصيل في الوقت المحدد والتغليف أنيق جداً.',
    date: 'منذ شهر',
    verified: true,
  },
];

function AnimatedSection({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease: 'easeOut', delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function HomePage() {
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      dir="rtl"
    >
      {/* ====== Hero Slider ====== */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <Swiper
          modules={[Autoplay, Pagination, EffectFade]}
          effect="fade"
          autoplay={{ delay: 5500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
          className="absolute inset-0 w-full h-full"
        >
          {heroBanners.map(banner => (
            <SwiperSlide key={banner.id}>
              <div
                className="relative h-full w-full flex items-center"
                style={{ background: `linear-gradient(135deg, ${banner.bgFrom} 0%, white 50%, ${banner.bgTo} 100%)` }}
              >
                {/* Decorative blobs */}
                <div
                  className="absolute top-20 right-0 w-96 h-96 rounded-full blur-3xl opacity-20 animate-float"
                  style={{ background: `radial-gradient(circle, ${banner.accentColor}, transparent)` }}
                />
                <div
                  className="absolute bottom-20 left-10 w-64 h-64 rounded-full blur-3xl opacity-15 animate-float-delay"
                  style={{ background: `radial-gradient(circle, ${banner.accentColor2}, transparent)` }}
                />

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 w-full">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Text */}
                    <motion.div
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.7, delay: 0.2 }}
                    >
                      <span className="section-label mb-5 inline-flex">
                        <Sparkles size={14} />
                        {banner.tagline}
                      </span>

                      <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-5 text-gray-900">
                        {banner.title} <br />
                        <span className="text-gradient">{banner.titleAccent}</span>
                      </h1>

                      <p className="text-lg text-gray-500 mb-8 max-w-lg leading-relaxed">
                        {banner.subtitle}
                      </p>

                      <div className="flex flex-wrap gap-3">
                        <Link to="/products" className="btn-primary flex items-center gap-2">
                          <ShoppingBag size={18} />
                          {banner.cta}
                        </Link>
                        <Link to="/categories" className="btn-light flex items-center gap-2">
                          {banner.cta2}
                          <ArrowLeft size={16} />
                        </Link>
                      </div>

                      {/* Stats row */}
                      <div className="flex flex-wrap gap-8 mt-12">
                        {[
                          ['+50 ألف', 'عميل سعيد'],
                          ['+15 ألف', 'منتج متوفر'],
                          ['4.9★',   'تقييم العملاء'],
                        ].map(([val, label]) => (
                          <div key={label}>
                            <p className="text-2xl font-black text-gray-900">{val}</p>
                            <p className="text-xs text-gray-400 mt-0.5">{label}</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>

                    {/* Product image */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.8, delay: 0.35 }}
                      className="hidden lg:flex items-center justify-center"
                    >
                      <div className="relative w-96 h-96">
                        <div
                          className="absolute inset-0 rounded-full blur-3xl opacity-20 animate-float"
                          style={{ background: `radial-gradient(circle, ${banner.accentColor}, transparent)` }}
                        />
                        <img
                          src={banner.image}
                          alt={banner.title}
                          className="relative w-full h-full object-contain drop-shadow-2xl animate-float"
                        />
                        {/* Floating badge */}
                        <motion.div
                          animate={{ y: [-5, 5, -5] }}
                          transition={{ duration: 3, repeat: Infinity }}
                          className="absolute -bottom-2 -right-4 bg-white rounded-2xl px-4 py-2.5 shadow-card flex items-center gap-2"
                        >
                          <Star size={14} className="star-filled fill-current" />
                          <span className="text-sm font-bold text-gray-800">تقييم ممتاز</span>
                        </motion.div>
                        {/* Floating wishlist badge */}
                        <motion.div
                          animate={{ y: [5, -5, 5] }}
                          transition={{ duration: 3.5, repeat: Infinity }}
                          className="absolute -top-2 -left-4 bg-white rounded-2xl px-4 py-2.5 shadow-card flex items-center gap-2"
                        >
                          <Heart size={14} className="text-red-400 fill-red-400" />
                          <span className="text-sm font-bold text-gray-800">الأكثر طلباً</span>
                        </motion.div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
          <div className="w-6 h-10 rounded-full border-2 border-gray-300 flex items-start justify-center p-1">
            <motion.div
              animate={{ y: [0, 14, 0] }}
              transition={{ duration: 1.6, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-primary-400"
            />
          </div>
        </div>
      </section>

      {/* ====== Perks Bar ====== */}
      <AnimatedSection>
        <section className="bg-white border-y border-gray-100 py-7">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {perks.map(({ icon: Icon, title, desc, color, bg }) => (
                <motion.div
                  key={title}
                  whileHover={{ y: -3 }}
                  className="flex items-center gap-3 group cursor-default"
                >
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${bg} transition-transform duration-300 group-hover:scale-110`}>
                    <Icon size={21} className={color} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">{title}</p>
                    <p className="text-xs text-gray-400">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* ====== Stats ====== */}
      <AnimatedSection>
        <section className="py-14 bg-surface-2">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {stats.map(({ icon: Icon, value, label, color }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="stat-card"
                >
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-3"
                    style={{ background: `${color}18` }}
                  >
                    <Icon size={22} style={{ color }} />
                  </div>
                  <p className="text-2xl font-black text-gray-900">{value}</p>
                  <p className="text-xs text-gray-400 mt-1">{label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* ====== Categories ====== */}
      <AnimatedSection>
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="section-label mb-3 inline-flex">تسوق حسب الفئة</span>
              <h2 className="section-title mt-2">
                اختر ما يناسبك من <span className="text-gradient">أقسامنا</span>
              </h2>
              <p className="text-gray-400 mt-3 text-sm max-w-lg mx-auto">
                تشكيلة واسعة من الفئات لتجد ما يناسب ذوقك وأسلوبك
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
              {categoryCards.map((cat, i) => (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <Link
                    to={`/products?category=${cat.id}`}
                    className="group relative overflow-hidden rounded-2xl aspect-square block"
                    style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
                  >
                    <img
                      src={cat.image}
                      alt={cat.nameAr}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />

                    {/* Hover color overlay */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                      style={{ background: 'linear-gradient(135deg, #6b5eff, #3b82f6)' }} />

                    <div className="absolute bottom-0 right-0 left-0 p-5">
                      <h3 className="font-bold text-lg text-white">{cat.nameAr}</h3>
                      <p className="text-xs text-white/75 mt-0.5">{cat.count} منتج</p>
                    </div>

                    {/* Glowing border on hover */}
                    <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-white/40 transition-all duration-400" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* ====== Featured Products ====== */}
      <AnimatedSection>
        <section className="py-20 bg-surface-2">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-10">
              <div>
                <span className="section-label mb-3 inline-flex">مختارة بعناية</span>
                <h2 className="section-title mt-2">
                  منتجات <span className="text-gradient">مميزة</span>
                </h2>
              </div>
              <Link to="/products" className="btn-outline flex items-center gap-2 text-sm">
                عرض الكل <ArrowLeft size={15} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* ====== Promo Banner ====== */}
      <AnimatedSection>
        <section className="py-10 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              whileHover={{ scale: 1.008 }}
              className="relative overflow-hidden rounded-3xl p-10 md:p-16 text-center"
              style={{ background: 'linear-gradient(135deg, #3b82f6 0%, #6b5eff 45%, #cc3dff 100%)' }}
            >
              {/* Blobs */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-10 animate-float"
                  style={{ background: 'white', transform: 'translate(30%, -30%)' }} />
                <div className="absolute bottom-0 left-0 w-56 h-56 rounded-full opacity-10 animate-float-delay"
                  style={{ background: 'white', transform: 'translate(-30%, 30%)' }} />
              </div>

              <div className="relative z-10">
                <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 text-white text-xs font-bold mb-4">
                  ⚡ عرض لفترة محدودة
                </span>
                <h2 className="text-4xl md:text-6xl font-black text-white mb-4">
                  خصم يصل إلى 40٪
                </h2>
                <p className="text-white/80 text-lg mb-8">
                  استخدم الكود{' '}
                  <span className="font-bold bg-white/20 px-3 py-1.5 rounded-xl tracking-wide">
                    LUXE40
                  </span>
                  {' '}عند إتمام الشراء
                </p>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 px-10 py-4 bg-white text-primary-600 font-bold rounded-xl hover:bg-white/95 transition-all duration-300 hover:-translate-y-0.5"
                  style={{ boxShadow: '0 8px 32px rgba(255,255,255,0.25)' }}
                >
                  تسوق الآن <ArrowLeft size={18} />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </AnimatedSection>

      {/* ====== Testimonials ====== */}
      <AnimatedSection>
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="section-label mb-3 inline-flex">آراء العملاء</span>
              <h2 className="section-title mt-2">
                ماذا يقول <span className="text-gradient">عملاؤنا</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {reviews.map((review, i) => (
                <motion.div
                  key={review.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.12 }}
                  whileHover={{ y: -4 }}
                  className="card p-6"
                >
                  {/* Stars */}
                  <div className="flex items-center gap-0.5 mb-3">
                    {[1,2,3,4,5].map(s => (
                      <Star key={s} size={14} className="star-filled fill-current" />
                    ))}
                    {review.verified && (
                      <span className="mr-auto text-xs text-green-600 font-semibold bg-green-50 px-2 py-0.5 rounded-full">
                        موثّق
                      </span>
                    )}
                  </div>

                  <p className="text-gray-600 text-sm leading-relaxed mb-5">
                    "{review.text}"
                  </p>

                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                      style={{ background: 'linear-gradient(135deg, #6b5eff, #3b82f6)' }}
                    >
                      {review.avatar}
                    </div>
                    <div>
                      <span className="font-bold text-sm text-gray-800 block">{review.name}</span>
                      <span className="text-xs text-gray-400">{review.date}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* ====== Newsletter ====== */}
      <AnimatedSection>
        <section className="py-16 bg-surface-2">
          <div className="max-w-2xl mx-auto px-4 text-center">
            <span className="section-label-blue mb-4 inline-flex mx-auto justify-center">
              <Zap size={14} />
              ابق على اطلاع
            </span>
            <h2 className="section-title mt-2 mb-3">
              اشترك في <span className="text-gradient-blue">نشرتنا البريدية</span>
            </h2>
            <p className="text-gray-400 text-sm mb-8 max-w-md mx-auto leading-relaxed">
              اشترك ليصلك كل جديد من العروض الحصرية والمنتجات المميزة مباشرة إلى بريدك.
            </p>
            <div className="flex gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="أدخل بريدك الإلكتروني"
                className="input-field flex-1"
              />
              <button className="btn-blue flex items-center gap-2 whitespace-nowrap">
                اشترك الآن
                <ArrowLeft size={16} />
              </button>
            </div>
          </div>
        </section>
      </AnimatedSection>

      <QuickView product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </motion.div>
  );
}

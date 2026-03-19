import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, Mail, Phone, MapPin, Twitter, Instagram, Facebook, Youtube, ArrowLeft, Heart } from 'lucide-react';

const footerLinks = {
  'المتجر': [
    { label: 'جميع المنتجات',   to: '/products'   },
    { label: 'الإلكترونيات',   to: '/categories'  },
    { label: 'الأزياء',        to: '/categories'  },
    { label: 'منتجات التجميل', to: '/categories'  },
    { label: 'ديكور المنزل',   to: '/categories'  },
  ],
  'الشركة': [
    { label: 'من نحن',  to: '/about' },
    { label: 'وظائف',  to: '/about' },
    { label: 'المدونة', to: '/about' },
    { label: 'الأخبار', to: '/about' },
  ],
  'الدعم': [
    { label: 'الأسئلة الشائعة', to: '/contact' },
    { label: 'سياسة الإرجاع',  to: '/contact' },
    { label: 'معلومات الشحن',  to: '/contact' },
    { label: 'تتبع الطلب',     to: '/contact' },
  ],
};

const socials = [
  { Icon: Twitter,   label: 'تويتر',    href: '#', color: '#1da1f2' },
  { Icon: Instagram, label: 'انستقرام', href: '#', color: '#e1306c' },
  { Icon: Facebook,  label: 'فيسبوك',   href: '#', color: '#1877f2' },
  { Icon: Youtube,   label: 'يوتيوب',   href: '#', color: '#ff0000' },
];

export default function Footer() {
  return (
    <footer className="relative mt-20 bg-white border-t border-gray-100" dir="rtl">

      {/* Newsletter */}
      <div className="border-b border-gray-100"
        style={{ background: 'linear-gradient(135deg, #f0f0ff 0%, #eff6ff 100%)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-black text-gray-900 mb-2" style={{ fontFamily: 'Cairo, sans-serif' }}>
                ابق على <span className="text-gradient">اطلاع</span>
              </h3>
              <p className="text-gray-500 text-sm max-w-xs">
                اشترك ليصلك كل جديد من العروض والمنتجات المميزة.
              </p>
            </div>
            <div className="flex gap-3 w-full md:w-auto md:max-w-sm">
              <input
                type="email"
                placeholder="أدخل بريدك الإلكتروني"
                className="input-field flex-1"
              />
              <button className="btn-primary flex items-center gap-2 whitespace-nowrap">
                اشترك الآن
                <ArrowLeft size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #6b5eff, #cc3dff)' }}
              >
                <ShoppingBag size={18} className="text-white" />
              </div>
              <span className="font-bold text-xl" style={{ fontFamily: 'Cairo, sans-serif' }}>
                <span className="text-gradient">لوكس</span>
                <span className="text-gray-800">ستور</span>
              </span>
            </Link>

            <p className="text-gray-500 text-sm leading-relaxed mb-6 max-w-xs">
              منتجات متميزة مختارة بعناية لمن يقدرون الجودة والذوق الرفيع في كل تفصيلة.
              تجربة تسوق راقية وأنيقة.
            </p>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-sm text-gray-500">
                <Mail size={15} className="text-primary-500 flex-shrink-0" />
                hello@luxestore.sa
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-500">
                <Phone size={15} className="text-primary-500 flex-shrink-0" />
                +966 50 123 4567
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-500">
                <MapPin size={15} className="text-primary-500 flex-shrink-0" />
                الرياض، المملكة العربية السعودية
              </div>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-2">
              {socials.map(({ Icon, label, href, color }) => (
                <motion.a
                  key={label}
                  href={href}
                  whileHover={{ scale: 1.12, y: -3 }}
                  whileTap={{ scale: 0.92 }}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-gray-400 hover:text-white border border-gray-100 transition-all duration-300"
                  style={{ '--social-color': color }}
                  onMouseEnter={e => { e.currentTarget.style.background = color; e.currentTarget.style.borderColor = color; }}
                  onMouseLeave={e => { e.currentTarget.style.background = ''; e.currentTarget.style.borderColor = ''; }}
                  aria-label={label}
                >
                  <Icon size={17} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-bold text-gray-900 mb-4 text-sm">{title}</h4>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-gray-500 hover:text-primary-600 transition-colors duration-300 hover-underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-100 bg-surface-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-400">
              © 2026 لوكسستور. جميع الحقوق محفوظة.
            </p>
            <p className="text-xs text-gray-400 flex items-center gap-1">
              صُنع بـ <Heart size={12} className="text-red-400 fill-red-400 mx-0.5" /> في المملكة العربية السعودية
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

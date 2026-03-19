import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Twitter, Instagram, Facebook, Youtube, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const socials = [
  { Icon: Twitter, label: 'تويتر', href: '#' },
  { Icon: Instagram, label: 'انستقرام', href: '#' },
  { Icon: Facebook, label: 'فيسبوك', href: '#' },
  { Icon: Youtube, label: 'يوتيوب', href: '#' },
];

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('تم إرسال رسالتك! سنرد في غضون 24 ساعة.', {
      icon: '✉️',
      style: {
        background: '#fff',
        color: '#374151',
        border: '1px solid #e5e7ef',
        borderRadius: '12px',
        boxShadow: '0 4px 20px rgba(107,94,255,0.12)',
      },
    });
    setSent(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSent(false), 5000);
  };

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
          <span className="section-label mb-3 inline-flex">تواصل معنا</span>
          <h1 className="section-title mt-2">
            يسعدنا <span className="text-gradient">سماعك</span>
          </h1>
          <p className="text-gray-400 mt-3 max-w-lg mx-auto text-sm">
            هل لديك سؤال، اقتراح، أو تريد فقط مشاركتنا تجربتك؟ فريقنا هنا دائماً على مدار الساعة.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Info */}
          <div className="lg:col-span-2 space-y-4">
            {[
              { icon: Mail, label: 'راسلنا', value: 'hello@luxestore.sa', sub: 'نرد خلال 24 ساعة' },
              { icon: Phone, label: 'اتصل بنا', value: '+966 50 123 4567', sub: 'الأحد–الخميس، 9ص–6م' },
              { icon: MapPin, label: 'زر مكتبنا', value: 'طريق الملك فهد، الرياض 12345', sub: 'المملكة العربية السعودية' },
            ].map(({ icon: Icon, label, value, sub }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="card bg-white rounded-2xl p-5 flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 bg-primary-50">
                  <Icon size={20} className="text-primary-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-0.5">{label}</p>
                  <p className="font-bold text-gray-900 text-sm">{value}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{sub}</p>
                </div>
              </motion.div>
            ))}

            {/* Map */}
            <div className="card bg-white rounded-2xl overflow-hidden" style={{ height: '180px' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3624.6506989534!2d46.6752571!3d24.7135517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f03890d489399%3A0xbdd0ddcf4df4ef68!2sRiyadh%20Saudi%20Arabia!5e0!3m2!1sar!2ssa!4v1710000000000!5m2!1sar!2ssa"
                width="100%" height="100%"
                style={{ border: 0 }}
                allowFullScreen="" loading="lazy" title="الخريطة"
              />
            </div>

            {/* Social */}
            <div>
              <p className="text-sm text-gray-500 mb-3 font-semibold">تابعنا على السوشيال ميديا</p>
              <div className="flex gap-2">
                {socials.map(({ Icon, label, href }) => (
                  <motion.a
                    key={label}
                    href={href}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-gray-500 hover:text-primary-600 hover:bg-primary-50 border border-gray-200 transition-all duration-300"
                    aria-label={label}
                  >
                    <Icon size={17} />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25 }}
            className="lg:col-span-3 card bg-white rounded-2xl p-7"
          >
            <h2 className="font-display text-xl font-bold text-gray-900 mb-5">أرسل رسالة</h2>

            {sent && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 p-4 rounded-xl mb-5 text-green-600 bg-green-50 border border-green-100"
              >
                <CheckCircle size={18} />
                <span className="text-sm font-semibold">تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.</span>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">اسمك</label>
                  <input type="text" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    placeholder="محمد عبدالله" required className="input-field" />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">البريد الإلكتروني</label>
                  <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    placeholder="example@email.com" required className="input-field" />
                </div>
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">موضوع الرسالة</label>
                <input type="text" value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                  placeholder="كيف يمكننا مساعدتك؟" required className="input-field" />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">الرسالة</label>
                <textarea rows={5} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  placeholder="اكتب رسالتك هنا..." required className="input-field resize-none" />
              </div>
              <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                <Send size={16} />
                إرسال الرسالة
              </button>
            </form>
          </motion.div>
        </div>

        {/* FAQ */}
        <section className="mt-16 pt-12 border-t border-gray-100">
          <div className="text-center mb-8">
            <h2 className="section-title">الأسئلة <span className="text-gradient">الشائعة</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {[
              { q: 'كم يستغرق التوصيل؟', a: 'الشحن القياسي 3-7 أيام عمل. الشحن السريع (1-3 أيام) متاح أثناء الإتمام.' },
              { q: 'ما سياسة الإرجاع؟', a: 'نوفر إرجاعاً مجانياً خلال 30 يوماً على جميع المنتجات غير المستخدمة وفي عبوتها الأصلية.' },
              { q: 'هل المنتجات أصلية؟', a: '100٪ أصلية. نعمل مباشرة مع الموزعين والعلامات التجارية الرسمية. جميع المنتجات معها شهادة أصالة.' },
              { q: 'هل الشحن مجاني؟', a: 'نعم! شحن مجاني على جميع الطلبات التي تتجاوز 200 ر.س. بدون كود خصم.' },
            ].map(({ q, a }) => (
              <div key={q} className="card bg-white rounded-2xl p-5">
                <h3 className="font-bold text-gray-900 mb-2 text-sm">{q}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </motion.div>
  );
}

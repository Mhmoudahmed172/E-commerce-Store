import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CreditCard, Lock, CheckCircle, Truck, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: '', zip: '',
    cardNumber: '', expiry: '', cvv: '', cardName: '',
  });

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step < 3) { setStep(s => s + 1); return; }
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="min-h-screen flex items-center justify-center pt-24 px-4 bg-surface-2"
        dir="rtl"
      >
        <div className="text-center max-w-md bg-white rounded-3xl p-12 card">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', damping: 15 }}
            className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ background: 'linear-gradient(135deg, #6b5eff, #cc3dff)' }}
          >
            <CheckCircle size={48} className="text-white" />
          </motion.div>
          <h2 className="font-display text-3xl font-bold text-gray-900 mb-3">تم تأكيد طلبك! 🎉</h2>
          <p className="text-gray-500 mb-2">شكراً لتسوقك معنا. سيتم شحن طلبك قريباً.</p>
          <p className="text-gray-400 text-sm mb-6">ستصلك رسالة تأكيد على بريدك الإلكتروني</p>
          <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mb-8">
            <Truck size={16} className="text-primary-500" />
            <span>التوصيل المتوقع: 3-5 أيام عمل</span>
          </div>
          <Link to="/" className="btn-primary inline-flex items-center gap-2">
            <ShoppingBag size={16} />
            مواصلة التسوق
          </Link>
        </div>
      </motion.div>
    );
  }

  const steps = ['معلومات الشحن', 'الدفع', 'مراجعة الطلب'];
  const fieldGroups = {
    1: [
      { row: [['firstName', 'الاسم الأول'], ['lastName', 'اسم العائلة']] },
      { single: ['email', 'البريد الإلكتروني', 'email'] },
      { single: ['phone', 'رقم الجوال', 'tel'] },
      { single: ['address', 'عنوان الشارع', 'text'] },
      { row: [['city', 'المدينة'], ['state', 'المنطقة'], ['zip', 'الرمز البريدي']] },
    ],
    2: null,
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 pb-20 bg-surface-2"
      dir="rtl"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="section-title mb-8">
          إتمام <span className="text-gradient">الشراء</span>
        </h1>

        {/* Step indicators */}
        <div className="flex items-center justify-center gap-0 mb-10">
          {steps.map((label, i) => {
            const num = i + 1;
            const active = step >= num;
            return (
              <React.Fragment key={label}>
                <div className="flex flex-col items-center gap-1.5">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                      active ? 'text-white shadow-btn' : 'text-gray-400 bg-gray-100'
                    }`}
                    style={active ? { background: 'linear-gradient(135deg, #6b5eff, #cc3dff)' } : {}}
                  >
                    {step > num ? <CheckCircle size={16} /> : num}
                  </div>
                  <span className={`text-xs font-semibold ${active ? 'text-primary-600' : 'text-gray-400'}`}>{label}</span>
                </div>
                {i < 2 && (
                  <div
                    className={`h-0.5 w-12 mx-2 mb-6 rounded transition-all duration-500 ${step > num ? 'opacity-100' : 'opacity-20'}`}
                    style={{ background: 'linear-gradient(90deg, #6b5eff, #cc3dff)' }}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-2">
            <div className="card bg-white rounded-2xl p-6 space-y-4">
              {step === 1 && (
                <>
                  <h2 className="font-display text-xl font-bold text-gray-900 mb-4">معلومات الشحن</h2>
                  <div className="grid grid-cols-2 gap-4">
                    {[['firstName','الاسم الأول'], ['lastName','اسم العائلة']].map(([name, label]) => (
                      <div key={name}>
                        <label className="block text-xs text-gray-500 mb-1">{label}</label>
                        <input name={name} value={form[name]} onChange={handleChange} required placeholder={label} className="input-field" />
                      </div>
                    ))}
                  </div>
                  {[['email','البريد الإلكتروني','email'], ['phone','رقم الجوال','tel'], ['address','عنوان الشارع','text']].map(([name, label, type]) => (
                    <div key={name}>
                      <label className="block text-xs text-gray-500 mb-1">{label}</label>
                      <input name={name} type={type} value={form[name]} onChange={handleChange} required placeholder={label} className="input-field" />
                    </div>
                  ))}
                  <div className="grid grid-cols-3 gap-3">
                    {[['city','المدينة'], ['state','المنطقة'], ['zip','الرمز البريدي']].map(([name, label]) => (
                      <div key={name}>
                        <label className="block text-xs text-gray-500 mb-1">{label}</label>
                        <input name={name} value={form[name]} onChange={handleChange} required placeholder={label} className="input-field" />
                      </div>
                    ))}
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <div className="flex items-center gap-2 mb-4">
                    <h2 className="font-display text-xl font-bold text-gray-900">معلومات الدفع</h2>
                    <Lock size={14} className="text-green-500" />
                    <span className="text-xs text-green-500 font-bold">آمن ومشفر</span>
                  </div>
                  <div className="p-4 rounded-xl bg-blue-50 border border-blue-100 text-xs text-blue-600 mb-4">
                    بطاقة اختبار: 4111 1111 1111 1111 | الانتهاء: 12/26 | CVV: 123
                  </div>
                  {[['cardName','الاسم على البطاقة','text'], ['cardNumber','رقم البطاقة','text']].map(([name, label, type]) => (
                    <div key={name}>
                      <label className="block text-xs text-gray-500 mb-1">{label}</label>
                      <input name={name} type={type} value={form[name]} onChange={handleChange} required
                        placeholder={name === 'cardNumber' ? 'xxxx xxxx xxxx xxxx' : label} className="input-field" />
                    </div>
                  ))}
                  <div className="grid grid-cols-2 gap-4">
                    {[['expiry','تاريخ الانتهاء (MM/YY)'], ['cvv','CVV']].map(([name, placeholder]) => (
                      <div key={name}>
                        <label className="block text-xs text-gray-500 mb-1">{placeholder}</label>
                        <input name={name} value={form[name]} onChange={handleChange} required placeholder={placeholder} className="input-field" />
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-400 mt-2">
                    <CreditCard size={13} /> نقبل فيزا، ماستركارد، وأمريكان إكسبريس
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <h2 className="font-display text-xl font-bold text-gray-900 mb-4">مراجعة الطلب</h2>
                  <div className="space-y-3 max-h-60 overflow-y-auto">
                    {items.map(item => (
                      <div key={item.id} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
                        <img src={item.image} alt={item.nameAr || item.name} className="w-12 h-12 object-cover rounded-lg" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold text-gray-800 line-clamp-1">{item.nameAr || item.name}</p>
                          <p className="text-xs text-gray-400">الكمية: {item.quantity}</p>
                        </div>
                        <span className="text-sm font-bold text-gradient">{(item.price * item.quantity).toFixed(2)} ر.س</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 p-3 rounded-xl bg-gray-50 border border-gray-100 text-sm space-y-1">
                    <p className="text-gray-500">الشحن إلى: <span className="text-gray-800 font-semibold">{form.address}، {form.city}</span></p>
                    <p className="text-gray-500">البطاقة: <span className="text-gray-800 font-semibold">تنتهي بـ {form.cardNumber.slice(-4)}</span></p>
                  </div>
                </>
              )}

              <div className="flex gap-3 pt-2">
                {step > 1 && (
                  <button type="button" onClick={() => setStep(s => s - 1)} className="btn-light flex-1">
                    الرجوع
                  </button>
                )}
                <button type="submit" className="btn-primary flex-1 flex items-center justify-center gap-2">
                  {step < 3 ? 'التالي' : (<><Lock size={15} /> تأكيد الطلب</>)}
                </button>
              </div>
            </div>
          </form>

          {/* Summary */}
          <div className="card bg-white rounded-2xl p-5 h-fit sticky top-28">
            <h3 className="font-display text-base font-bold text-gray-900 mb-4">ملخص الطلب</h3>
            <div className="space-y-2 text-sm mb-4 max-h-48 overflow-y-auto">
              {items.map(i => (
                <div key={i.id} className="flex justify-between text-gray-500">
                  <span className="line-clamp-1 flex-1 pl-2">{i.nameAr || i.name} ×{i.quantity}</span>
                  <span className="flex-shrink-0">{(i.price * i.quantity).toFixed(2)} ر.س</span>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-100 pt-3 space-y-2 text-sm">
              <div className="flex justify-between text-gray-500"><span>الشحن</span><span className="text-green-600 font-semibold">مجاني</span></div>
              <div className="flex justify-between text-gray-500"><span>ضريبة القيمة المضافة (15٪)</span><span>{(totalPrice * 0.15).toFixed(2)} ر.س</span></div>
              <div className="flex justify-between font-bold text-base pt-2 border-t border-gray-100">
                <span className="text-gray-900">الإجمالي</span>
                <span className="text-gradient">{(totalPrice * 1.15).toFixed(2)} ر.س</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

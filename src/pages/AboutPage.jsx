import React from 'react';
import { motion } from 'framer-motion';
import { Target, Sparkles, Users, Globe, Award, ShieldCheck } from 'lucide-react';

const values = [
  { icon: Target, title: 'مدفوعون بالهدف', desc: 'كل منتج نعرضه له قصة. نركز على الجودة بدلاً من الكمية، ونضمن أن كل عنصر يلبي معاييرنا الصارمة.' },
  { icon: Sparkles, title: 'جودة استثنائية', desc: 'نتعاون مع أفضل المصنعين والمصممين في العالم لنقدم لك منتجات تدوم مدى الحياة.' },
  { icon: Users, title: 'المجتمع أولاً', desc: 'عملاؤنا هم في صميم كل ما نقوم به. نحن نستمع ونتحسن وننمو معاً.' },
  { icon: Globe, title: 'انتشار عالمي', desc: 'من نيويورك إلى طوكيو، نقوم بالشحن في جميع أنحاء العالم بتوصيل سريع وموثوق إلى أكثر من 80 دولة.' },
  { icon: Award, title: 'حائزون على جوائز', desc: 'تم الاعتراف بنا كأفضل منصة تجارة إلكترونية فاخرة من قبل فوربس وفوج وجي كيو.' },
  { icon: ShieldCheck, title: 'الثقة والأمان', desc: 'منتجات أصلية 100٪، مدفوعات آمنة، وسياسة إرجاع شفافة يمكنك الاعتماد عليها.' },
];

export default function AboutPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 pb-20"
    >
      {/* Hero */}
      <section className="relative overflow-hidden mb-20">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-0 w-96 h-96 rounded-full blur-3xl opacity-15 animate-float"
            style={{ background: 'linear-gradient(135deg, #6b5eff, #ff2db5)' }} />
          <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-10 animate-float-delay"
            style={{ background: '#00c4ff' }} />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="section-label mb-5 inline-flex">قصتنا</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 text-gray-900">
              بناء مستقبل<br />
              <span className="text-gradient">التجارة الفاخرة</span>
            </h1>
            <p className="text-gray-500 text-lg leading-relaxed max-w-2xl mx-auto">
              تأسس لوكس ستور في عام 2020، وبدأ بمهمة بسيطة: جعل المنتجات المتميزة في متناول الجميع. 
              نحن نؤمن بأن الجودة الاستثنائية لا ينبغي أن تكون امتيازاً — بل يجب أن تكون معياراً.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y border-gray-100 mb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              ['+50 ألف', 'عميل سعيد'],
              ['+200', 'علامة تجارية'],
              ['+15 ألف', 'منتج'],
              ['+80', 'دولة نخدمها'],
            ].map(([val, label], i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <p className="text-4xl font-black text-gradient mb-1">{val}</p>
                <p className="text-sm text-gray-500">{label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission/Vision */}
      <section className="py-12 mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="card p-8"
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                style={{ background: 'linear-gradient(135deg, #6b5eff, #ff2db5)' }}>
                <Target size={24} className="text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">مهمتنا</h2>
              <p className="text-gray-600 leading-relaxed">
                إتاحة الفخامة للجميع من خلال تنظيم أفضل المنتجات في العالم وتوفيرها للعملاء المميزين في كل مكان.
                نحن نسد الفجوة بين الحرفية الحصرية وسهولة الوصول اليومية.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="card p-8"
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                style={{ background: 'linear-gradient(135deg, #00c4ff, #6b5eff)' }}>
                <Globe size={24} className="text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">رؤيتنا</h2>
              <p className="text-gray-600 leading-relaxed">
                أن نكون السوق الفاخرة الأكثر ثقة في العالم، حيث تمثل كل معاملة احتفالاً بالجودة والتصميم والخدمة الاستثنائية.
                نتصور عالماً تكون فيه الجودة الفائقة مصممة خصيصاً لك.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-12 mb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-label mb-3 inline-flex">ما نمثله</span>
            <h2 className="section-title mt-2">
              قيمنا <span className="text-gradient">الأساسية</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="card p-6"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: 'rgba(107, 94, 255, 0.10)' }}>
                  <Icon size={22} className="text-primary-600" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-label mb-3 inline-flex">فريق العمل</span>
            <h2 className="section-title mt-2">
              تعرف على <span className="text-gradient">الأشخاص وراء لوكس ستور</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'أحمد سعيد', role: 'الرئيس التنفيذي ومؤسس مشارك', initials: 'أس', gradient: 'from-violet-500 to-purple-700' },
              { name: 'محمد خالد', role: 'المدير التقني ومؤسس مشارك', initials: 'مخ', gradient: 'from-blue-500 to-indigo-700' },
              { name: 'سارة علي', role: 'مديرة التصميم', initials: 'سع', gradient: 'from-pink-500 to-rose-700' },
              { name: 'عمر حسن', role: 'مدير المشتريات', initials: 'عح', gradient: 'from-amber-500 to-orange-700' },
            ].map((person, i) => (
              <motion.div
                key={person.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="card p-6 text-center"
              >
                <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-white bg-gradient-to-br ${person.gradient}`}>
                  {person.initials}
                </div>
                <h3 className="font-bold text-gray-900">{person.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{person.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}

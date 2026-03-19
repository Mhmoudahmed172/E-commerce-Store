import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setVisible(false);
            setTimeout(onFinish, 400);
          }, 200);
          return 100;
        }
        return p + Math.random() * 14 + 4;
      });
    }, 80);
    return () => clearInterval(timer);
  }, [onFinish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #f0f0ff 0%, #fdf2ff 50%, #eff6ff 100%)' }}
          dir="rtl"
        >
          {/* Decorative blobs */}
          <div className="absolute top-20 right-20 w-64 h-64 rounded-full blur-3xl opacity-30 animate-float"
            style={{ background: 'radial-gradient(circle, #c4c0ff, transparent)' }} />
          <div className="absolute bottom-20 left-20 w-48 h-48 rounded-full blur-3xl opacity-20 animate-float-delay"
            style={{ background: 'radial-gradient(circle, #93c5fd, transparent)' }} />

          {/* Logo */}
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'backOut' }}
            className="flex flex-col items-center gap-5 mb-10"
          >
            <div className="relative">
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #6b5eff, #cc3dff)', boxShadow: '0 12px 40px rgba(107,94,255,0.35)' }}
              >
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
              </div>
              {/* Ring */}
              <div className="absolute -inset-2 rounded-3xl"
                style={{
                  border: '2px solid transparent',
                  backgroundClip: 'padding-box',
                  boxShadow: '0 0 0 2px rgba(107,94,255,0.2)',
                }} />
            </div>

            <div className="text-center">
              <h1 className="text-3xl font-black" style={{ fontFamily: 'Cairo, sans-serif' }}>
                <span className="text-gradient">لوكس</span>
                <span className="text-gray-800">ستور</span>
              </h1>
              <p className="text-sm text-gray-500 mt-1" style={{ fontFamily: 'Cairo, sans-serif' }}>
                تجربة تسوق استثنائية
              </p>
            </div>
          </motion.div>

          {/* Progress Bar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="w-60 flex flex-col items-center gap-3"
          >
            <div className="w-full h-1.5 rounded-full bg-primary-100 overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{
                  background: 'linear-gradient(90deg, #6b5eff, #cc3dff, #3b82f6)',
                  width: `${Math.min(progress, 100)}%`,
                  transition: 'width 0.2s ease',
                }}
              />
            </div>
            <p className="text-xs text-gray-400 font-medium" style={{ fontFamily: 'Cairo, sans-serif' }}>
              {Math.round(Math.min(progress, 100))}٪
            </p>
          </motion.div>

          {/* Dots */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-2 mt-8"
          >
            {[0, 1, 2].map(i => (
              <span
                key={i}
                className="loading-dot"
                style={{
                  background: i === 0 ? '#6b5eff' : i === 1 ? '#cc3dff' : '#3b82f6',
                  animationDelay: `${i * 0.16}s`,
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

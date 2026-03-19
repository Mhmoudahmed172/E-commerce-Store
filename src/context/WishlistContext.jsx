import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('luxe-wishlist') || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('luxe-wishlist', JSON.stringify(items));
  }, [items]);

  const toggle = (product) => {
    const isSaved = items.some(i => i.id === product.id);
    if (isSaved) {
      setItems(prev => prev.filter(i => i.id !== product.id));
      toast('Removed from wishlist', {
        icon: '💔',
        style: {
          background: 'rgba(15, 15, 35, 0.95)',
          color: 'white',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '12px',
        },
      });
    } else {
      setItems(prev => [...prev, product]);
      toast.success('Added to wishlist!', {
        icon: '❤️',
        style: {
          background: 'rgba(15, 15, 35, 0.95)',
          color: 'white',
          border: '1px solid rgba(255, 45, 181, 0.4)',
          borderRadius: '12px',
        },
      });
    }
  };

  const isWishlisted = (id) => items.some(i => i.id === id);

  return (
    <WishlistContext.Provider value={{ items, toggle, isWishlisted }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used within WishlistProvider');
  return context;
};

"use client";

import { createContext, useContext, useMemo, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  const value = useMemo(() => {
    return {
      items,
      addItem: (item) =>
        setItems((prev) => {
          const idx = prev.findIndex((p) => p.slug === item.slug);
          if (idx >= 0) {
            const next = [...prev];
            next[idx] = { ...next[idx], qty: next[idx].qty + (item.qty || 1) };
            return next;
          }
          return [...prev, { ...item, qty: item.qty || 1 }];
        }),
      removeItem: (slug) =>
        setItems((prev) => prev.filter((p) => p.slug !== slug)),
      clear: () => setItems([]),
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}


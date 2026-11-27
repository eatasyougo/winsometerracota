"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getProduct } from "@/lib/products";

export type CartLine = { slug: string; qty: number };

type CartContextValue = {
  ready: boolean;
  lines: CartLine[];
  count: number;
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const KEY = "winsome-cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "[]") as CartLine[];
      if (Array.isArray(saved)) {
        setLines(
          saved.filter((line) => line.qty > 0 && line.qty <= 5 && getProduct(line.slug)),
        );
      }
    } catch {
      setLines([]);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(lines));
  }, [lines, ready]);

  const value = useMemo<CartContextValue>(() => {
    const count = lines.reduce((sum, line) => sum + line.qty, 0);
    return {
      ready,
      lines,
      count,
      add: (slug, qty = 1) => {
        if (!getProduct(slug)) return;
        setLines((current) => {
          const existing = current.find((line) => line.slug === slug);
          if (!existing) return [...current, { slug, qty: Math.min(5, qty) }];
          return current.map((line) =>
            line.slug === slug ? { ...line, qty: Math.min(5, line.qty + qty) } : line,
          );
        });
      },
      setQty: (slug, qty) => {
        setLines((current) =>
          qty <= 0
            ? current.filter((line) => line.slug !== slug)
            : current.map((line) =>
                line.slug === slug ? { ...line, qty: Math.min(5, qty) } : line,
              ),
        );
      },
      remove: (slug) => setLines((current) => current.filter((line) => line.slug !== slug)),
      clear: () => setLines([]),
    };
  }, [lines, ready]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used within CartProvider");
  return value;
}

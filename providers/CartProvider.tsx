"use client";

import { Product } from "@/app/types";
import { createContext, PropsWithChildren, useState } from "react";

type CartItem = {
  product: Product;
  quantity: number;
};

type CartContextType = {
  getItem: (product: Product) => CartItem | null;
  addItem: (product: Product) => void;
  removeItem: (product: Product) => void;
  getItemCount: () => number;
  getItems: () => CartItem[];
};

export const CartContext = createContext<CartContextType>(
  {} as CartContextType
);

const CartProvider = ({ children }: PropsWithChildren) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const getItem = (product: Product) => {
    const index = cartItems.findIndex((item) => item.product.id === product.id);
    return index !== -1 ? cartItems[index] : null;
  };

  const addItem = (product: Product) => {
    const item = getItem(product);

    if (item) {
      setCartItems(
        cartItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCartItems([...cartItems, { product, quantity: 1 }]);
    }
  };

  const removeItem = (product: Product) => {
    const item = getItem(product);
    if (!item) return;

    if (item.quantity > 1) {
      setCartItems(
        cartItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
      );
    } else
      setCartItems(cartItems.filter((item) => item.product.id !== product.id));
  };

  const getItemCount = () =>
    cartItems.reduce((acc, current) => acc + current.quantity, 0);

  const getItems = () => cartItems;

  return (
    <CartContext.Provider
      value={{ getItem, addItem, removeItem, getItemCount, getItems }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;

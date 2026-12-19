"use client";

import { Provider } from "react-redux";
import { useEffect } from "react";

import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import { setOrders, type Order } from "../redux/ordersSlice";
import { store } from "../redux/store";
import { setCart, type CartItem } from "../redux/cartSlice";

export default function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");

    if (savedCart) {
      try {
        const cartItems = JSON.parse(savedCart) as CartItem[];
        store.dispatch(setCart(cartItems));
      } catch {
        localStorage.removeItem("cart");
      }
    }

    const savedOrders = localStorage.getItem("orders");

    if (savedOrders) {
      try {
        const orders = JSON.parse(savedOrders) as Order[];
        store.dispatch(setOrders(orders));
      } catch {
        localStorage.removeItem("orders");
      }
    }

    const unsubscribe = store.subscribe(() => {
      const state = store.getState();

      localStorage.setItem("cart", JSON.stringify(state.cart.items));
      localStorage.setItem("orders", JSON.stringify(state.orders.orders));
    });

    return unsubscribe;
  }, []);

  return (
    <Provider store={store}>
      <AuthProvider>
        <ThemeProvider>{children}</ThemeProvider>
      </AuthProvider>
    </Provider>
  );
}

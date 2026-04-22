"use client";
import { createContext, useContext, useEffect, useState } from "react";

type CartItem = {
    id: number;
    name: string;
    price: number;
    image: string;
    quantity: number;
};

type CartContextType = {
    cart: CartItem[];
    addToCart: (item: Omit<CartItem, "quantity">) => void;
    removeFromCart: (id: number) => void;
    increase: (id: number) => void;
    decrease: (id: number) => void;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [cart, setCart] = useState<CartItem[]>([]);

    useEffect(() => {
        const data = localStorage.getItem("cart");
        if (data) setCart(JSON.parse(data));
    }, []);

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

    const addToCart = (item: Omit<CartItem, "quantity">) => {
        setCart((prev) => {
            const exist = prev.find((i) => i.id === item.id);
            if (exist) {
                return prev.map((i) =>
                    i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i,
                );
            }
            return [...prev, { ...item, quantity: 1 }];
        });
    };

    const removeFromCart = (id: number) => {
        setCart((prev) => prev.filter((i) => i.id !== id));
    };

    const increase = (id: number) => {
        setCart((prev) =>
            prev.map((i) =>
                i.id === id ? { ...i, quantity: i.quantity + 1 } : i,
            ),
        );
    };

    const decrease = (id: number) => {
        setCart((prev) =>
            prev.map((i) =>
                i.id === id && i.quantity > 1
                    ? { ...i, quantity: i.quantity - 1 }
                    : i,
            ),
        );
    };

    return (
        <CartContext.Provider
            value={{ cart, addToCart, removeFromCart, increase, decrease }}
        >
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) throw new Error("Cart ishlamayapti");
    return context;
};

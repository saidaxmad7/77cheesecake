"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type Product = {
    id: number;
    name: string;
    price: number;
    image: string;
};

type WishlistContextType = {
    wishlist: Product[];
    toggleWishlist: (product: Product) => void;
    isInWishlist: (id: number) => boolean;
};

const WishlistContext = createContext<WishlistContextType | null>(null);

export const WishlistProvider = ({
    children,
}: {
    children: React.ReactNode;
}) => {
    const [wishlist, setWishlist] = useState<Product[]>([]);

    useEffect(() => {
        try {
            const data = localStorage.getItem("wishlist");
            if (data) {
                const parsed: Product[] = JSON.parse(data);
                setWishlist(parsed);
            }
        } catch {
            setWishlist([]);
        }
    }, []);

    useEffect(() => {
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
    }, [wishlist]);

    const toggleWishlist = (product: Product) => {
        setWishlist((prev) => {
            const exists = prev.some((item) => item.id === product.id);

            if (exists) {
                return prev.filter((item) => item.id !== product.id);
            }

            return [...prev, product];
        });
    };

    const isInWishlist = (id: number) => {
        return wishlist.some((item) => item.id === id);
    };

    return (
        <WishlistContext.Provider
            value={{ wishlist, toggleWishlist, isInWishlist }}
        >
            {children}
        </WishlistContext.Provider>
    );
};

export const useWishlist = () => {
    const context = useContext(WishlistContext);
    if (!context)
        throw new Error("useWishlist must be used within WishlistProvider");
    return context;
};

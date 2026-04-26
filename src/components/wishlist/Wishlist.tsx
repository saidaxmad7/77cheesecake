"use client";

import Image from "next/image";
import { Heart, ShoppingCart } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";

export default function Wishlist() {
    const { wishlist, toggleWishlist, isInWishlist } = useWishlist();
    const { cart, addToCart, increase, decrease } = useCart();

    const getQuantity = (id: number) => {
        return cart.find((item) => item.id === id)?.quantity || 0;
    };

    if (wishlist.length === 0) {
        return (
            <section className='mt-20 px-4 text-center'>
                <p className='text-gray-500'>Hali yoqtirilgan mahsulot yo‘q</p>
            </section>
        );
    }

    return (
        <section className='mt-20 px-4'>
            <div className='max-w-6xl mx-auto'>
                <div className='flex items-center gap-3 mb-8'>
                    <span className='block w-8 h-px bg-[#993556]' />
                    <p className='text-xs font-semibold text-[#993556] tracking-[0.2em] uppercase'>
                        Sevimlilar
                    </p>
                </div>

                <h2 className='text-3xl md:text-4xl font-semibold text-[#2d1b0e] mb-10'>
                    Yoqtirgan{" "}
                    <span className='italic font-serif text-[#993556]'>
                        mahsulotlar
                    </span>
                </h2>

                <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6'>
                    {wishlist.map((item) => {
                        const qty = getQuantity(item.id);

                        return (
                            <div
                                key={item.id}
                                className='bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-[#f0e4da]/80 group hover:-translate-y-1'
                            >
                                <div className='relative w-full h-44 overflow-hidden'>
                                    <Image
                                        src={item.image}
                                        alt={item.name || "cheesecake"}
                                        fill
                                        className='object-cover group-hover:scale-105 transition-transform duration-500'
                                    />

                                    <button
                                        onClick={() => toggleWishlist(item)}
                                        className='absolute top-3 right-3 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md'
                                    >
                                        <Heart
                                            size={16}
                                            className={`${
                                                isInWishlist(item.id)
                                                    ? "fill-[#993556] text-[#993556]"
                                                    : "text-[#993556]"
                                            }`}
                                        />
                                    </button>
                                </div>

                                <div className='p-4'>
                                    <h3 className='text-sm font-bold text-[#2d1b0e] mb-1'>
                                        {item.name}
                                    </h3>

                                    <div className='flex items-center justify-between mt-3'>
                                        <span className='text-[#4a7c59] font-bold text-sm'>
                                            {item.price.toLocaleString()} so‘m
                                        </span>

                                        {qty === 0 ? (
                                            <button
                                                onClick={() =>
                                                    addToCart({
                                                        id: item.id,
                                                        name: item.name,
                                                        price: item.price,
                                                        image: item.image,
                                                    })
                                                }
                                                className='bg-[#3d2420] text-white px-5 py-3 rounded-full text-xs'
                                            >
                                                <ShoppingCart size={18} />
                                            </button>
                                        ) : (
                                            <div className='flex items-center gap-3 bg-[#3d2420] rounded-full px-3 py-1'>
                                                <button
                                                    onClick={() =>
                                                        decrease(item.id)
                                                    }
                                                    className='text-lg'
                                                >
                                                    −
                                                </button>

                                                <span className='text-sm font-medium'>
                                                    {qty}
                                                </span>

                                                <button
                                                    onClick={() =>
                                                        increase(item.id)
                                                    }
                                                    className='text-lg'
                                                >
                                                    +
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

"use client";

import { useCart } from "@/context/CartContext";
import Image from "next/image";
import Link from "next/link";
import { Trash2, ShoppingBag, ArrowLeft, Plus, Minus } from "lucide-react";
import Wishlist from "@/components/wishlist/Wishlist";

export default function CartPage() {
    const { cart, increase, decrease, removeFromCart, clearCart } = useCart();

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0,
    );

    return (
        <main className='min-h-screen bg-[#fffaf8] pt-24 sm:pt-32 pb-20'>
            <div className='max-w-5xl mx-auto px-4 sm:px-6'>
                <div className='flex items-center justify-between mb-8 sm:mb-10'>
                    <div>
                        <span className='inline-flex items-center gap-3 text-[#4a5d23] text-xs sm:text-sm font-bold tracking-[0.2em] uppercase mb-2 sm:mb-3'>
                            <span className='w-6 sm:w-8 h-0.5 bg-[#4a5d23]' />
                            Savat
                        </span>
                        <h1 className='text-3xl sm:text-4xl font-serif text-[#3e2723]'>
                            Mening{" "}
                            <span className='text-[#993556] italic'>
                                savatim
                            </span>
                        </h1>
                    </div>

                    <Link
                        href='/'
                        className='flex items-center gap-2 text-[#3e2723]/60 hover:text-[#3e2723] transition-colors text-xs sm:text-sm font-semibold'
                    >
                        <ArrowLeft size={14} />
                        <span className='hidden xs:inline'>
                            Katalogga qaytish
                        </span>
                        <span className='xs:hidden'>Orqaga</span>
                    </Link>
                </div>

                {cart.length === 0 ? (
                    <div className='flex flex-col items-center justify-center py-20 sm:py-28 gap-5 text-center'>
                        <div className='w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#4a5d23]/10 flex items-center justify-center text-[#4a5d23]'>
                            <ShoppingBag size={36} />
                        </div>
                        <p className='text-[#3e2723]/60 text-base sm:text-lg font-medium'>
                            Savat hozircha bo‘sh
                        </p>
                        <Link
                            href='/#katalog'
                            className='bg-[#4a5d23] text-white px-6 sm:px-8 py-3 rounded-full font-bold text-sm uppercase tracking-wider hover:bg-[#3a4d18] transition-colors'
                        >
                            Katalogga o‘tish
                        </Link>
                    </div>
                ) : (
                    <div className='flex flex-col lg:flex-row gap-6 sm:gap-8'>
                        <div className='flex-1 flex flex-col gap-3 sm:gap-4'>
                            {cart.map((item) => (
                                <div
                                    key={item.id}
                                    className='bg-white rounded-2xl sm:rounded-3xl border border-[#3e2723]/5 p-4 sm:p-5 flex items-center gap-3 sm:gap-5 hover:shadow-lg hover:shadow-[#3e2723]/5 transition-all'
                                >
                                    <div className='w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl overflow-hidden shrink-0'>
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            width={80}
                                            height={80}
                                            className='w-full h-full object-cover'
                                        />
                                    </div>

                                    <div className='flex-1 min-w-0'>
                                        <h2 className='text-[#3e2723] font-serif font-bold text-base sm:text-lg line-clamp-2 leading-snug'>
                                            {item.name}
                                        </h2>
                                        <p className='text-[#4a5d23] font-bold text-sm sm:text-base mt-0.5 sm:mt-1'>
                                            {(
                                                item.price * item.quantity
                                            ).toLocaleString()}{" "}
                                            so‘m
                                        </p>
                                        <p className='text-[#3e2723]/40 text-xs sm:text-sm'>
                                            {item.price.toLocaleString()} ×{" "}
                                            {item.quantity}
                                        </p>
                                    </div>

                                    <div className='flex flex-col sm:flex-row items-center gap-2 sm:gap-0 shrink-0'>
                                        <div className='flex items-center bg-[#f7f3f0] rounded-xl sm:rounded-2xl px-2 sm:px-3 py-1.5 sm:py-2 gap-2 sm:gap-3'>
                                            <button
                                                onClick={() =>
                                                    decrease(item.id)
                                                }
                                                className='w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center rounded-full hover:bg-[#3e2723]/10 transition-colors text-[#3e2723]'
                                            >
                                                <Minus size={12} />
                                            </button>
                                            <span className='font-bold text-[#3e2723] w-4 text-center text-sm'>
                                                {item.quantity}
                                            </span>
                                            <button
                                                onClick={() =>
                                                    increase(item.id)
                                                }
                                                className='w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center rounded-full hover:bg-[#3e2723]/10 transition-colors text-[#3e2723]'
                                            >
                                                <Plus size={12} />
                                            </button>
                                        </div>

                                        <button
                                            onClick={() =>
                                                removeFromCart(item.id)
                                            }
                                            className='p-1.5 sm:p-2 sm:ml-2 text-[#3e2723]/30 hover:text-[#993556] hover:bg-[#993556]/10 rounded-lg sm:rounded-xl transition-all'
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            ))}

                            <button
                                onClick={clearCart}
                                className='self-start flex items-center gap-2 text-[#993556] text-sm font-semibold hover:underline mt-1'
                            >
                                <Trash2 size={14} />
                                Savatni tozalash
                            </button>
                        </div>

                        <div className='lg:w-80 shrink-0'>
                            <div className='bg-white rounded-2xl sm:rounded-3xl border border-[#3e2723]/5 p-5 sm:p-6 lg:sticky lg:top-32'>
                                <h2 className='text-[#3e2723] font-serif text-lg sm:text-xl font-bold mb-5 sm:mb-6'>
                                    Buyurtma
                                </h2>

                                <div className='flex flex-col gap-2 sm:gap-3 mb-5 sm:mb-6'>
                                    {cart.map((item) => (
                                        <div
                                            key={item.id}
                                            className='flex justify-between text-sm'
                                        >
                                            <span className='text-[#3e2723]/60 truncate mr-2'>
                                                {item.name} × {item.quantity}
                                            </span>
                                            <span className='text-[#3e2723] font-semibold shrink-0'>
                                                {(
                                                    item.price * item.quantity
                                                ).toLocaleString()}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <div className='border-t border-[#3e2723]/10 pt-4 mb-5 sm:mb-6'>
                                    <div className='flex justify-between items-center'>
                                        <span className='text-[#3e2723] font-bold'>
                                            Jami:
                                        </span>
                                        <span className='text-[#4a5d23] font-bold text-lg sm:text-xl'>
                                            {total.toLocaleString()} so‘m
                                        </span>
                                    </div>
                                </div>

                                <a
                                    href='https://t.me/cheesecake77_uz'
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    className='w-full bg-[#4a5d23] text-white py-3.5 sm:py-4 rounded-xl sm:rounded-2xl font-bold text-sm uppercase tracking-wider hover:bg-[#3a4d18] transition-colors flex items-center justify-center gap-2'
                                >
                                    <ShoppingBag size={17} />
                                    Buyurtma berish
                                </a>

                                <p className='text-center text-[#3e2723]/40 text-xs mt-3 sm:mt-4'>
                                    Telegram orqali buyurtma beriladi
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            <Wishlist />
        </main>
    );
}

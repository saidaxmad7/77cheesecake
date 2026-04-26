"use client";

import Image from "next/image";
import { useState } from "react";
import {
    Heart,
    Leaf,
    Clock,
    ShieldCheck,
    Gift,
    ShoppingCart,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Cake } from "@/data/cakes";
import { useWishlist } from "@/context/WishlistContext";

export default function Catalog({ cakes }: { cakes: Cake[] }) {
    const [active, setActive] = useState<"all" | "classic" | "mini" | "setlar">(
        "all",
    );
    const { addToCart, cart, increase, decrease } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();

    const filtered =
        active === "all"
            ? cakes
            : cakes.filter((cake) => cake.category === active);

    return (
        <section id='katalog' className='py-24 bg-[#fffaf8]'>
            <div className='max-w-7xl mx-auto px-4'>
                <div className='flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8'>
                    <div className='max-w-2xl'>
                        <span className='inline-flex items-center gap-3 text-[#4a5d23] text-sm font-bold tracking-[0.2em] uppercase mb-4'>
                            <span className='w-8 h-0.5 bg-[#4a5d23]' />
                            Katalog
                        </span>
                        <h2 className='text-4xl md:text-5xl font-serif text-[#3e2723] leading-tight'>
                            Mashhur{" "}
                            <span className='text-[#993556] italic'>
                                cheesecake'lar
                            </span>
                        </h2>
                        <p className='text-[#3e2723]/60 mt-4 text-base md:text-lg leading-relaxed'>
                            Faqat sifatli va tabiiy ingredientlardan
                            tayyorlangan cheesecake'larimizning unutilmas
                            ta‘mini his eting.
                        </p>
                    </div>

                    <div className='flex flex-wrap gap-2 bg-[#3e2723]/5 p-1.5 rounded-4xl self-start'>
                        {(["all", "classic", "mini", "setlar"] as const).map(
                            (cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setActive(cat)}
                                    className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 uppercase tracking-wider ${
                                        active === cat
                                            ? "bg-[#4a5d23] text-white shadow-lg shadow-[#4a5d23]/20"
                                            : "text-[#3e2723]/60 hover:text-[#3e2723] hover:bg-white"
                                    }`}
                                >
                                    {cat === "all" ? "Barchasi" : cat}
                                </button>
                            ),
                        )}
                    </div>
                </div>

                <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-8'>
                    {filtered.map((cake) => {
                        const item = cart.find((c) => c.id === cake.id);

                        return (
                            <div
                                key={cake.id}
                                className='group bg-white rounded-[2.5rem] overflow-hidden border border-[#3e2723]/5 hover:shadow-2xl hover:shadow-[#3e2723]/10 transition-all duration-500 hover:-translate-y-2'
                            >
                                <div className='relative aspect-4/4 overflow-hidden'>
                                    <Image
                                        src={cake.image}
                                        alt={cake.name}
                                        width={400}
                                        height={400}
                                        className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-110'
                                    />
                                    <div className='absolute inset-0 bg-linear-to-t from-[#3e2723]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity' />
                                    <button
                                        onClick={() =>
                                            toggleWishlist({
                                                id: cake.id,
                                                name: cake.name,
                                                price: cake.price,
                                                image: cake.image,
                                            })
                                        }
                                        className={`absolute top-4 right-4 p-2.5 rounded-full backdrop-blur-md transition-all shadow-sm
        ${
            isInWishlist(cake.id)
                ? "bg-[#993556] text-white"
                : "bg-white/80 text-[#993556] hover:bg-[#993556] hover:text-white"
        }`}
                                    >
                                        <Heart
                                            size={18}
                                            className={`transition ${
                                                isInWishlist(cake.id)
                                                    ? "fill-current"
                                                    : ""
                                            }`}
                                        />
                                    </button>
                                </div>

                                <div className='p-6'>
                                    <h3 className='text-[#3e2723] font-serif text-xl font-bold mb-2'>
                                        {cake.name}
                                    </h3>
                                    <p className='text-[#3e2723]/50 text-sm leading-relaxed line-clamp-2 mb-6'>
                                        {cake.description}
                                    </p>

                                    <div className='flex items-center justify-between gap-2 mt-auto'>
                                        <div className='flex flex-col sm:flex-row sm:items-center gap-0 sm:gap-1 shrink-0'>
                                            <span className='text-[#4a5d23] font-bold text-base md:text-lg whitespace-nowrap'>
                                                {cake.price.toLocaleString()}
                                            </span>
                                            <span className='text-[#4a5d23] font-semibold text-sm md:text-base'>
                                                so‘m
                                            </span>
                                        </div>

                                        {!item ? (
                                            <button
                                                onClick={() =>
                                                    addToCart({
                                                        id: cake.id,
                                                        name: cake.name,
                                                        price: cake.price,
                                                        image: cake.image,
                                                    })
                                                }
                                                className='w-11 h-11 bg-[#3d2420] hover:bg-[#2d1b0e] active:scale-95 text-white rounded-2xl flex items-center justify-center shadow-md hover:shadow-lg transition-all duration-200'
                                            >
                                                <ShoppingCart size={18} />
                                            </button>
                                        ) : (
                                            <div className='flex items-center bg-[#3d2420] text-white rounded-2xl overflow-hidden shadow-md'>
                                                <button
                                                    onClick={() =>
                                                        decrease(cake.id)
                                                    }
                                                    className='w-9 h-11 flex items-center justify-center text-lg font-light hover:bg-[#2d1b0e] active:scale-90 transition-all duration-150'
                                                >
                                                    −
                                                </button>
                                                <span className='w-7 text-center text-sm font-bold tabular-nums'>
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    onClick={() =>
                                                        increase(cake.id)
                                                    }
                                                    className='w-9 h-11 flex items-center justify-center text-lg font-light hover:bg-[#2d1b0e] active:scale-90 transition-all duration-150'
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

                <div className='bg-white border border-gray-100 rounded-[40px] p-8 mt-20 shadow-sm'>
                    <div className='grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-0'>
                        {[
                            {
                                icon: Leaf,
                                title: "Tabiiy ingredientlar",
                                desc: "Faqat sifatli mahsulotlar",
                            },
                            {
                                icon: Clock,
                                title: "2–4 soatda yetkazish",
                                desc: "Toshkent bo'ylab",
                            },
                            {
                                icon: ShieldCheck,
                                title: "Sifat kafolati",
                                desc: "100% kafolatlangan",
                            },
                            {
                                icon: Gift,
                                title: "Chiroyli qadoqlash",
                                desc: "Har bir buyurtma uchun",
                            },
                        ].map((feature, i, arr) => (
                            <div
                                key={i}
                                className={`flex items-center gap-4 px-6 ${
                                    i !== arr.length - 1
                                        ? "md:border-r border-gray-200"
                                        : ""
                                }`}
                            >
                                <div className='w-14 h-14 bg-[#edf1e7] rounded-2xl flex items-center justify-center shrink-0'>
                                    <feature.icon
                                        size={26}
                                        className='text-[#4a5d23]'
                                        strokeWidth={1.5}
                                    />
                                </div>

                                <div className='flex flex-col text-left'>
                                    <h3 className='text-[15px] font-bold text-[#2d1b18] leading-tight'>
                                        {feature.title}
                                    </h3>
                                    <p className='text-[13px] text-gray-400 mt-1'>
                                        {feature.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

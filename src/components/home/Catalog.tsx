"use client";

import Image from "next/image";
import { useState } from "react";
import { cakes } from "@/data/cakes";
import {
    Heart,
    ShoppingCart,
    Leaf,
    Clock,
    ShieldCheck,
    Gift,
} from "lucide-react";

export default function Catalog() {
    const [active, setActive] = useState<"all" | "classic" | "mini" | "setlar">("all");

    const filtered =
        active === "all"
            ? cakes
            : cakes.filter((cake) => cake.category === active);

    return (
        <section id='katalog' className='py-20'>
            <div className='max-w-6xl mx-auto px-4'>
                <div className='flex items-center justify-between mb-10'>
                    <div>
                        <span className='inline-flex items-center gap-2 text-[#c4637e] text-sm font-medium tracking-wider uppercase'>
                            <span className='w-6 h-px bg-[#c4637e]' />
                            Katalog
                        </span>

                        <h2 className='text-3xl md:text-4xl font-display mt-3'>
                            Mashhur{" "}
                            <span className='text-[#c4637e]'>
                                cheesecake’lar
                            </span>
                        </h2>

                        <p className='text-white/60 mt-2 text-sm'>
                            Faqat sifatli va tabiiy ingredientlardan
                            tayyorlangan cheesecake’larimizni kashf eting.
                        </p>
                    </div>

                    <div className='hidden md:flex gap-2'>
                        <button
                            onClick={() => setActive("all")}
                            className={`px-4 py-2 rounded-full text-sm ${
                                active === "all"
                                    ? "bg-[#c4637e] text-white"
                                    : "bg-white/5 text-white/70"
                            }`}
                        >
                            Barchasi
                        </button>
                        <button
                            onClick={() => setActive("classic")}
                            className={`px-4 py-2 rounded-full text-sm ${
                                active === "classic"
                                    ? "bg-[#c4637e] text-white"
                                    : "bg-white/5 text-white/70"
                            }`}
                        >
                            Classic
                        </button>
                        <button
                            onClick={() => setActive("mini")}
                            className={`px-4 py-2 rounded-full text-sm ${
                                active === "mini"
                                    ? "bg-[#c4637e] text-white"
                                    : "bg-white/5 text-white/70"
                            }`}
                        >
                            Mini
                        </button>
                        <button
                            onClick={() => setActive("setlar")}
                            className={`px-4 py-2 rounded-full text-sm ${
                                active === "setlar"
                                    ? "bg-[#c4637e] text-white"
                                    : "bg-white/5 text-white/70"
                            }`}
                        >
                            Setlar
                        </button>
                    </div>
                </div>

                <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-6'>
                    {filtered.map((cake) => (
                        <div
                            key={cake.id}
                            className='bg-white/5 rounded-2xl overflow-hidden border border-white/10 hover:border-[#c4637e]/40 transition'
                        >
                            <div className='relative'>
                                <Image
                                    src={cake.image}
                                    alt={cake.name}
                                    width={400}
                                    height={300}
                                    className='w-full h-48 object-cover'
                                />

                                <button className='absolute top-3 right-3 bg-black/50 backdrop-blur p-2 rounded-full'>
                                    <Heart size={16} className='text-white' />
                                </button>
                            </div>

                            <div className='p-4'>
                                <h3 className='text-white font-medium'>
                                    {cake.name}
                                </h3>
                                <p className='text-white/60 text-xs mt-1'>
                                    {cake.description}
                                </p>

                                <div className='flex items-center justify-between mt-4'>
                                    <span className='text-[#c4637e] font-semibold'>
                                        {cake.price.toLocaleString()} so'm
                                    </span>

                                    <button className='flex items-center gap-1 bg-[#c4637e] hover:bg-[#a94e67] text-white text-xs px-3 py-1.5 rounded-full'>
                                        Buyurtma
                                        <ShoppingCart size={14} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className='grid md:grid-cols-4 gap-4 mt-12'>
                    <div className='bg-white/5 border border-white/10 rounded-xl p-5 text-center flex flex-col items-center gap-3'>
                        <Leaf className='text-[#c4637e]' />
                        <p className='text-sm text-white/70'>
                            Tabiiy ingredientlar
                        </p>
                    </div>

                    <div className='bg-white/5 border border-white/10 rounded-xl p-5 text-center flex flex-col items-center gap-3'>
                        <Clock className='text-[#c4637e]' />
                        <p className='text-sm text-white/70'>
                            2–4 soatda yetkazib berish
                        </p>
                    </div>

                    <div className='bg-white/5 border border-white/10 rounded-xl p-5 text-center flex flex-col items-center gap-3'>
                        <ShieldCheck className='text-[#c4637e]' />
                        <p className='text-sm text-white/70'>Sifat kafolati</p>
                    </div>

                    <div className='bg-white/5 border border-white/10 rounded-xl p-5 text-center flex flex-col items-center gap-3'>
                        <Gift className='text-[#c4637e]' />
                        <p className='text-sm text-white/70'>
                            Chiroyli qadoqlash
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

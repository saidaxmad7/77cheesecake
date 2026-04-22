"use client";
import { Phone, ShoppingBag, Send } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navLinks = [
    { label: "Katalog", href: "/#katalog" },
    { label: "Setlar", href: "/#setlar" },
    { label: "Yetkazib berish", href: "/#yetkazish" },
    { label: "Biz haqimizda", href: "/#haqimizda" },
];

export default function Header() {
    const [open, setOpen] = useState(false);

    return (
        <header className='sticky top-0 z-50 bg-[#1a1a1a] backdrop-blur border-b border-white/10'>
            <div className='container h-16 flex items-center justify-between'>
                <Link href='/' className='flex items-center gap-2.5'>
                    <Image
                        src='/site-logo.jpg'
                        alt='77 Cheesecake'
                        width={36}
                        height={36}
                        className='rounded-full object-cover'
                    />
                    <span className='font-display text-white text-lg tracking-wide'>
                        77 Cheesecake
                    </span>
                </Link>

                <nav className='hidden md:flex items-center gap-8'>
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className='text-white/70 hover:text-white text-sm transition'
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <div className='flex items-center gap-3'>
                    <a
                        href='tel:+998940813431'
                        className='hidden lg:flex items-center gap-2 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-full text-sm text-white transition'
                    >
                        <Phone size={16} />
                        +998 94 081-34-31
                    </a>

                    <a
                        href='https://t.me/cheesecake77_uz'
                        target='_blank'
                        className='hidden sm:flex p-2 rounded-full hover:bg-white/10 text-white'
                    >
                        <Send size={18} />
                    </a>

                    <button className='relative p-2 rounded-full hover:bg-white/10 transition cursor-pointer'>
                        <ShoppingBag size={20} className='text-white' />
                        <span className='absolute -top-1 -right-1 bg-primary text-white text-[10px] px-1.5 py-0.5 rounded-full'>
                            0
                        </span>
                    </button>

                    <button
                        className='md:hidden flex flex-col gap-1.5 p-2'
                        onClick={() => setOpen(!open)}
                    >
                        <span
                            className={`block w-5 h-0.5 bg-white transition ${open ? "rotate-45 translate-y-2" : ""}`}
                        />
                        <span
                            className={`block w-5 h-0.5 bg-white transition ${open ? "opacity-0" : ""}`}
                        />
                        <span
                            className={`block w-5 h-0.5 bg-white transition ${open ? "-rotate-45 -translate-y-2" : ""}`}
                        />
                    </button>
                </div>
            </div>

            {open && (
                <div className='md:hidden bg-[#1a1a1a] border-t border-white/10 px-4 py-5 flex flex-col gap-5'>
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className='text-white/80 text-base'
                            onClick={() => setOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}

                    <a
                        href='tel:+998940813431'
                        className='flex items-center gap-2 text-white font-medium'
                    >
                        <Phone size={18} /> +998 94 081-34-31
                    </a>

                    <div className='flex items-center gap-4'>
                        <a
                            href='https://instagram.com/77cheesecake.uz'
                            target='_blank'
                            className='text-white hover:text-pink-400'
                        >
                            <svg
                                xmlns='http://www.w3.org/2000/svg'
                                width='22'
                                height='22'
                                fill='currentColor'
                                viewBox='0 0 24 24'
                            >
                                <path d='M7.75 2C4.574 2 2 4.574 2 7.75v8.5C2 19.426 4.574 22 7.75 22h8.5C19.426 22 22 19.426 22 16.25v-8.5C22 4.574 19.426 2 16.25 2h-8.5zm0 2h8.5C18.216 4 20 5.784 20 7.75v8.5c0 1.966-1.784 3.75-3.75 3.75h-8.5C5.784 20 4 18.216 4 16.25v-8.5C4 5.784 5.784 4 7.75 4zm9.25 1a1 1 0 100 2 1 1 0 000-2zM12 7a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6z' />
                            </svg>
                        </a>

                        <a
                            href='https://t.me/cheesecake77_uz'
                            target='_blank'
                            className='text-white hover:text-blue-400'
                        >
                            <Send />
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
}

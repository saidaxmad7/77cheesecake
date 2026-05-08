"use client";
import InstagramIcon from "@/assets/InstagramIcon";
import { Phone, ShoppingBag, Send, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";

const navLinks = [
    { label: "Katalog", href: "/#katalog" },
    { label: "Setlar", href: "/#setlar" },
    { label: "Yetkazib berish", href: "/#yetkazish" },
    { label: "Biz haqimizda", href: "/#haqimizda" },
];

export default function Header() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { cart } = useCart();

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`
                fixed z-50 transition-all duration-500 w-full left-0
                ${scrolled ? "top-4 px-4" : "top-0 px-0"}
            `}
        >
            <div
                className={`
                    mx-auto transition-all duration-500 container
                    ${
                        scrolled
                            ? "max-w-7xl rounded-2xl shadow-lg border border-white/20 bg-white/80 backdrop-blur-lg"
                            : "max-w-full bg-transparent border-b border-transparent"
                    }
                    ${open ? "rounded-b-none" : ""}
                `}
            >
                <div className='px-6 h-20 flex items-center justify-between'>
                    <Link href='/' className='flex items-center gap-3 shrink-0'>
                        <div className='w-11 h-11 rounded-full overflow-hidden border-2 border-white shadow-sm'>
                            <Image
                                src='/site-logo.jpg'
                                alt='77 Cheesecake'
                                width={44}
                                height={44}
                                className='object-cover w-full h-full'
                            />
                        </div>
                        <span className='font-[Oswald] font-normal uppercase text-[#3e2723] text-xl tracking-tight'>
                            77Cheesecake
                        </span>
                    </Link>

                    <nav className='hidden md:flex items-center gap-8'>
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className='text-[#3e2723]/80 hover:text-[#3e2723] text-[15px] font-semibold transition-colors relative group'
                            >
                                {link.label}
                                <span className='absolute -bottom-1 left-0 w-0 h-0.5 bg-[#4a5d23] transition-all group-hover:w-full' />
                            </Link>
                        ))}
                    </nav>

                    <div className='flex items-center gap-3'>
                        <div className='hidden lg:flex flex-col items-end mr-4 leading-tight'>
                            <a
                                href='tel:+998940813431'
                                className='text-[#3e2723] font-bold text-[15px] hover:text-[#4a5d23] transition-colors'
                            >
                                +998 94 081-34-31
                            </a>
                            <span className='text-[11px] text-[#3e2723]/60 font-medium italic'>
                                Har kuni 11:00–23:30
                            </span>
                        </div>

                        <div className='hidden sm:flex items-center gap-1'>
                            <a
                                href='https://t.me/cheesecake77_uz'
                                className='p-2 text-[#3e2723]/70 hover:scale-110 transition-transform'
                            >
                                <Send size={20} />
                            </a>
                            <a
                                href='https://instagram.com/77cheesecake.uz'
                                className='p-2 text-[#3e2723]/70 hover:scale-110 transition-transform'
                            >
                                <InstagramIcon />
                            </a>
                        </div>

                        <Link
                            href='/cart'
                            className='relative p-2.5 bg-[#4a5d23]/10 text-[#4a5d23] rounded-full hover:bg-[#4a5d23] hover:text-white transition-all group'
                        >
                            <ShoppingBag size={22} />
                            <span className='absolute -top-1 -right-1 bg-[#993556] text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full border-2 border-white shadow-sm font-bold group-hover:scale-110 transition-transform'>
                                {totalItems}
                            </span>
                        </Link>

                        <button
                            className='md:hidden p-2 text-[#3e2723] hover:bg-black/5 rounded-lg transition-colors'
                            onClick={() => setOpen(!open)}
                        >
                            {open ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>

                <div
                    className={`
                        md:hidden overflow-hidden transition-all duration-300 bg-white/95 backdrop-blur-xl rounded-b-2xl
                        ${open ? "max-h-112.5 border-t border-gray-100" : "max-h-0"}
                    `}
                >
                    <div className='flex flex-col p-6 gap-5'>
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className='text-[#3e2723] text-xl font-serif font-medium border-b border-gray-50 pb-3 hover:pl-2 transition-all'
                                onClick={() => setOpen(false)}
                            >
                                {link.label}
                            </Link>
                        ))}

                        <div className='flex flex-col gap-6 pt-2'>
                            <a
                                href='tel:+998940813431'
                                className='flex flex-col group'
                            >
                                <span className='flex items-center gap-3 font-bold text-xl text-[#4a5d23]'>
                                    <Phone size={20} /> +998 94 081-34-31
                                </span>
                                <span className='text-sm text-[#3e2723]/50 ml-8 font-medium'>
                                    Har kuni 11:00–23:30
                                </span>
                            </a>

                            <div className='flex gap-5 ml-2'>
                                <a
                                    href='https://t.me/cheesecake77_uz'
                                    className='w-10 h-10 flex items-center justify-center rounded-full bg-blue-50 text-[#0088cc]'
                                >
                                    <Send size={24} />
                                </a>
                                <a
                                    href='https://instagram.com/77cheesecake.uz'
                                    className='w-10 h-10 flex items-center justify-center rounded-full bg-pink-50 text-[#e4405f]'
                                >
                                    <InstagramIcon />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}

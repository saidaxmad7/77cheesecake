import Image from "next/image";

export default function Footer() {
    return (
        <footer className='relative overflow-hidden'>
            <div
                className='absolute inset-0 hidden md:block bg-cover bg-center bg-no-repeat'
                style={{ backgroundImage: "url('/footer-bg-desktop.png')" }}
            />
            <div
                className='absolute inset-0 block md:hidden bg-cover bg-right bg-no-repeat'
                style={{ backgroundImage: "url('/footer-bg-phone.png')" }}
            />

            <div className='relative z-10 max-w-6xl mx-auto px-6 py-14'>
                <div className='grid grid-cols-1 md:grid-cols-4 gap-10 mb-12'>
                    <div className='md:col-span-1'>
                        <div className='flex items-center gap-2 mb-4'>
                            <Image
                                src='/site-logo.jpg'
                                alt='site logo'
                                width={60}
                                height={60}
                            />
                            <span className='text-[#2d1b0e] font-bold text-xl tracking-tight'>
                                77 Cheesecake
                            </span>
                        </div>
                        <p className='text-[#6b4c3b] text-sm leading-relaxed'>
                            Toshkentdagi eng mazali cheesecake. Har kuni yangi
                            pishiriladi.
                        </p>
                    </div>

                    <div>
                        <h4 className='text-[#2d1b0e] font-semibold text-sm uppercase tracking-widest mb-4'>
                            Menyu
                        </h4>
                        <ul className='space-y-2'>
                            {[
                                "Katalog",
                                "Setlar",
                                "Yetkazib berish",
                                "Biz haqimizda",
                            ].map((item) => (
                                <li key={item}>
                                    <a
                                        href='#'
                                        className='text-[#6b4c3b] text-sm hover:text-[#c0392b] transition-colors duration-200'
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className='text-[#2d1b0e] font-semibold text-sm uppercase tracking-widest mb-4'>
                            Aloqa
                        </h4>
                        <ul className='space-y-3'>
                            <li>
                                <a
                                    href='tel:+998940813431'
                                    className='text-[#6b4c3b] text-sm hover:text-[#c0392b] transition-colors duration-200 block'
                                >
                                    +998 94 081-34-31
                                </a>
                            </li>
                            <li>
                                <span className='text-[#6b4c3b] text-sm'>
                                    Har kuni 11:00 – 23:30
                                </span>
                            </li>
                            <li>
                                <span className='text-[#6b4c3b] text-sm'>
                                    Toshkent boylab yetkazib berish
                                </span>
                            </li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div>
                        <h4 className='text-[#2d1b0e] font-semibold text-sm uppercase tracking-widest mb-4'>
                            Ijtimoiy tarmoqlar
                        </h4>
                        <div className='flex gap-3'>
                            {/* Telegram */}
                            <a
                                href='#'
                                className='w-10 h-10 rounded-full bg-white/70 backdrop-blur-sm flex items-center justify-center shadow-sm hover:bg-white hover:shadow-md transition-all duration-200 group'
                            >
                                <svg
                                    className='w-5 h-5 text-[#5a3e2b] group-hover:text-[#c0392b] transition-colors'
                                    viewBox='0 0 24 24'
                                    fill='currentColor'
                                >
                                    <path d='M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z' />
                                </svg>
                            </a>
                            {/* Instagram */}
                            <a
                                href='#'
                                className='w-10 h-10 rounded-full bg-white/70 backdrop-blur-sm flex items-center justify-center shadow-sm hover:bg-white hover:shadow-md transition-all duration-200 group'
                            >
                                <svg
                                    className='w-5 h-5 text-[#5a3e2b] group-hover:text-[#c0392b] transition-colors'
                                    viewBox='0 0 24 24'
                                    fill='currentColor'
                                >
                                    <path d='M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z' />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className='border-t border-[#c9a98a]/40 pt-6 flex flex-col md:flex-row items-center justify-between gap-3'>
                    <p className='text-[#9b7b6a] text-xs'>
                        © {new Date().getFullYear()} 77 Cheesecake. Barcha
                        huquqlar himoyalangan.
                    </p>
                    <p className='text-[#9b7b6a] text-xs'>
                        Toshkent, Ozbekiston
                    </p>
                </div>
            </div>
        </footer>
    );
}

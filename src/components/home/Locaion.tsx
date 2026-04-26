import { Phone, Clock, MapPin } from "lucide-react";

export default function LocationSection() {
    return (
        <section className='relative py-20 px-4 overflow-hidden bg-[#fdf6f0]'>
            <div className='absolute top-0 left-0 w-40 h-40 opacity-10 pointer-events-none'>
                <svg
                    viewBox='0 0 160 160'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                >
                    <rect
                        x='10'
                        y='10'
                        width='20'
                        height='20'
                        rx='3'
                        fill='#5a3e2b'
                    />
                    <rect
                        x='40'
                        y='10'
                        width='20'
                        height='20'
                        rx='3'
                        fill='#5a3e2b'
                    />
                    <rect
                        x='10'
                        y='40'
                        width='20'
                        height='20'
                        rx='3'
                        fill='#5a3e2b'
                    />
                    <rect
                        x='40'
                        y='40'
                        width='20'
                        height='20'
                        rx='3'
                        fill='#5a3e2b'
                    />
                    <rect
                        x='70'
                        y='10'
                        width='20'
                        height='20'
                        rx='3'
                        fill='#5a3e2b'
                    />
                    <rect
                        x='10'
                        y='70'
                        width='20'
                        height='20'
                        rx='3'
                        fill='#5a3e2b'
                    />
                </svg>
            </div>
            <div className='absolute bottom-0 right-0 w-48 h-48 opacity-10 pointer-events-none'>
                <svg
                    viewBox='0 0 192 192'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                >
                    <circle
                        cx='96'
                        cy='96'
                        r='80'
                        stroke='#5a3e2b'
                        strokeWidth='2'
                        strokeDasharray='8 6'
                    />
                    <circle
                        cx='96'
                        cy='96'
                        r='50'
                        stroke='#5a3e2b'
                        strokeWidth='2'
                        strokeDasharray='8 6'
                    />
                </svg>
            </div>

            <div className='max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center'>
                <div>
                    <div className='flex items-center gap-2 mb-4'>
                        <span className='block w-8 h-px bg-[#4a7c59]'></span>
                        <p className='text-xs font-semibold text-[#4a7c59] tracking-[0.2em] uppercase'>
                            Yetkazib berish
                        </p>
                    </div>

                    <h2 className='text-3xl sm:text-4xl xl:text-5xl font-semibold text-[#2d1b0e] leading-tight mb-5'>
                        Toshkent bo‘ylab{" "}
                        <span className='italic text-[#c0392b] font-serif'>
                            yetkazib
                        </span>{" "}
                        beramiz
                    </h2>

                    <p className='text-[#6b4c3b] text-base leading-relaxed mb-8 max-w-md'>
                        Buyurtmalaringizni{" "}
                        <span className='font-semibold text-[#2d1b0e]'>
                            2–4 soat
                        </span>{" "}
                        ichida eshigingizgacha yetkazamiz. Toshkent boylab
                    </p>

                    <div className='space-y-4'>
                        {[
                            {
                                icon: <Phone className='w-5 h-5' />,
                                label: "Telefon",
                                value: "+998 94 081-34-31",
                                href: "tel:+998940813431",
                            },
                            {
                                icon: <Clock className='w-5 h-5' />,
                                label: "Ish vaqti",
                                value: "Har kuni 11:00 – 23:30",
                                href: null,
                            },
                            {
                                icon: <MapPin className='w-5 h-5' />,
                                label: "Hudud",
                                value: "Toshkent shahri bo'ylab",
                                href: null,
                            },
                        ].map(({ icon, label, value, href }) => (
                            <div
                                key={label}
                                className='flex items-start gap-4 bg-white/70 backdrop-blur-sm rounded-2xl px-5 py-4 shadow-sm border border-[#e8d5c4]/60 hover:shadow-md transition-shadow duration-200'
                            >
                                <div className='shrink-0 w-10 h-10 rounded-xl bg-[#4a7c59]/10 flex items-center justify-center text-[#4a7c59]'>
                                    {icon}
                                </div>
                                <div className='min-w-0'>
                                    <p className='text-xs text-[#9b7b6a] mb-0.5 font-medium'>
                                        {label}
                                    </p>
                                    {href ? (
                                        <a
                                            href={href}
                                            className='text-[#2d1b0e] font-semibold text-sm hover:text-[#c0392b] transition-colors duration-200'
                                        >
                                            {value}
                                        </a>
                                    ) : (
                                        <p className='text-[#2d1b0e] font-semibold text-sm'>
                                            {value}
                                        </p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className='relative'>
                    <div className='absolute -top-3 -left-3 w-full h-full rounded-3xl bg-[#e8d5c4]/50 pointer-events-none' />
                    <div className='relative w-full h-[350px] sm:h-[420px] md:h-[480px] rounded-3xl overflow-hidden shadow-xl border border-[#e8d5c4]'>
                        <iframe
                            src='https://yandex.uz/map-widget/v1/?ll=69.250591%2C41.316474&z=15&pt=69.250591,41.316474,pm2rdm'
                            width='100%'
                            height='100%'
                            frameBorder='0'
                            allowFullScreen
                            loading='lazy'
                            title='Yetkazib berish xaritasi'
                        />
                        <div className='absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2 shadow-md flex items-center gap-2'>
                            <MapPin className='w-4 h-4 text-[#c0392b]' />
                            <span className='text-xs font-semibold text-[#2d1b0e]'>
                                Toshkent
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

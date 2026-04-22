"use client";
import { useRef, useState } from "react";
import Link from "next/link";

export default function Hero() {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [muted, setMuted] = useState(true);

    const toggleSound = () => {
        if (videoRef.current) {
            videoRef.current.muted = !muted;
            setMuted(!muted);
        }
    };

    return (
        <section
            className='relative flex items-center overflow-hidden'
            style={{
                background:
                    "radial-gradient(ellipse at 70% 50%, #3a1525 0%, #1a1a1a 60%)",
            }}
        >
            <div className='relative max-w-7xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-12 items-center'>
                <div className='flex flex-col gap-6'>
                    <span className='inline-flex items-center gap-2 text-[#c4637e] text-sm font-medium tracking-wider uppercase'>
                        <span className='w-6 h-px bg-[#c4637e]' />
                        Toshkentga yetkazib berish
                    </span>
                    <h1 className='font-display text-white text-5xl md:text-6xl leading-tight'>
                        Eng mazali
                        <br />
                        <span className='text-[#c4637e]'>cheesecake</span>
                        <br />
                        shaharda
                    </h1>
                    <p className='text-white/60 text-lg leading-relaxed max-w-md'>
                        Har kuni yangi pishiriladi. Classic, strawberry, mini
                        setlar  2–4 soat ichida eshigingizga yetkazamiz.
                    </p>
                    <div className='flex flex-wrap gap-3 pt-2'>
                        <Link
                            href='/#buyurtma'
                            className='bg-[#993556] hover:bg-[#7a2944] text-white font-medium px-7 py-3 rounded-full transition-colors text-sm'
                        >
                            Buyurtma berish
                        </Link>
                        <Link
                            href='/#katalog'
                            className='border border-white/20 hover:border-white/50 text-white/80 hover:text-white font-medium px-7 py-3 rounded-full transition-colors text-sm'
                        >
                            Menyu korish
                        </Link>
                    </div>
                </div>

                <div className='hidden md:flex justify-center items-center'>
                    <div className='relative w-100 h-125'>
                        <div className='relative w-full h-full rounded-3xl overflow-hidden border border-white/10'>
                            <video
                                ref={videoRef}
                                src='/videos/hero-video.mp4'
                                autoPlay
                                loop
                                muted
                                playsInline
                                className='w-full h-full object-cover'
                            />

                            <button
                                onClick={toggleSound}
                                className='absolute bottom-4 right-4 bg-black/50 hover:bg-black/70 text-white rounded-full p-2.5 transition-colors backdrop-blur-sm'
                                aria-label={
                                    muted ? "Ovozni yoqish" : "Ovozni o'chirish"
                                }
                            >
                                {muted ? (
                                    <svg
                                        width='18'
                                        height='18'
                                        viewBox='0 0 24 24'
                                        fill='none'
                                        stroke='currentColor'
                                        strokeWidth='2'
                                    >
                                        <polygon points='11 5 6 9 2 9 2 15 6 15 11 19 11 5' />
                                        <line x1='23' y1='9' x2='17' y2='15' />
                                        <line x1='17' y1='9' x2='23' y2='15' />
                                    </svg>
                                ) : (
                                    <svg
                                        width='18'
                                        height='18'
                                        viewBox='0 0 24 24'
                                        fill='none'
                                        stroke='currentColor'
                                        strokeWidth='2'
                                    >
                                        <polygon points='11 5 6 9 2 9 2 15 6 15 11 19 11 5' />
                                        <path d='M19.07 4.93a10 10 0 0 1 0 14.14' />
                                        <path d='M15.54 8.46a5 5 0 0 1 0 7.07' />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

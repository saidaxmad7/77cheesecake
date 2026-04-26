"use client";
import { useRef, useState } from "react";
import NextLink from "next/link";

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
        <section className='relative min-h-[80vh] flex items-center overflow-hidden py-25 md:py-34'>
            <div className='absolute inset-0 z-0'>
                <picture>
                    <source srcSet='/hero-bg.png' media='(max-width: 768px)' />
                    <img
                        src='/hero-bg.png'
                        alt='Background'
                        className='w-full h-full object-cover object-center'
                    />
                </picture>
                <div className='absolute inset-0 bg-white/10 backdrop-blur-[2px]' />
            </div>

            <div className='relative z-10 container mx-auto px-4 grid md:grid-cols-2 gap-10 items-center'>
                <div className='flex flex-col gap-6 text-center md:text-left items-center md:items-start'>
                    <span className='inline-flex items-center gap-2 text-[#4a5d23] text-xs md:text-sm font-bold tracking-[0.2em] uppercase'>
                        <span className='w-8 h-0.5 bg-[#4a5d23]' />
                        Toshkentga yetkazib berish
                    </span>

                    <h1 className='font-serif text-[#3e2723] text-4xl sm:text-5xl md:text-7xl leading-[1.1] font-medium'>
                        Eng mazali <br />
                        <span className='text-[#993556] italic'>
                            cheesecake
                        </span>{" "}
                        <br />
                        shaharda
                    </h1>

                    <p className='text-[#3e2723]/70 text-base md:text-lg leading-relaxed max-w-md'>
                        Har kuni yangi pishiriladi. Classic, strawberry va mini
                        setlarni
                        <span className='font-semibold text-[#3e2723]'>
                            {" "}
                            2–4 soat{" "}
                        </span>
                        ichida manzilingizga yetkazamiz.
                    </p>

                    <div className='flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4'>
                        <NextLink
                            href='/#buyurtma'
                            className='bg-[#4a5d23] hover:bg-[#3a4a1b] text-white font-medium px-10 py-4 rounded-full transition-all shadow-lg shadow-[#4a5d23]/20 text-center'
                        >
                            Buyurtma berish
                        </NextLink>
                        <NextLink
                            href='/#katalog'
                            className='bg-white/80 hover:bg-white border border-[#3e2723]/10 text-[#3e2723] font-medium px-10 py-4 rounded-full transition-all backdrop-blur-md text-center'
                        >
                            Menyuni ko`rish
                        </NextLink>
                    </div>
                </div>

                <div className='relative group w-full max-w-112.5 mx-auto md:mr-0 aspect-4/5'>
                    <div className='absolute inset-0 bg-[#4a5d23]/5 rounded-[40px] rotate-3 group-hover:rotate-0 transition-transform duration-500' />
                    <div className='relative w-full h-full rounded-[36px] overflow-hidden border-[6px] border-white shadow-2xl'>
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
                            className='absolute bottom-6 right-6 bg-white/20 hover:bg-white/40 text-white rounded-full p-3 transition-all backdrop-blur-md border border-white/30'
                        >
                            {muted ? (
                                <svg
                                    width='20'
                                    height='20'
                                    viewBox='0 0 24 24'
                                    fill='none'
                                    stroke='currentColor'
                                    strokeWidth='2.5'
                                    strokeLinecap='round'
                                    strokeLinejoin='round'
                                >
                                    <path d='M11 5L6 9H2v6h4l5 4V5z' />
                                    <line x1='23' y1='9' x2='17' y2='15' />
                                    <line x1='17' y1='9' x2='23' y2='15' />
                                </svg>
                            ) : (
                                <svg
                                    width='20'
                                    height='20'
                                    viewBox='0 0 24 24'
                                    fill='none'
                                    stroke='currentColor'
                                    strokeWidth='2.5'
                                    strokeLinecap='round'
                                    strokeLinejoin='round'
                                >
                                    <path d='M11 5L6 9H2v6h4l5 4V5z' />
                                    <path d='M19.07 4.93a10 10 0 0 1 0 14.14' />
                                    <path d='M15.54 8.46a5 5 0 0 1 0 7.07' />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

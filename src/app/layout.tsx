import type { Metadata } from "next";
import { Geist, Playfair_Display } from "next/font/google";
import "./globals.css";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";

const geist = Geist({
    variable: "--font-geist",
    subsets: ["latin"],
});

const playfair = Playfair_Display({
    variable: "--font-playfair",
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
    metadataBase: new URL("https://77cheesecake.uz"),
    title: {
        default: "77 Cheesecake — Toshkentga yetkazib berish",
        template: "%s | 77 Cheesecake",
    },
    description: "Premium cheesecakelar. 2–4 soatda yetkazib beramiz.",
    icons: {
        icon: "/site-logo.jpg",
        shortcut: "/site-logo.jpg",
        apple: "/site-logo.jpg",
    },
    openGraph: {
        title: "77 Cheesecake",
        description: "Eng mazali cheesecake — Toshkent bo‘ylab yetkazib berish",
        url: "https://77cheesecake.uz",
        siteName: "77 Cheesecake",
        images: [
            {
                url: "/site-logo.jpg",
                width: 800,
                height: 600,
            },
        ],
        locale: "uz_UZ",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang='uz' className={`${geist.variable} ${playfair.variable}`}>
            <body className='min-h-screen flex flex-col bg-dark text-white antialiased'>
                <CartProvider>
                    <WishlistProvider>
                        <Header />
                        <main className='flex-1'>{children}</main>
                        <Footer />
                    </WishlistProvider>
                </CartProvider>
            </body>
        </html>
    );
}

import type { Config } from "tailwindcss";

export default {
    content: [
        "./src/app/**/*.{js,ts,jsx,tsx}",
        "./src/components/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#e11d48",
                primarySoft: "#f472b6",
                dark: "#0a0a0a",
                darkSoft: "#1a1a1a",
            },
        },
    },
    plugins: [],
} satisfies Config;

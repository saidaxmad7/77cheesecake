// data/cakes.ts
export type Cake = {
    id: number;
    name: string;
    description: string;
    price: number;
    image: string;
    category: "classic" | "mini" | "setlar";
};

export const cakes: Cake[] = [
    {
        id: 1,
        name: "Strawberry Cheesecake",
        description: "Yangi qulupnay va krem pishloq",
        price: 65000,
        image: "/katalog-image1.png",
        category: "classic",
    },
    {
        id: 2,
        name: "Chocolate Cheesecake",
        description: "Belgiyalik shokolad bilan",
        price: 65000,
        image: "/katalog-image1.png",
        category: "classic",
    },
    {
        id: 3,
        name: "Pistachio Cheesecake",
        description: "Anor va pista bilan",
        price: 70000,
        image: "/katalog-image1.png",
        category: "classic",
    },
    {
        id: 4,
        name: "Blueberry Cheesecake",
        description: "Ko‘k mevalar bilan",
        price: 65000,
        image: "/katalog-image1.png",
        category: "classic",
    },
    {
        id: 5,
        name: "Caramel Cheesecake",
        description: "Karamel va yong‘oq bilan",
        price: 65000,
        image: "/katalog-image1.png",
        category: "classic",
    },
    {
        id: 6,
        name: "Classic Cheesecake",
        description: "Asl klassik ta’m",
        price: 60000,
        image: "/katalog-image1.png",
        category: "classic",
    },
    {
        id: 7,
        name: "Mini Strawberry",
        description: "Mini qulupnay cheesecake",
        price: 35000,
        image: "/katalog-image1.png",
        category: "mini",
    },
    {
        id: 8,
        name: "Mini Chocolate",
        description: "Mini shokolad cheesecake",
        price: 35000,
        image: "/katalog-image1.png",
        category: "setlar",
    },
];

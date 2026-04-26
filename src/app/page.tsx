import Catalog from "@/components/home/Catalog";
import Hero from "@/components/home/Hero";
import LocationSection from "@/components/home/Locaion";
import { cakes } from "@/data/cakes";

export default function Home() {
    return (
        <>
            <Hero />
            <Catalog cakes={cakes} />
            <LocationSection />
        </>
    );
}

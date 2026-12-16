import HeroSection from "@/components/sections/HeroSection";
import ClientesStrip from "@/components/sections/ClientesStrip";
import AboutSection from "@/components/sections/AboutSection";
import ServiciosSection from "@/components/sections/ServiciosSection";
import ConsultoriasSection from "@/components/sections/ConsultoriasSection";
import MetodoSection from "@/components/sections/MetodoSection";
import ProyectosSection from "@/components/sections/ProyectosSection";
import EquipoSection from "@/components/sections/EquipoSection";
import CursosSection from "@/components/sections/CursosSection";
import BlogSection from "@/components/sections/BlogSection";
import ContactoSection from "@/components/sections/ContactoSection";
import IntroLoader from "@/components/ui/IntroLoader";

// Orden: quiénes somos → qué hacemos → cómo lo hacemos → pruebas → aprende → contacto
export default function Home() {
    return (
        <>
            <IntroLoader />
            <HeroSection />
            <ClientesStrip />
            <AboutSection />
            <ServiciosSection />
            <ConsultoriasSection />
            <MetodoSection />
            <ProyectosSection />
            <EquipoSection />
            <CursosSection />
            <BlogSection />
            <ContactoSection />
        </>
    );
}

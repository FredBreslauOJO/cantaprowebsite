import HomeMotion from "@/components/HomeMotion";
import Hero from "@/components/Hero";
import WebAppTech from "@/components/WebAppTech"; 
import Features from "@/components/Features";
import Reviews from "@/components/Reviews";
import AllFeatures from "@/components/AllFeatures";
import MetaGlasses from "@/components/MetaGlasses"; // NOVA SESSÃO DOS ÓCULOS
import Pricing from "@/components/Pricing";
import Faq from "@/components/Faq";
import Partners from "@/components/Partners";

export default function Home() {
  return (
    <HomeMotion>
      <Hero />
      <WebAppTech /> 
      <Features />
      <Reviews />
      <AllFeatures />
      
      {/* A grande chamada com Parallax e Animação */}
      <MetaGlasses /> 
      
      <Pricing />
      <Faq />
      <Partners />
    </HomeMotion>
  );
}
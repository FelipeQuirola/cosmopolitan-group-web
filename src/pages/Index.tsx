/**
 * Página de Inicio - COSMOPOLITAN GROUP
 * Incluye Hero, Proceso y Vista previa de servicios
 */

import HeroSection from "@/components/HeroSection";
import ProcessSection from "@/components/ProcessSection";
import ServicesPreview from "@/components/ServicesPreview";

const Index = () => {
  return (
    <main>
      <HeroSection />
      <ProcessSection />
      <ServicesPreview />
    </main>
  );
};

export default Index;

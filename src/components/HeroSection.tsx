/**
 * HeroSection - Sección principal premium
 * Layout editorial con overlay degradado y CTA destacado
 */

import { MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/593993491689";

const HeroSection = () => {
  return (
    <section className="relative min-h-[650px] lg:min-h-[700px] flex items-center overflow-hidden">
      {/* Imagen de fondo */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{ backgroundImage: "url('/img/hero.jpg')" }}
      />
      
      {/* Overlay degradado premium */}
      <div 
        className="absolute inset-0"
        style={{
          background: `linear-gradient(
            105deg,
            hsl(var(--primary) / 0.95) 0%,
            hsl(var(--primary) / 0.85) 30%,
            hsl(var(--primary) / 0.6) 60%,
            hsl(var(--primary) / 0.3) 80%,
            transparent 100%
          )`
        }}
      />

      {/* Contenido */}
      <div className="relative section-container py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Columna de texto - Alineada a la izquierda */}
          <div className="space-y-8">
            {/* Etiqueta superior */}
            <div className="inline-flex items-center px-4 py-1.5 bg-accent/20 backdrop-blur-sm rounded-full border border-accent/30">
              <span className="text-accent text-sm font-medium tracking-wide">
                Financiamiento vehicular
              </span>
            </div>

            {/* Título principal - Mayor peso visual */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-[1.1] tracking-tight">
              Créditos vehiculares y asesoría financiera a tu medida
            </h1>

            {/* Subtítulo - Mejor interlineado */}
            <p className="text-lg md:text-xl text-primary-foreground/85 leading-relaxed max-w-xl">
              Te ayudamos a acceder al crédito correcto y al vehículo ideal
            </p>

            {/* CTA Premium */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-accent text-white text-lg font-semibold rounded-xl shadow-lg shadow-accent/30 hover:shadow-xl hover:shadow-accent/40 hover:bg-accent/90 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <MessageCircle size={24} strokeWidth={2.5} />
              Solicita tu crédito por WhatsApp
            </a>
          </div>

          {/* Columna derecha - Espacio para imagen visible */}
          <div className="hidden lg:block" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

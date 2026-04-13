/**
 * ServicesPreview - Vista previa de servicios en la página de inicio
 * Tarjetas con imagen, título, descripción y CTA
 */

import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/593993491689";

// Datos de servicios
const services = [
  {
    image: "/img/asesoria.jpg",
    title: "Asesoría Financiera",
    description:
      "Evaluamos tu buró de crédito y gestionamos tu crédito ante bancos o cooperativas.",
  },
  {
    image: "/img/seminuevos.jpg",
    title: "Vehículos Seminuevos",
    description:
      "Acceso a más de 3.000 vehículos según marca, modelo y presupuesto.",
  },
  {
    image: "/img/rastreo.jpg",
    title: "Rastreo Satelital",
    description:
      "Servicios de seguridad y rastreo vehicular con respaldo especializado.",
  },
  {
    image: "/img/seguros.jpg",
    title: "Cobertura de Seguros",
    description:
      "Seguros vehiculares contra daños, terceros y seguros de vida con ahorro.",
  },
];

const ServicesPreview = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="section-container">
        {/* Encabezado de sección */}
        <div className="text-center mb-12">
          <h2 className="mb-4">Nuestros Servicios</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Soluciones integrales para tu movilidad y seguridad financiera
          </p>
        </div>

        {/* Grid de servicios */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              {/* Imagen */}
              <div className="h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>

              {/* Contenido */}
              <div className="p-5">
                <h3 className="text-lg mb-2">{service.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {service.description}
                </p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-accent font-medium text-sm hover:gap-2 transition-all"
                >
                  <MessageCircle size={16} />
                  Más información
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA a página de servicios */}
        <div className="text-center mt-10">
          <Link to="/servicios" className="btn-outline">
            Ver todos los servicios
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;

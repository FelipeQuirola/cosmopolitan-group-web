/**
 * Página de Servicios - COSMOPOLITAN GROUP
 * Detalle completo de cada servicio con imagen, ícono y CTA
 */

import { 
  Calculator, 
  Car, 
  MapPin, 
  Shield, 
  MessageCircle,
  CheckCircle,
  Home,
  CreditCard
} from "lucide-react";

const WHATSAPP_URL = "https://wa.me/593993491689";

// Datos completos de servicios (texto obligatorio según especificaciones)
const services = [
  {
    id: "asesoria",
    icon: Calculator,
    image: "/img/asesoria.jpg",
    title: "Asesoría Financiera",
    features: [
      "Evaluamos tu buró de crédito",
      "Te acompañamos para mejorar tu perfil",
      "Gestionamos tu crédito ante bancos o cooperativas",
    ],
    cta: "Solicita tu primera evaluación gratuita",
  },
  {
    id: "seminuevos",
    icon: Car,
    image: "/img/seminuevos.jpg",
    title: "Vehículos Seminuevos",
    features: [
      "Búsqueda de vehículos seminuevos",
      "Acceso a más de 3.000 vehículos",
      "Selección según marca, modelo y presupuesto",
    ],
    cta: "Encuentra tu vehículo ideal",
  },
  {
    id: "rastreo",
    icon: MapPin,
    image: "/img/rastreo.jpg",
    title: "Rastreo Satelital",
    features: [
      "Servicios de seguridad y rastreo vehicular",
      "Respaldo de servicio especializado",
      "Protección y localización de tu vehículo",
    ],
    cta: "Protege tu vehículo ahora",
  },
  {
    id: "seguros",
    icon: Shield,
    image: "/img/seguros.jpg",
    title: "Cobertura de Seguros",
    features: [
      "Seguros vehiculares contra daños y terceros",
      "Seguros de vida con ahorro",
      "Asesoría para encontrar la mejor opción del mercado",
    ],
    cta: "Cotiza tu seguro",
  },
  {
    id: "hipotecarios",
    icon: Home,
    image: "/img/hipotecarios.jpg",
    title: "Créditos Hipotecarios",
    features: [
      "Te asesoramos en la compra o construcción de tu vivienda",
      "Analizamos tu capacidad de pago y perfil financiero",
      "Gestionamos tu crédito hipotecario con entidades confiables",
    ],
    cta: "Recibe asesoría personalizada desde el primer paso",
  },
  {
    id: "consolidacion",
    icon: CreditCard,
    image: "/img/consolidacion.jpg",
    title: "Créditos de Consolidación de Deudas",
    features: [
      "Unificamos tus deudas en una sola cuota mensual",
      "Buscamos mejores tasas y plazos para tu tranquilidad",
      "Te ayudamos a ordenar tu historial crediticio",
    ],
    cta: "Solicita una evaluación financiera sin costo",
  },
];

const Servicios = () => {
  return (
    <main>
      {/* Header de página */}
      <section className="bg-primary py-16">
        <div className="section-container text-center">
          <h1 className="text-primary-foreground mb-4">Nuestros Servicios</h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Soluciones integrales para tu movilidad, seguridad financiera y
            protección vehicular
          </p>
        </div>
      </section>

      {/* Lista de servicios */}
      <section className="section-padding">
        <div className="section-container space-y-16">
          {services.map((service, index) => (
            <article
              key={service.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Imagen */}
              <div
                className={`overflow-hidden rounded-xl shadow-lg ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-72 object-cover"
                />
              </div>

              {/* Contenido */}
              <div className={`space-y-6 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                {/* Ícono y título */}
                <div className="flex items-center gap-4">
                  <div className="icon-circle">
                    <service.icon size={28} />
                  </div>
                  <h2 className="text-2xl md:text-3xl">{service.title}</h2>
                </div>

                {/* Lista de características */}
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle
                        size={20}
                        className="text-accent flex-shrink-0 mt-0.5"
                      />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  <MessageCircle size={20} />
                  {service.cta}
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Servicios;

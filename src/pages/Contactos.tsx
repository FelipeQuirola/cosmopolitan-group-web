/**
 * Página de Contactos - COSMOPOLITAN GROUP
 * Sin formulario de contacto según especificaciones
 * (Sin info redundante: todo se concentra en el bloque del mapa)
 */

import { MapPin, Phone, Mail, Clock, MessageCircle, Navigation } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/593993491689";
const MAPS_DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=-0.1886081998095335,-78.4826774250354";

const Contactos = () => {
  return (
    <main>
      {/* Header de página */}
      <section className="bg-primary py-16">
        <div className="section-container text-center">
          <h1 className="text-primary-foreground mb-4">Contáctanos</h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Agenda una cita o escríbenos por WhatsApp. Te atendemos en el menor tiempo posible.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container">
          <div className="max-w-5xl mx-auto">

            {/* BLOQUE PRINCIPAL: MAPA + DATOS (SIN REDUNDANCIAS) */}
            <div className="mb-12">
              <div className="bg-background rounded-3xl shadow-xl overflow-hidden border">
                {/* Header */}
                <div className="px-6 py-5 md:px-8 md:py-6">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-sm">
                        <MapPin size={16} className="text-accent" />
                        <span className="font-medium">Nuestra ubicación</span>
                      </div>
                      <h2 className="text-2xl md:text-3xl mt-3">Encuéntranos en Quito</h2>
                      <p className="text-muted-foreground mt-2 max-w-2xl">
                        Visítanos o abre la ruta directamente desde Google Maps.
                      </p>
                    </div>

                    {/* Acciones */}
                    <div className="flex items-center gap-3">
                      <a
                        href={MAPS_DIRECTIONS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline"
                      >
                        <Navigation size={18} />
                        Cómo llegar
                      </a>
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-whatsapp"
                      >
                        <MessageCircle size={18} />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>

                {/* Contenido: 2 columnas */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">
                  {/* Mapa */}
                  <div className="lg:col-span-3 relative min-h-[320px] md:min-h-[420px]">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3989.7967031846247!2d-78.4826774250354!3d-0.1886081998095335!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMMKwMTEnMTkuMCJTIDc4wrAyOCc0OC40Ilc!5e0!3m2!1ses!2sec!4v1769137131000!5m2!1ses!2sec"
                      className="absolute inset-0 w-full h-full border-0"
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Mapa Cosmopolitan Group"
                    />
                  </div>

                  {/* Detalles */}
                  <div className="lg:col-span-2 p-6 md:p-8 bg-secondary/30">
                    <div className="space-y-5">
                      <div className="flex gap-3">
                        <div className="icon-circle flex-shrink-0">
                          <MapPin size={20} />
                        </div>
                        <div>
                          <p className="font-semibold">Dirección</p>
                          <p className="text-muted-foreground text-sm">
                            Av 6 de diciembre e Ignacio bossano, Quito, Ecuador
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <div className="icon-circle flex-shrink-0">
                          <Clock size={20} />
                        </div>
                        <div>
                          <p className="font-semibold">Horario</p>
                          <p className="text-muted-foreground text-sm">
                            Lunes a Viernes: 9:00 - 18:00
                            <br />
                            Sábados: 9:00 - 13:00
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <div className="icon-circle flex-shrink-0">
                          <Phone size={20} />
                        </div>
                        <div className="space-y-1">
                          <p className="font-semibold">Teléfonos</p>
                          <a
                            href="tel:+593993491689"
                            className="block text-muted-foreground hover:text-accent transition-colors text-sm"
                          >
                            +593 993 491 689
                          </a>
                          <a
                            href="tel:+593963550438"
                            className="block text-muted-foreground hover:text-accent transition-colors text-sm"
                          >
                            +593 96 355 0438
                          </a>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <div className="icon-circle flex-shrink-0">
                          <Mail size={20} />
                        </div>
                        <div>
                          <p className="font-semibold">Correo</p>
                          <a
                            href="mailto:info@cosmopolitangroup.ec"
                            className="block text-muted-foreground hover:text-accent transition-colors text-sm"
                          >
                            info@cosmopolitangroup.ec
                          </a>
                        </div>
                      </div>

                      <div className="pt-2">
                        <a
                          href={MAPS_DIRECTIONS_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-outline w-full justify-center"
                        >
                          <Navigation size={18} />
                          Abrir en Google Maps
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Franja inferior */}
                <div className="px-6 py-4 md:px-8 border-t bg-background">
                  <p className="text-sm text-muted-foreground">
                    Si deseas, escríbenos por WhatsApp para coordinar una cita antes de tu visita.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Principal WhatsApp */}
            <div className="bg-secondary rounded-xl p-8 text-center">
              <h2 className="text-2xl mb-4">¿Tienes alguna pregunta?</h2>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Nuestros asesores están listos para ayudarte. Escríbenos por WhatsApp y recibe atención inmediata.
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp text-lg"
              >
                <MessageCircle size={24} />
                Hablar con un asesor
              </a>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
};

export default Contactos;

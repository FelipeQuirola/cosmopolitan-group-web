/**
 * Footer - Pie de página corporativo premium
 * Diseño sobrio y profesional con logo prominente
 */

import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary">
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Logo y descripción - Más prominente */}
          <div className="md:col-span-5 space-y-6">
            <img
              src="/logo1.png"
              alt="Cosmopolitan Group"
              className="h-16 w-auto"
            />
            <p className="text-primary-foreground/70 text-sm leading-relaxed max-w-sm">
              Créditos vehiculares, asesoría financiera y vehículos seminuevos
              en Ecuador. Tu aliado financiero de confianza.
            </p>
          </div>

          {/* Enlaces rápidos */}
          <div className="md:col-span-3 space-y-5">
            <h4 className="text-sm font-semibold text-primary-foreground uppercase tracking-wider">
              Navegación
            </h4>
            <nav className="flex flex-col gap-3">
              <Link
                to="/"
                className="text-primary-foreground/70 text-sm hover:text-accent transition-colors duration-200"
              >
                Inicio
              </Link>
              <Link
                to="/servicios"
                className="text-primary-foreground/70 text-sm hover:text-accent transition-colors duration-200"
              >
                Servicios
              </Link>
              <Link
                to="/contactos"
                className="text-primary-foreground/70 text-sm hover:text-accent transition-colors duration-200"
              >
                Contactos
              </Link>
            </nav>
          </div>

          {/* Información de contacto */}
          <div className="md:col-span-4 space-y-5">
            <h4 className="text-sm font-semibold text-primary-foreground uppercase tracking-wider">
              Contacto
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-accent flex-shrink-0 mt-0.5" />
                <span className="text-primary-foreground/70 text-sm">
                            Av 6 de diciembre e Ignacio bossano, Quito, Ecuador
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-accent flex-shrink-0" />
                <a
                  href="tel:+593993491689"
                  className="text-primary-foreground/70 text-sm hover:text-accent transition-colors duration-200"
                >
                  +593 99 349 1689
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-accent flex-shrink-0" />
                <a
                  href="mailto:info@cosmopolitangroup.ec"
                  className="text-primary-foreground/70 text-sm hover:text-accent transition-colors duration-200"
                >
                  info@cosmopolitangroup.ec
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-primary-foreground/10 mt-12 pt-8">
          <p className="text-primary-foreground/50 text-xs text-center tracking-wide">
            © {currentYear} Cosmopolitan Group. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

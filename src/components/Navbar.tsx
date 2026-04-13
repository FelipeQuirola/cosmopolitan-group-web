/**
 * Navbar - Componente de navegación principal premium
 * Header institucional con logo prominente y CTA secundario
 */

import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/593993491689";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Inicio", path: "/" },
    { name: "Servicios", path: "/servicios" },
    { name: "Contactos", path: "/contactos" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm shadow-md">
      <nav className="section-container">
        <div className="flex items-center justify-between h-24">
          {/* Logo - Elemento principal */}
          <Link to="/" className="flex items-center py-1">
            <img
              src="/logo.png"
              alt="Cosmopolitan Group"
              className="h-28 md:h-36 w-auto"
            />
          </Link>

          {/* Navegación Desktop */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium tracking-wide uppercase transition-colors duration-200 ${
                  isActive(link.path)
                    ? "text-accent"
                    : "text-foreground hover:text-accent"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA WhatsApp - Secundario */}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-accent/10 text-accent border border-accent/30 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-accent hover:text-white"
          >
            <MessageCircle size={18} />
            Hablar con un asesor
          </a>

          {/* Botón menú móvil */}
          <button
            className="md:hidden p-2 text-primary"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Menú"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Menú móvil */}
        {isMenuOpen && (
          <div className="md:hidden py-6 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium tracking-wide uppercase py-2 ${
                    isActive(link.path)
                      ? "text-accent"
                      : "text-foreground"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-5 py-3 bg-accent text-white rounded-lg text-sm font-medium mt-2"
                onClick={() => setIsMenuOpen(false)}
              >
                <MessageCircle size={18} />
                Hablar con un asesor
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;

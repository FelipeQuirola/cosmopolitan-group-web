/**
 * Página 404 - No encontrada
 */

import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Home } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <main className="min-h-[60vh] flex items-center justify-center">
      <div className="section-container text-center py-20">
        <h1 className="text-6xl font-bold text-accent mb-4">404</h1>
        <h2 className="text-2xl mb-4">Página no encontrada</h2>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          Lo sentimos, la página que buscas no existe o ha sido movida.
        </p>
        <Link to="/" className="btn-secondary">
          <Home size={20} />
          Volver al inicio
        </Link>
      </div>
    </main>
  );
};

export default NotFound;

/**
 * App principal - COSMOPOLITAN GROUP
 * Configuración de rutas y layout general
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Index from "./pages/Index";
import Servicios from "./pages/Servicios";
import Contactos from "./pages/Contactos";
import NotFound from "./pages/NotFound";
import ChatWidget from "./components/ui/ChatWidget";

const App = () => (
  <BrowserRouter>
    {/* Navbar fijo */}
    <Navbar />

    {/* Contenido de páginas */}
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/servicios" element={<Servicios />} />
      <Route path="/contactos" element={<Contactos />} />
      <Route path="*" element={<NotFound />} />
    </Routes>

    {/* Footer */}
    <Footer />

    {/* Chat flotante */}
    <ChatWidget />
  </BrowserRouter>
);

export default App;

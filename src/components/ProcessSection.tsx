/**
 * ProcessSection - Proceso de 4 pasos para obtener el crédito
 * Cada paso tiene ícono, título y descripción
 */

import { ClipboardList, UserCheck, FileSignature, Car } from "lucide-react";

// Datos del proceso (texto obligatorio según especificaciones)
const processSteps = [
  {
    icon: ClipboardList,
    title: "Solicita tu crédito",
    description:
      "Realiza tu solicitud en línea de manera rápida y sencilla. Recibirás una respuesta inmediata para que puedas avanzar en el proceso.",
  },
  {
    icon: UserCheck,
    title: "Asesoría personalizada",
    description:
      "Te ayudamos a encontrar el vehículo perfecto y el crédito que mejor se adapte a tus necesidades y presupuesto.",
  },
  {
    icon: FileSignature,
    title: "Firma de documentos",
    description:
      "Te acompañamos en cada paso del proceso de firma, ya sea en tu domicilio, oficina o concesionario.",
  },
  {
    icon: Car,
    title: "Estrena tu vehículo",
    description:
      "Disfruta de tu nuevo auto, ideal para uso familiar o para impulsar tu negocio.",
  },
];

const ProcessSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="section-container">
        {/* Encabezado de sección */}
        <div className="text-center mb-12">
          <h2 className="mb-4">¿Cómo funciona?</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Un proceso simple y transparente para que obtengas tu crédito
            vehicular
          </p>
        </div>

        {/* Grid de pasos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((step, index) => (
            <div
              key={index}
              className="process-card text-center"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Número de paso */}
              <div className="text-accent font-bold text-sm mb-4">
                Paso {index + 1}
              </div>

              {/* Ícono */}
              <div className="icon-circle mx-auto mb-4">
                <step.icon size={28} />
              </div>

              {/* Título */}
              <h3 className="text-lg mb-3">{step.title}</h3>

              {/* Descripción */}
              <p className="text-muted-foreground text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;

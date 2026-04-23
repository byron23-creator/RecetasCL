import React, { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import RecetaTemplate from "./RecetaTemplate";

/**
 * VistaPrevia
 * ───────────
 * Panel derecho: muestra la receta como hoja de papel física
 * y expone la función de impresión al componente padre.
 *
 * Props:
 *   datos       – { fecha, nombre, prescripcion, proximaCita }
 *   printRef    – ref externo (opcional) para disparar impresión desde el padre
 *   onPrintReady – callback que recibe la función handlePrint
 */
export default function VistaPrevia({ datos, onPrintReady }) {
  const recetaRef = useRef(null);

  // Configuración de react-to-print
  const handlePrint = useReactToPrint({
    contentRef: recetaRef,
    documentTitle: `Receta_${datos.nombre || "Paciente"}_${datos.fecha || ""}`,
    pageStyle: `
      @page {
        size: A5 portrait;
        margin: 0;
      }
      @media print {
        body {
          margin: 0;
          padding: 0;
          background: white;
        }
        #receta-imprimible {
          box-shadow: none !important;
          border-radius: 0 !important;
          width: 100% !important;
          min-height: 100vh !important;
        }
      }
    `,
  });

  // Exponer handlePrint al padre cuando esté listo
  React.useEffect(() => {
    if (onPrintReady) {
      onPrintReady(handlePrint);
    }
  }, [handlePrint, onPrintReady]);

  return (
    <div className="flex flex-col gap-4 h-full">
      {/* Encabezado del panel */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <span className="text-2xl">👁️</span>
            Vista Previa
          </h2>
          <p className="text-sm text-gray-500 mt-0.5">
            Así se verá la receta impresa.
          </p>
        </div>
        <button
          onClick={handlePrint}
          className="no-print flex items-center gap-2 bg-blue-700 hover:bg-blue-800 active:bg-blue-900 text-white font-semibold py-2 px-5 rounded-lg transition-colors duration-150 shadow-sm text-sm"
        >
          <span>🖨️</span>
          Imprimir PDF
        </button>
      </div>

      {/* Contenedor con efecto de escritorio / mesa */}
      <div
        className="flex-1 flex items-start justify-center overflow-auto py-4"
        style={{
          background: "linear-gradient(135deg, #c8d6e0 0%, #b8c8d8 100%)",
          borderRadius: "16px",
          minHeight: "500px",
        }}
      >
        {/* Sombra de papel */}
        <div
          style={{
            filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.28)) drop-shadow(0 2px 6px rgba(0,0,0,0.18))",
            transform: "rotate(-0.3deg)",
            transition: "transform 0.3s ease",
          }}
          className="hover:rotate-0"
        >
          {/* La receta en sí */}
          <RecetaTemplate
            ref={recetaRef}
            fecha={datos.fecha}
            nombre={datos.nombre}
            prescripcion={datos.prescripcion}
            proximaCita={datos.proximaCita}
          />
        </div>
      </div>

      {/* Leyenda inferior */}
      <p className="text-xs text-gray-400 text-center no-print">
        💡 Haz clic en <strong>Imprimir PDF</strong> para abrir el diálogo de impresión del sistema.
        Selecciona <em>"Guardar como PDF"</em> para obtener el archivo.
      </p>
    </div>
  );
}

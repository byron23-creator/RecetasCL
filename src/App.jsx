import React, { useState, useEffect, useCallback, useRef } from "react";
import FormularioReceta from "./components/FormularioReceta";
import VistaPrevia from "./components/VistaPrevia";
import { clinicaConfig } from "./config";

// ── Clave para localStorage ──────────────────────────────────
const STORAGE_KEY = "receta_medica_datos";

// ── Estado inicial vacío ─────────────────────────────────────
const estadoInicial = {
  fecha: new Date().toISOString().split("T")[0], // Hoy en formato YYYY-MM-DD
  nombre: "",
  prescripcion: "",
  proximaCita: "",
};

/**
 * App
 * ───
 * Componente raíz. Gestiona el estado global de la receta,
 * la persistencia en localStorage y la comunicación entre
 * el formulario y la vista previa.
 */
export default function App() {
  // ── Estado de los datos de la receta ────────────────────────
  const [datos, setDatos] = useState(() => {
    try {
      const guardados = localStorage.getItem(STORAGE_KEY);
      return guardados ? JSON.parse(guardados) : estadoInicial;
    } catch {
      return estadoInicial;
    }
  });

  // ── Estado de feedback "guardado" ────────────────────────────
  const [guardado, setGuardado] = useState(false);

  // ── Referencia a la función de impresión (viene de VistaPrevia) ──
  const printFnRef = useRef(null);

  // ── Guardar en localStorage automáticamente al cambiar datos ──
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(datos));
    } catch (e) {
      console.warn("No se pudo guardar en localStorage:", e);
    }
  }, [datos]);

  // ── Manejador de cambios en el formulario ────────────────────
  const handleChange = useCallback((campo, valor) => {
    setDatos((prev) => ({ ...prev, [campo]: valor }));
    setGuardado(false);
  }, []);

  // ── Guardar manualmente (con feedback visual) ────────────────
  const handleGuardar = useCallback(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(datos));
      setGuardado(true);
      setTimeout(() => setGuardado(false), 2500);
    } catch (e) {
      console.warn("Error al guardar:", e);
    }
  }, [datos]);

  // ── Limpiar formulario ───────────────────────────────────────
  const handleLimpiar = useCallback(() => {
    if (window.confirm("¿Deseas limpiar todos los campos para una nueva receta?")) {
      const nuevo = { ...estadoInicial, fecha: new Date().toISOString().split("T")[0] };
      setDatos(nuevo);
      setGuardado(false);
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  // ── Recibir la función de impresión desde VistaPrevia ────────
  const handlePrintReady = useCallback((fn) => {
    printFnRef.current = fn;
  }, []);

  // ── Disparar impresión desde el formulario ───────────────────
  const handleImprimir = useCallback(() => {
    if (printFnRef.current) {
      printFnRef.current();
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#e8edf2" }}>
      {/* ══════════════════════════════════════════
          BARRA SUPERIOR
          ══════════════════════════════════════════ */}
      <header className="bg-white shadow-sm border-b border-gray-200 no-print">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-700 flex items-center justify-center text-white text-lg font-bold shadow">
              ⚕️
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900 leading-tight">
                Generador de Recetas Médicas
              </h1>
              <p className="text-xs text-gray-500">
                {clinicaConfig.nombreDoctora} · {clinicaConfig.especialidad}
              </p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs text-gray-400 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-200">
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block"></span>
            Datos guardados localmente
          </div>
        </div>
      </header>

      {/* ══════════════════════════════════════════
          CONTENIDO PRINCIPAL — DOS COLUMNAS
          ══════════════════════════════════════════ */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 no-print">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* ── Columna izquierda: Formulario ── */}
          <div className="lg:sticky lg:top-6">
            <FormularioReceta
              datos={datos}
              onChange={handleChange}
              onGuardar={handleGuardar}
              onLimpiar={handleLimpiar}
              onImprimir={handleImprimir}
              guardado={guardado}
            />
          </div>

          {/* ── Columna derecha: Vista Previa ── */}
          <div>
            <VistaPrevia
              datos={datos}
              onPrintReady={handlePrintReady}
            />
          </div>
        </div>
      </main>

      {/* ══════════════════════════════════════════
          PIE DE PÁGINA
          ══════════════════════════════════════════ */}
      <footer className="no-print text-center py-4 text-xs text-gray-400 border-t border-gray-200 bg-white">
        © {new Date().getFullYear()} · {clinicaConfig.nombreClinica} · Todos los derechos reservados
      </footer>
    </div>
  );
}

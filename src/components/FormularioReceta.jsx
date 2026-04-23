import React from "react";

/**
 * FormularioReceta
 * ────────────────
 * Panel izquierdo con los campos editables de la receta.
 *
 * Props:
 *   datos        – { fecha, nombre, prescripcion, proximaCita }
 *   onChange     – función que recibe (campo, valor)
 *   onGuardar    – función para guardar en localStorage
 *   onLimpiar    – función para limpiar el formulario
 *   onImprimir   – función que dispara react-to-print
 *   guardado     – boolean, indica si se guardó recientemente
 */
export default function FormularioReceta({
  datos,
  onChange,
  onGuardar,
  onLimpiar,
  onImprimir,
  guardado,
}) {
  const handleChange = (e) => {
    onChange(e.target.name, e.target.value);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col gap-5 h-full">
      {/* Título del panel */}
      <div className="border-b border-gray-200 pb-4">
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <span className="text-2xl">📋</span>
          Datos de la Receta
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Completa los campos y la vista previa se actualizará en tiempo real.
        </p>
      </div>

      {/* ── Campo: Fecha ── */}
      <div className="flex flex-col gap-1">
        <label
          htmlFor="fecha"
          className="text-sm font-semibold text-gray-700 uppercase tracking-wide"
        >
          Fecha
        </label>
        <input
          id="fecha"
          name="fecha"
          type="date"
          value={datos.fecha}
          onChange={handleChange}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
        />
      </div>

      {/* ── Campo: Nombre del Paciente ── */}
      <div className="flex flex-col gap-1">
        <label
          htmlFor="nombre"
          className="text-sm font-semibold text-gray-700 uppercase tracking-wide"
        >
          Nombre del Paciente
        </label>
        <input
          id="nombre"
          name="nombre"
          type="text"
          value={datos.nombre}
          onChange={handleChange}
          placeholder="Ej. Juan Carlos Pérez López"
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
        />
      </div>

      {/* ── Campo: Prescripción ── */}
      <div className="flex flex-col gap-1 flex-1">
        <label
          htmlFor="prescripcion"
          className="text-sm font-semibold text-gray-700 uppercase tracking-wide"
        >
          Prescripción
        </label>
        <textarea
          id="prescripcion"
          name="prescripcion"
          value={datos.prescripcion}
          onChange={handleChange}
          placeholder={`Ej.\n1. Amoxicilina 500mg\n   Tomar 1 cápsula cada 8 horas por 7 días.\n\n2. Ibuprofeno 400mg\n   Tomar 1 tableta cada 6 horas con alimentos.`}
          rows={10}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition resize-none flex-1 font-mono leading-relaxed"
        />
      </div>

      {/* ── Campo: Próxima Cita ── */}
      <div className="flex flex-col gap-1">
        <label
          htmlFor="proximaCita"
          className="text-sm font-semibold text-gray-700 uppercase tracking-wide"
        >
          Próxima Cita
        </label>
        <input
          id="proximaCita"
          name="proximaCita"
          type="text"
          value={datos.proximaCita}
          onChange={handleChange}
          placeholder="Ej. 26 de marzo de 2026 a las 10:00 a.m."
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
        />
      </div>

      {/* ── Botones de acción ── */}
      <div className="flex flex-col gap-3 pt-2 border-t border-gray-200">
        {/* Guardar */}
        <button
          onClick={onGuardar}
          className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors duration-150 shadow-sm"
        >
          {guardado ? (
            <>
              <span>✅</span>
              <span>¡Guardado!</span>
            </>
          ) : (
            <>
              <span>💾</span>
              <span>Guardar en dispositivo</span>
            </>
          )}
        </button>

        {/* Imprimir */}
        <button
          onClick={onImprimir}
          className="w-full flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 active:bg-blue-900 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors duration-150 shadow-sm"
        >
          <span>🖨️</span>
          <span>Imprimir / Guardar PDF</span>
        </button>

        {/* Limpiar */}
        <button
          onClick={onLimpiar}
          className="w-full flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-gray-700 font-semibold py-2 px-4 rounded-lg transition-colors duration-150 text-sm"
        >
          <span>🗑️</span>
          <span>Nueva receta (limpiar)</span>
        </button>
      </div>

      {/* Nota informativa */}
      <p className="text-xs text-gray-400 text-center -mt-1">
        Los datos se guardan automáticamente en este dispositivo.
      </p>
    </div>
  );
}

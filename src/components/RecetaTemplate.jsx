import React from "react";
import { clinicaConfig } from "../config";

/**
 * RecetaTemplate
 * ──────────────
 * Réplica exacta de la receta médica de la imagen.
 * Este componente es el que se imprime con react-to-print.
 *
 * Props:
 *   fecha        – string
 *   nombre       – string
 *   prescripcion – string
 *   proximaCita  – string
 */
// Formatea fecha ISO (YYYY-MM-DD) a "20 de marzo de 2026"
function formatearFecha(fechaISO) {
  if (!fechaISO) return "";
  try {
    // Parsear como fecha local para evitar desfase de zona horaria
    const [year, month, day] = fechaISO.split("-").map(Number);
    const fecha = new Date(year, month - 1, day);
    return fecha.toLocaleDateString("es-GT", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return fechaISO;
  }
}

const RecetaTemplate = React.forwardRef(function RecetaTemplate(
  { fecha, nombre, prescripcion, proximaCita },
  ref
) {
  const cfg = clinicaConfig;
  const fechaFormateada = formatearFecha(fecha);

  return (
    <div
      id="receta-imprimible"
      ref={ref}
      style={{
        width: "148mm",          /* A5 ancho */
        minHeight: "210mm",      /* A5 alto  */
        backgroundColor: "#ffffff",
        fontFamily: "'Lato', sans-serif",
        fontSize: "11px",
        color: cfg.colores.textoGeneral,
        padding: "10mm 8mm 8mm 8mm",
        boxSizing: "border-box",
        position: "relative",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* ══════════════════════════════════════════
          ENCABEZADO
          ══════════════════════════════════════════ */}
      <div style={{ display: "flex", alignItems: "flex-start", marginBottom: "6px" }}>
        {/* Logo SVG */}
        <div
          style={{ flexShrink: 0, marginRight: "8px", marginTop: "4px" }}
          dangerouslySetInnerHTML={{ __html: cfg.logoSVG }}
        />

        {/* Nombre + especialidad */}
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "20px",
              fontWeight: "600",
              color: cfg.colores.nombreDoctora,
              lineHeight: "1.2",
              letterSpacing: "0.3px",
            }}
          >
            {cfg.nombreDoctora}
          </div>
          <div
            style={{
              fontSize: "11px",
              color: cfg.colores.especialidad,
              marginTop: "3px",
              letterSpacing: "0.5px",
            }}
          >
            {cfg.especialidad}
          </div>
          <div
            style={{
              fontSize: "11px",
              color: cfg.colores.especialidad,
              letterSpacing: "0.5px",
            }}
          >
            Colegiado {cfg.colegiado}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════
          DATOS DE LA CLÍNICA
          ══════════════════════════════════════════ */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          borderTop: "1px solid #cccccc",
          paddingTop: "5px",
          marginBottom: "6px",
          fontSize: "10px",
        }}
      >
        {/* Dirección */}
        <div>
          <span
            style={{
              color: cfg.colores.etiquetaClinica,
              fontWeight: "700",
              fontSize: "11px",
            }}
          >
            Clínica:{" "}
          </span>
          <span style={{ color: cfg.colores.textoGeneral }}>
            {cfg.nombreClinica}
          </span>
          <br />
          <span style={{ paddingLeft: "42px", color: cfg.colores.textoGeneral }}>
            {cfg.direccionLinea1}
          </span>
          <br />
          <span style={{ paddingLeft: "42px", color: cfg.colores.textoGeneral }}>
            {cfg.direccionLinea2}
          </span>
        </div>

        {/* Teléfonos */}
        <div style={{ textAlign: "right", whiteSpace: "nowrap" }}>
          <div style={{ fontWeight: "700", marginBottom: "1px" }}>
            PBX:{" "}
            <span style={{ fontWeight: "400" }}>{cfg.telefonos[0]}</span>
          </div>
          <div style={{ paddingLeft: "30px" }}>{cfg.telefonos[1]}</div>
        </div>
      </div>

      {/* ══════════════════════════════════════════
          CAMPOS: FECHA y NOMBRE
          ══════════════════════════════════════════ */}
      <div
        style={{
          border: "1px solid #555",
          marginBottom: "0",
        }}
      >
        {/* FECHA */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            borderBottom: "1px solid #555",
            padding: "4px 8px",
            minHeight: "22px",
          }}
        >
          <span style={{ fontWeight: "700", fontSize: "11px", minWidth: "60px" }}>
            FECHA:
          </span>
          <span style={{ flex: 1, fontSize: "11px", paddingLeft: "8px" }}>
            {fechaFormateada}
          </span>
        </div>

        {/* NOMBRE */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            padding: "4px 8px",
            minHeight: "22px",
          }}
        >
          <span style={{ fontWeight: "700", fontSize: "11px", minWidth: "60px" }}>
            NOMBRE:
          </span>
          <span style={{ flex: 1, fontSize: "11px", paddingLeft: "8px" }}>
            {nombre}
          </span>
        </div>
      </div>

      {/* ══════════════════════════════════════════
          ÁREA Rp. (PRESCRIPCIÓN)
          ══════════════════════════════════════════ */}
      <div
        style={{
          border: `2px solid ${cfg.colores.bordeRp}`,
          outline: `2px solid ${cfg.colores.bordeDecoRp}`,
          outlineOffset: "-5px",
          flex: 1,
          minHeight: "100mm",
          position: "relative",
          padding: "8px 10px",
          marginBottom: "0",
          overflow: "hidden",
        }}
      >
        {/* Etiqueta Rp. */}
        <div
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontStyle: "italic",
            fontSize: "16px",
            fontWeight: "600",
            color: cfg.colores.bordeRp,
            marginBottom: "6px",
          }}
        >
          Rp.
        </div>

        {/* Marca de agua: corazón con ECG */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            opacity: 0.12,
            pointerEvents: "none",
            zIndex: 0,
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 200 160"
            width="180"
            height="140"
          >
            {/* Corazón */}
            <path
              d="M100 130 C60 100 20 80 20 50 C20 25 40 10 60 10 C75 10 90 20 100 35 C110 20 125 10 140 10 C160 10 180 25 180 50 C180 80 140 100 100 130Z"
              fill="none"
              stroke="#e07070"
              strokeWidth="5"
            />
            {/* ECG line */}
            <polyline
              points="10,80 40,80 50,60 60,100 70,40 80,80 90,80 100,80 110,80 120,80 130,80 140,80 150,80 160,80 190,80"
              fill="none"
              stroke="#cccccc"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Texto de prescripción */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            fontSize: "11px",
            lineHeight: "1.8",
            whiteSpace: "pre-wrap",
            minHeight: "60mm",
            color: cfg.colores.textoGeneral,
          }}
        >
          {prescripcion}
        </div>

        {/* Sello / Firma (esquina inferior derecha) */}
        <div
          style={{
            position: "absolute",
            bottom: "8px",
            right: "8px",
            border: "1px solid #888",
            padding: "4px 8px",
            textAlign: "center",
            fontSize: "9px",
            color: "#444",
            backgroundColor: "rgba(255,255,255,0.85)",
            zIndex: 2,
          }}
        >
          <div
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontStyle: "italic",
              fontSize: "10px",
              fontWeight: "600",
              color: cfg.colores.nombreDoctora,
            }}
          >
            {cfg.nombreCorto}
          </div>
          <div>{cfg.subespecialidad}</div>
          <div>Colegiado No. {cfg.colegiado}</div>
        </div>
      </div>

      {/* ══════════════════════════════════════════
          PIE: PRÓXIMA CITA + FIRMA
          ══════════════════════════════════════════ */}
      <div
        style={{
          border: "1px solid #555",
          borderTop: "none",
          display: "flex",
          alignItems: "center",
          minHeight: "22px",
        }}
      >
        {/* Próxima Cita */}
        <div
          style={{
            flex: 1,
            padding: "4px 8px",
            borderRight: "1px solid #555",
            fontSize: "11px",
          }}
        >
          <span style={{ fontWeight: "700" }}>Próxima Cita: </span>
          <span>{proximaCita}</span>
        </div>

        {/* Dra. (espacio para firma) */}
        <div
          style={{
            padding: "4px 12px",
            fontSize: "11px",
            fontWeight: "700",
            whiteSpace: "nowrap",
          }}
        >
          Dra. _______________
        </div>
      </div>
    </div>
  );
});

export default RecetaTemplate;

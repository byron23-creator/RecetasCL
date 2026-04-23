/**
 * ============================================================
 *  CONFIGURACIÓN DE LA CLÍNICA — EDITAR AQUÍ LOS DATOS FIJOS
 * ============================================================
 *
 *  Todos los componentes leen de este archivo.
 *  Para personalizar la receta, solo modifica los valores
 *  de este objeto y los cambios se reflejarán en toda la app.
 */

export const clinicaConfig = {
  // ── Datos de la doctora ──────────────────────────────────
  nombreDoctora: "Dra. Dairin Abigail Cruz Gonzalez",
  nombreCorto: "Dra. Dairin Cruz González",
  especialidad: "Medicina General",
  subespecialidad: "Médica y Cirujana",
  colegiado: "24,932",

  // ── Datos de la clínica ──────────────────────────────────
  nombreClinica: 'Transforma Salud',
  direccionLinea1: "5ta avenida 30-87",
  direccionLinea2: "Col. Bendicion de Dios, Mixco, Guatemala",

  // ── Teléfonos ────────────────────────────────────────────
  telefonos: ["3049 - 1684"],

  // ── Logo de la clínica (SVG inline como string) ──────────
  // Puedes reemplazar este SVG con un Base64 de tu logo real:
  // logoBase64: "data:image/png;base64,iVBORw0KGgo..."
  // Por ahora se usa un SVG que replica el estilo de la imagen.
  logoSVG: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90" width="110" height="85">
    <!-- Estetoscopio -->
    <ellipse cx="22" cy="55" rx="10" ry="10" fill="none" stroke="#b0b8c0" stroke-width="3"/>
    <path d="M22 45 Q22 25 35 20 Q48 15 48 30" fill="none" stroke="#b0b8c0" stroke-width="3" stroke-linecap="round"/>
    <path d="M48 30 Q48 15 61 20 Q74 25 74 45" fill="none" stroke="#b0b8c0" stroke-width="3" stroke-linecap="round"/>
    <circle cx="48" cy="30" r="3" fill="#b0b8c0"/>
    <line x1="74" y1="45" x2="74" y2="60" stroke="#b0b8c0" stroke-width="3" stroke-linecap="round"/>
    <circle cx="74" cy="63" r="4" fill="#b0b8c0"/>
    <!-- Familia (siluetas) -->
    <!-- Adulto izquierdo -->
    <circle cx="60" cy="28" r="5" fill="#3a9a9a"/>
    <path d="M55 35 Q60 33 65 35 L67 50 L53 50 Z" fill="#3a9a9a"/>
    <!-- Adulto derecho -->
    <circle cx="78" cy="28" r="5" fill="#3a9a9a"/>
    <path d="M73 35 Q78 33 83 35 L85 50 L71 50 Z" fill="#3a9a9a"/>
    <!-- Niño centro -->
    <circle cx="69" cy="32" r="4" fill="#5ababa"/>
    <path d="M65 38 Q69 36 73 38 L74 50 L64 50 Z" fill="#5ababa"/>
    <!-- Niño pequeño izquierdo -->
    <circle cx="52" cy="35" r="3" fill="#5ababa"/>
    <path d="M49 40 Q52 38 55 40 L56 50 L48 50 Z" fill="#5ababa"/>
    <!-- Niño pequeño derecho -->
    <circle cx="86" cy="35" r="3" fill="#5ababa"/>
    <path d="M83 40 Q86 38 89 40 L90 50 L82 50 Z" fill="#5ababa"/>
  </svg>`,

  // ── Colores de la receta ─────────────────────────────────
  colores: {
    nombreDoctora: "#2a6a8a",   // Azul teal oscuro para el nombre
    especialidad: "#4a4a4a",    // Gris oscuro
    etiquetaClinica: "#cc2222", // Rojo para "Clínica:"
    bordeRp: "#3a5a8a",         // Azul para el borde del área Rp.
    bordeDecoRp: "#d4547a",     // Rosa/magenta para el borde decorativo
    labelCampos: "#1a1a1a",     // Negro para FECHA, NOMBRE
    textoGeneral: "#2a2a2a",    // Texto general
  },
};

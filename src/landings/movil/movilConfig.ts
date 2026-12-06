// ============================================================================
// CONFIGURACIÓN EXCLUSIVA DE PLANES MÓVILES (/planes-moviles)
// ============================================================================
// INSTRUCCIONES:
// Cuando te entreguen el número telefónico oficial y el queueId de la sección
// Planes Móviles, pega únicamente los valores aquí abajo y vuelve a compilar
// (`npm run build`). No necesitas modificar ningún otro archivo.
//
// RESPALDO AUTOMÁTICO:
// Mientras estas constantes estén vacías (""), /planes-moviles usará como
// respaldo seguro los valores de Hogar para evitar enlaces rotos o envíos
// fallidos. En cuanto pegues los nuevos valores, funcionarán de inmediato.
// ============================================================================

export const MOVIL_CONTACT = {
  /** Número visible en pantalla (ej. "(01) 7012099") */
  display: "",
  /** Número para el enlace tel: solo dígitos locales sin +51 (ej. "017012099") */
  tel: "",
} as const;

/** ID de cola (queueId) asignado por el CRM para /planes-moviles (ej. "265") */
export const MOVIL_QUEUE_ID = "";

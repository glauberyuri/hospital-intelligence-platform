/** Formata minutos em "Xh Ym" ou "X min". */
export function fmtMin(m) {
    if (m == null) return "—";
    if (m < 60) return `${m} min`;
    const h = Math.floor(m / 60);
    const r = m % 60;
    return `${h}h ${r}m`;
  }
  
  /** Hora curta (HH:MM). */
  export function fmtHourMinute(date) {
    return date.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  }
  
  /** Data por extenso em pt-BR. */
  export function fmtDateLong(date) {
    return date.toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  }
  
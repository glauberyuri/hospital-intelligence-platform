/**
 * NotificationBanner
 * Faixa animada de alerta de novo pedido no topo do dashboard.
 * Rotaciona entre múltiplas notificações a cada 6s.
 */
import { useEffect, useState } from "react";
import { Bell } from "lucide-react";
import { cn } from "@/lib/utils";

export function NotificationBanner({ notificacoes = [] }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (notificacoes.length <= 1) return;
    const t = setInterval(() => {
      setIdx((i) => (i + 1) % notificacoes.length);
    }, 6000);
    return () => clearInterval(t);
  }, [notificacoes.length]);

  if (!notificacoes.length) return null;
  const n = notificacoes[idx] ?? {};

  return (
    <div
      className={cn(
        "flex items-center gap-6 rounded-lg border-2 border-destructive/70 bg-destructive/10 px-6 py-1 shadow-lg",
        "animate-in fade-in slide-in-from-top-4"
      )}
    >
      <div className="flex items-center gap-3 text-destructive">
        <Bell className="h-6 w-8 animate-pulse" />
        <span className="text-2xl font-black uppercase tracking-wide">Novo Pedido</span>
      </div>

      <div className="h-10 w-px bg-destructive/40" />

      <Field label="Paciente" value={n.paciente} strong />
      <Field label="Setor" value={n.setor} />
      <Field label="Médico" value={n.medico} />
      <Field label="Horário" value={n.horario} mono />

      {notificacoes.length > 1 && (
        <div className="ml-auto flex items-center gap-1">
          {notificacoes.map((_, i) => (
            <span
              key={i}
              className={cn(
                "h-2 w-2 rounded-full transition-colors",
                i === idx ? "bg-destructive" : "bg-destructive/30"
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function Field({ label, value, strong, mono }) {
  return (
    <div className="flex flex-col leading-tight">
      <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <span
        className={cn(
          "text-foreground truncate",
          strong ? "text-xl font-black" : "text-lg font-semibold",
          mono && "tabular-nums"
        )}
      >
        {value ?? "—"}
      </span>
    </div>
  );
}

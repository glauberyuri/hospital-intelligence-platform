import { cn } from "@/lib/utils";
import { fmtMin } from "@/lib/format";

export function CriticosPanel({ criticos = [], topSetores = [] }) {
  return (
    <div className="h-full grid grid-cols-1 gap-4">
      <div className="flex flex-col gap-2 min-h-0">
        {criticos.slice(0, 3).map((p, i) => (
          <div
            key={i}
            className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-danger/10 border border-danger/40"
          >
            <div className="min-w-0">
              <div className="font-bold text-sm truncate">
                {p.paciente}
              </div>
              <div className="text-xs text-muted-foreground truncate">
                {p.setor}
              </div>
            </div>

            <div className="text-right shrink-0">
              <div className="text-xl font-bold text-danger tabular-nums leading-none">
                {fmtMin(p.aberto_min)}
              </div>
              <div className="text-[9px] uppercase text-danger/80 font-bold">
                {p.prioridade}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
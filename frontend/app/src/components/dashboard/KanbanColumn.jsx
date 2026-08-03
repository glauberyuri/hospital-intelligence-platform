import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const TONE = {
  warning: { text: "text-warning", border: "border-warning/50", dot: "bg-warning" },
  success: { text: "text-success", border: "border-success/50", dot: "bg-success" },
  info: { text: "text-info", border: "border-info/50", dot: "bg-info" },
};

export function KanbanColumn({ title, tone = "info", count = 0, items = [] }) {
  const t = TONE[tone] ?? TONE.info;

  return (
    <Card
      className={cn(
        "flex flex-col bg-card border-l-4 shadow-md overflow-hidden",
        t.border
      )}
    >
      {/* HEADER */}
      <div className="px-4 flex items-center justify-between border-b border-border">
        <div
          className={cn(
            "flex items-center gap-2 font-bold uppercase tracking-wide text-sm",
            t.text
          )}
        >
          <span className={cn("h-3 w-3 rounded-full", t.dot)} />
          {title}
        </div>

        <span className="text-xs font-bold text-muted-foreground tabular-nums">
          {count}
        </span>
      </div>

      <div className="p-2 grid grid-cols-2 gap-2">

        {items.slice(0, 4).map((it, i) => (
          <div
            key={i}
            className="rounded-md bg-background/40 border border-border px-3 py-2 flex flex-col gap-1"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-xs truncate">
                {it.paciente} 
              </span>

              <span className={cn("text-xs font-bold tabular-nums", t.text)}>
                Atendimento: {it.codigo}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs gap-2">
              <span className="px-2 py-0.5 rounded bg-muted text-muted-foreground truncate max-w-[60%] font-semibold">
                {it.convenio}
              </span>

              <span className="text-muted-foreground truncate">
                {it.sub}
              </span>
            </div>
          </div>
        ))}

        {items.length === 0 && (
          <div className="flex items-center justify-center h-full text-muted-foreground text-xs">
            Nenhum paciente
          </div>
        )}
      </div>
    </Card>
  );
}
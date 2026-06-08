
import { Wifi, WifiOff } from "lucide-react";
import { cn } from "../../lib/utils";

export function StatusPill({ online, lastUpdate }) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold",
        online
          ? "border-success/40 bg-success/10 text-success"
          : "border-danger/40 bg-danger/10 text-danger"
      )}
    >
      {online ? (
        <Wifi className="h-4 w-4" />
      ) : (
        <WifiOff className="h-4 w-4" />
      )}

      <span>{online ? "Online" : "Offline"}</span>

      {lastUpdate && (
        <span className="text-muted-foreground font-normal">
          · {new Date(lastUpdate).toLocaleTimeString("pt-BR", {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      )}
    </div>
  );
}
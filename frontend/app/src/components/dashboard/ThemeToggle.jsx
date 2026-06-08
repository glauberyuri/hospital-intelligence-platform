import { Sun, Moon, MonitorCog } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { cn } from "../../lib/utils";

export function ThemeToggle() {
  const { mode, toggle } = useTheme();
  const Icon = mode === "light" ? Sun : mode === "dark" ? Moon : MonitorCog;
  const label = mode === "light" ? "Claro" : mode === "dark" ? "Escuro" : "Auto";
  return (
    <button
      type="button"
      onClick={toggle}
      title={`Tema: ${label} (clique para alternar)`}
      className={cn(
        "flex items-center gap-2 px-4 py-2 rounded-full border text-base font-semibold",
        "bg-card border-border text-foreground hover:bg-accent transition-colors",
      )}
    >
      <Icon className="h-5 w-5" />
      <span>{label}</span>
    </button>
  );
}

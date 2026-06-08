import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils"; 

const TONE = {
  info: {
    border: "border-info/40",
    bg: "bg-info/10",
    text: "text-info",
    icon: "bg-info/20 text-info",
  },
  success: {
    border: "border-success/40",
    bg: "bg-success/10",
    text: "text-success",
    icon: "bg-success/20 text-success",
  },
  warning: {
    border: "border-warning/50",
    bg: "bg-warning/10",
    text: "text-warning",
    icon: "bg-warning/20 text-warning",
  },
  danger: {
    border: "border-danger/50",
    bg: "bg-danger/15",
    text: "text-danger",
    icon: "bg-danger/25 text-danger",
  },
};

export function Kpi({
  label,
  value,
  icon,
  tone = "info",
  trend,
  trendLabel,
  suffix,
  description, // ← NOVO
}) {
  const t = TONE[tone] ?? TONE.info;

  const safeValue =
    value === null || value === undefined || value === ""
      ? "—"
      : value;

  const isNumber = typeof safeValue === "number";

  const hasTrend = typeof trend === "number";

  const trendColor =
    trend > 0
      ? "text-success"
      : trend < 0
      ? "text-danger"
      : "text-muted-foreground";

  return (
    <Card className={cn("border-l-4 shadow-md", t.border, t.bg)}>
     <CardContent className="h-full min-h-[10px] flex items-center gap-4">

        {/* ICON */}
        <div
          className={cn(
            "h-14 w-14 rounded-xl flex items-center justify-center shrink-0",
            t.icon
          )}
        >
          {icon}
        </div>

        <div className="min-w-0 w-full flex flex-col justify-center">

          {/* TOP */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground truncate">
              {label}
            </div>

            <div className="flex items-end gap-2 mt-1">
              <div
                className={cn(
                  "text-[42px] font-bold tabular-nums leading-none truncate",
                  t.text
                )}
              >
                {safeValue}

                {suffix && safeValue !== "—" && (
                  <span className="text-lg ml-1">{suffix}</span>
                )}
              </div>

              {/* TREND */}
              {hasTrend && (
                <div className={cn("text-sm font-semibold whitespace-nowrap", trendColor)}>
                  {trend > 0 ? "↑" : trend < 0 ? "↓" : "•"} {Math.abs(trend)}%
                </div>
              )}
            </div>
          </div>

          {description && (
            <div className="mt-1">
              <div className="h-px w-full bg-border mb-2" />
              <div className="text-[20px] font-medium text-muted-foreground opacity-80 truncate">
                {description}
              </div>
            </div>
          )}

          {trendLabel && (
            <div className="text-xs text-muted-foreground mt-1 truncate">
              {trendLabel}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
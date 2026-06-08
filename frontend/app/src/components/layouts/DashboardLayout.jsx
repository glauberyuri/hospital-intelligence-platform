/**
 * DashboardLayout
 * Layout fixo 1920x1080 com auto-scale para qualquer TV/monitor.
 * Estrutura em grid vertical: header / KPIs / charts1 / charts2 / kanban.
 */
import { useAutoScale } from "../../hooks/useAutoScale";

export function DashboardLayout({ children }) {
  const stageRef = useAutoScale(1920, 1080);

  return (
    <div className="fixed inset-0 bg-background overflow-hidden">
      <div
        ref={stageRef}
        className="absolute left-1/2 top-1/2 origin-center"
        style={{ width: 1920, height: 1080 }}
      >
        <div className="w-full h-full flex flex-col p-4 gap-3">{children}</div>
      </div>
    </div>
  );
}

export function DashboardRow({
  children,
  cols = 3,
  grow = false,
  height,
  className = "",
}) {
  const colsClassMap = {
    1: "grid-cols-1",
    2: "grid-cols-2",
    3: "grid-cols-3",
    4: "grid-cols-4",
    5: "grid-cols-5",
    6: "grid-cols-6",
    12: "grid-cols-12",
  };

  const colsClass = colsClassMap[cols] || "grid-cols-3";

  return (
    <section
      className={`grid ${colsClass} gap-4 min-h-0 ${
        grow ? "flex-1" : "shrink-0"
      } ${className}`}
      style={
        height
          ? {
              height: typeof height === "number" ? `${height}px` : height,
              minHeight: typeof height === "number" ? `${height}px` : height,
            }
          : undefined
      }
    >
      {children}
    </section>
  );
}

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function Panel({ title, children, className = "" }) {
  return (
    <Card className={cn("h-full rounded-2xl shadow-md overflow-hidden", className)}>
      <CardContent className="h-full  overflow-hidden">
        <h2 className="h-[24px] text-sm font-bold uppercase tracking-wider text-muted-foreground">
          {title}
        </h2>

        <div className="h-[calc(100%-24px)] min-h-0 overflow-hidden">
          {children}
        </div>
      </CardContent>
    </Card>
  );
}
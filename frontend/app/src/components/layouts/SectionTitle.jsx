import { cn } from "@/lib/utils";

export function SectionTitle({ children, className }) {
  return (
    <div
      className={cn(
        "text-base font-bold uppercase tracking-wide text-muted-foreground",
        className,
      )}
    >
      {children}
    </div>
  );
}

import { StatusPill } from "../dashboard/StatusPill";
import { ThemeToggle } from "../dashboard/ThemeToggle";
import { fmtHourMinute, fmtDateLong } from "../../lib/format";
import { useEffect, useState } from "react";

export function Header({ now, online, lastUpdate }) {
  const [currentTime, setCurrentTime] = useState(now || new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <header className="flex items-center justify-between h-[80px]">
      
      <div className="flex items-center gap-5 min-w-0">
        <div className="h-56 w-56 rounded-2xl flex items-center justify-center flex-shrink-0">
            <img
            src="/logo-hospital.png"
            alt="Logo Hospital"
            className="h-full w-full object-contain p-2"
            onError={() => setError(true)}
            />
        </div>

        <div className="min-w-0">
          <h1 className="text-[34px] font-bold leading-tight tracking-tight truncate">
            Laboratório Inteligente
          </h1>

          <p className="text-[16px] text-muted-foreground truncate">
            Hospital das Clínicas Dr. Mário Ribeiro ·  Gestão à vista · SLA · Gargalos · Eficiência Operacional · Tempo Real
          </p>
        </div>
      </div>

      <div className="flex items-center gap-6">
        
        <StatusPill
          online={online}
          lastUpdate={lastUpdate}
        />

        <ThemeToggle />

        <div className="text-right min-w-[180px]">
          <div className="text-[56px] font-bold tabular-nums tracking-tight text-primary leading-none">
            {fmtHourMinute(currentTime)}
          </div>

          <div className="text-sm text-muted-foreground capitalize">
            {fmtDateLong(currentTime)}
          </div>
        </div>
      </div>
    </header>
  );
}
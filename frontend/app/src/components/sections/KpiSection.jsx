import {
    Activity,
    AlertTriangle,
    Clock,
    FileText,
    Gauge,
    Hourglass,
  } from "lucide-react";
  
  import { Kpi } from "../dashboard/Kpi";
  import { DashboardRow } from "../layouts/DashboardLayout";
  import { fmtMin } from "@/lib/format";
  
  export function KpiSection({ kpis }) {
    const k = kpis;
  
    return (
      <DashboardRow cols={6} height={120}>
        <Kpi
          label="Total Exames"
          value={k?.total_exames ?? "—"}
          icon={<FileText className="h-7 w-7" />}
          tone="info"
          description="últimos 2 dias"
        />
  
        <Kpi
          label="Coletados"
          value={k?.exames_pendentes ?? "—"}
          icon={<Hourglass className="h-7 w-7" />}
          tone="success"
          description="últimos 2 dias"
        />
  
        <Kpi
          label="TAT médio"
          value={k ? fmtMin(k.tat_medio_min) : "—"}
          icon={<Clock className="h-7 w-7" />}
          tone={k && k.tat_medio_min > 60 ? "warning" : "success"}
        />
  
        <Kpi
          label="SLA"
          value={k ? `${k.sla_pct}%` : "—"}
          icon={<Gauge className="h-7 w-7" />}
          tone={k && k.sla_pct < 85 ? "danger" : "success"}
        />
  
        <Kpi
          label="Críticos"
          value={k?.criticos_abertos ?? "—"}
          icon={<AlertTriangle className="h-7 w-7" />}
          tone={k && k.criticos_abertos > 5 ? "danger" : "warning"}
        />
  
        <Kpi
          label="Em atraso"
          value={k?.laudos_atrasados ?? "—"}
          icon={<Activity className="h-7 w-7" />}
          tone={k && k.laudos_atrasados > 15 ? "danger" : "warning"}
        />
      </DashboardRow>
    );
  }
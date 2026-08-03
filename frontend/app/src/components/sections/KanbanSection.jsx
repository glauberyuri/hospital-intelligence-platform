/** Kanban de atendimentos: Aguardando / Em Atendimento / Finalizados. */
import { KanbanColumn } from "../dashboard/KanbanColumn";
import { DashboardRow } from "../layouts/DashboardLayout";

export function KanbanSection({ atendimentos }) {
  const at = atendimentos;
  return (
    <DashboardRow cols={2} height={180}>
      <KanbanColumn
        title="Pronto Socorro Adulto/Trauma"
        tone="info"
        count={at?.aguardando?.length ?? 0}
        items={(at?.aguardando ?? []).map((p) => ({
          paciente: p.paciente,
          codigo: p.codigo,
          convenio: p.convenio,
          tempo: p.espera_min,
          sub: p.local,
        }))}
      />
      <KanbanColumn
        title="Pronto Socorro Materno/Infantil"
        tone="warning"
        count={at?.em_atendimento?.length ?? 0}
        items={(at?.em_atendimento ?? []).map((p) => ({
          paciente: p.paciente,
          codigo: p.codigo,
          convenio: p.convenio,
          tempo: p.tempo_min,
          sub: p.atendente,
        }))}
      />
    </DashboardRow>
  );
}

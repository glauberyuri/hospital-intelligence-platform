/** Kanban de atendimentos: Aguardando / Em Atendimento / Finalizados. */
import { KanbanColumn } from "../dashboard/KanbanColumn";
import { DashboardRow } from "../layouts/DashboardLayout";

export function KanbanSection({ atendimentos }) {
  const at = atendimentos;
  return (
    <DashboardRow cols={3} height={240}>
      <KanbanColumn
        title="Aguardando"
        tone="warning"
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
        title="Em Atendimento"
        tone="success"
        count={at?.em_atendimento?.length ?? 0}
        items={(at?.em_atendimento ?? []).map((p) => ({
          paciente: p.paciente,
          codigo: p.codigo,
          convenio: p.convenio,
          tempo: p.tempo_min,
          sub: p.atendente,
        }))}
      />
      <KanbanColumn
        title="Finalizados"
        tone="info"
        count={at?.finalizados?.length ?? 0}
        items={(at?.finalizados ?? []).map((p) => ({
          paciente: p.paciente,
          codigo: p.codigo,
          convenio: p.convenio,
          tempo: p.duracao_min,
          sub: p.atendente,
        }))}
      />
    </DashboardRow>
  );
}

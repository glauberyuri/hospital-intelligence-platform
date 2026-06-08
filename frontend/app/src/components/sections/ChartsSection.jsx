import { Panel } from "../dashboard/Panel";
import { CriticosPanel } from "../dashboard/CriticosPanel";
import { EvolucaoChart } from "../dashboard/charts/EvolucaoChart";
import { DashboardRow } from "@/components/layouts/DashboardLayout";
import { TatBar } from "../dashboard/charts/TatBar";
import { GargalosBar } from "../dashboard/charts/GargalosBar";
import { SlaPie } from "../dashboard/charts/SlaPie";

export function ChartsSection({ data }) {
  return (
    <>
      <DashboardRow cols={3} height={305}>
        <Panel title="TAT médio por prioridade (min)">
          <TatBar data={data?.sla_prioridade ?? []} />
        </Panel>

        <Panel title="Gargalos por setor (pendentes)">
          <GargalosBar data={data?.top_setores ?? []} />
        </Panel>

        <Panel title="Distribuição por SLA">
          <SlaPie data={data?.sla_resumo ?? []} />
        </Panel>
      </DashboardRow>

      <DashboardRow cols={3} height={265}>
        <Panel title="Evolução diária — Exames vs Pedidos" className="col-span-2">
          <EvolucaoChart data={data?.evolucao ?? []} />
        </Panel>

        <Panel title="Top 3 críticos em aberto">
          <CriticosPanel criticos={data?.criticos ?? []} />
        </Panel>
      </DashboardRow>
    </>
  );
}
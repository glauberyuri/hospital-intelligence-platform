import { DashboardLayout } from "../../components/layouts/DashboardLayout";
import { Header } from "../dashboard/Header";
import { KpiSection } from "../sections/KpiSection";
import { ChartsSection } from "../sections/ChartsSection";
import { KanbanSection } from "../sections/KanbanSection";
import {NotificationBanner} from "../dashboard/NotificationBanner";

export function DashboardStage({ data, online, now, lastUpdate }) {
  return (
    <DashboardLayout>
      <Header now={now} online={online} lastUpdate={lastUpdate} />
      <NotificationBanner notificacoes={data?.notificacoes ?? []} />
      <KpiSection kpis={data?.kpis} />
      <ChartsSection data={data} />
      <KanbanSection atendimentos={data?.atendimentos} />
    </DashboardLayout>
  );
}
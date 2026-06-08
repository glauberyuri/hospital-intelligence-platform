import { useEffect, useState } from "react";
import api from "./services/api";
import { DashboardStage } from "./components/dashboard/DashboardStage";

export default function App() {
  const [data, setData] = useState(null);
  const [online, setOnline] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(null);
  const [now, setNow] = useState(new Date());

  async function loadDashboard() {
    try {
      const response = await api.get("/dashboards/lab_exams/");

      setData(response.data);
      setOnline(true);
      setLastUpdate(new Date());
    } catch (error) {
      console.error("Erro ao buscar dashboard:", error);
      setOnline(false);
    }
  }

  useEffect(() => {
    loadDashboard();

    const refreshTimer = setInterval(loadDashboard, 30000);
    const clockTimer = setInterval(() => setNow(new Date()), 1000);

    return () => {
      clearInterval(refreshTimer);
      clearInterval(clockTimer);
    };
  }, []);

  // FULLSCREEN
  useEffect(() => {
    const enterFullscreen = async () => {
      try {
        const el = document.documentElement;

        if (el.requestFullscreen) {
          await el.requestFullscreen();
        } else if (el.webkitRequestFullscreen) {
          await el.webkitRequestFullscreen();
        } else if (el.msRequestFullscreen) {
          await el.msRequestFullscreen();
        }
      } catch (err) {
        console.log("Fullscreen bloqueado:", err);
      }
    };

    // tenta automatico
    enterFullscreen();

    // TVs Android geralmente exigem interação
    document.addEventListener("click", enterFullscreen);

    return () => {
      document.removeEventListener("click", enterFullscreen);
    };
  }, []);

  if (!data) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-background text-foreground">
        <div className="text-4xl font-bold">
          Carregando dashboard...
        </div>
      </div>
    );
  }

  return (
    <DashboardStage
      data={data}
      online={online}
      now={now}
      lastUpdate={lastUpdate}
    />
  );
}
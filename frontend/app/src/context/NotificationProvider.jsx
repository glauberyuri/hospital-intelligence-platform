import { createContext, useContext, useEffect, useRef, useState } from "react";
import FullscreenAlert from "../components/dashboard/FullscreenAlert";
import api from "@/services/api";

const NotificationContext = createContext();

export function NotificationProvider({ children }) {

  const socket = useRef(null);

  const [queue, setQueue] = useState([]);
  const [current, setCurrent] = useState(null);

  useEffect(() => {

    function connect() {

      socket.current = new WebSocket(
        "ws://192.168.49.3:8000/ws/laboratorio/"
      );

      socket.current.onopen = () => {
        console.log("✅ WebSocket conectado.");
      };

      socket.current.onmessage = (event) => {

        const data = JSON.parse(event.data);

        if (data.tipo === "conexao") return;

        console.log("📢 Nova notificação:", data);

        setQueue((old) => {

          // Evita repetir a que está sendo exibida
          if (current && current.id === data.id) {
            return old;
          }

          // Evita repetir na fila
          if (old.some(item => item.id === data.id)) {
            return old;
          }

          return [...old, data];

        });

      };

      socket.current.onerror = (err) => {
        console.error("Erro WebSocket:", err);
      };

      socket.current.onclose = () => {

        console.log("WebSocket desconectado.");

        setTimeout(() => {

          console.log("Reconectando...");

          connect();

        }, 3000);

      };

    }

    connect();

    return () => socket.current?.close();

  }, [current]);

  useEffect(() => {

    if (current) return;

    if (queue.length === 0) return;

    setCurrent(queue[0]);

    setQueue(old => old.slice(1));

  }, [queue, current]);

  async function finalizarNotificacao() {

    try {

      if (current) {

        await api.post("/dashboards/notificacoes/finalizar/", {
          id: current.id
        });

      }

    } catch (e) {

      console.error("Erro ao finalizar:", e);

    }

    setCurrent(null);

  }

  return (

    <NotificationContext.Provider
      value={{
        queue,
        current,
      }}
    >

      {children}

      <FullscreenAlert
        notification={current}
        queueLength={queue.length + (current ? 1 : 0)}
        onDone={finalizarNotificacao}
      />

    </NotificationContext.Provider>

  );

}

export function useNotifications() {
  return useContext(NotificationContext);
}
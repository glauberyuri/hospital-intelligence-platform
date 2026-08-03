import { useEffect, useRef, useState } from "react";
import { Bell, Siren } from "lucide-react";
import { playBeep } from "../../utils/beep";
import { speakNotification } from "../../utils/speak";

const DURATION = 15;

export default function FullscreenAlert({
  notification,
  queueLength = 1,
  onDone,
}) {

  const [seconds, setSeconds] = useState(DURATION);

  const timerRef = useRef(null);
  const finishRef = useRef(null);
  const voiceRef = useRef(null);

  useEffect(() => {

    if (!notification) return;

    setSeconds(DURATION);

    playBeep();

    voiceRef.current = setTimeout(() => {
      speakNotification(notification);
    }, 1200);

    timerRef.current = setInterval(() => {

      setSeconds((prev) => {

        if (prev <= 1) {
          clearInterval(timerRef.current);
          return 0;
        }

        return prev - 1;

      });

    }, 1000);

    finishRef.current = setTimeout(() => {

      clearInterval(timerRef.current);

      onDone?.();

    }, DURATION * 1000);

    return () => {

      clearInterval(timerRef.current);

      clearTimeout(finishRef.current);

      clearTimeout(voiceRef.current);

    };

  }, [notification, onDone]);

  if (!notification) return null;

  const progress = (seconds / DURATION) * 100;

  return (
    <div className="fixed inset-0 z-[9999] bg-black/95 flex items-center justify-center">

      <div className="absolute inset-0 animate-pulse bg-red-600/20" />

      <div className="relative w-[92%] h-[88%] rounded-3xl bg-red-600 text-white shadow-2xl flex flex-col">

        {/* Header */}

        <div className="flex justify-between items-center px-12 py-8 border-b border-white/20">

          <div className="flex items-center gap-6">

            <Siren className="w-24 h-24 animate-pulse" />

            <div>

              <h1 className="text-7xl font-black uppercase">
                NOVO PEDIDO
              </h1>

              <p className="text-2xl opacity-80">
                Laboratório Inteligente
              </p>

            </div>

          </div>

          <div className="text-right">

            <div className="text-7xl font-black">
              {seconds}s
            </div>

            <div className="text-2xl">
              Restantes
            </div>

          </div>

        </div>

        {/* Corpo */}

        <div className="flex-1 flex flex-col justify-center items-center">

          <span className="text-3xl uppercase opacity-80">
            Paciente
          </span>

          <h1 className="text-[7rem] font-black text-center leading-none px-16">
            {notification.paciente}
          </h1>

          <div className="grid grid-cols-3 gap-24 mt-16">

            <Info
              titulo="SETOR"
              valor={notification.setor}
            />

            <Info
              titulo="MÉDICO"
              valor={notification.medico}
            />

            <Info
              titulo="HORÁRIO"
              valor={notification.dt_pedido || notification.horario}
            />

          </div>

        </div>

        {/* Footer */}

        <div className="px-12 pb-10">

          <div className="flex justify-between mb-3 text-2xl">

            <span>
              {queueLength > 1
                ? `Fila de Notificações (${queueLength})`
                : "Notificação"}
            </span>

            <span>
              {queueLength} pendente(s)
            </span>

          </div>

          <div className="h-5 rounded-full bg-white/20 overflow-hidden">

            <div
              className="h-full bg-white transition-all duration-1000 ease-linear"
              style={{
                width: `${progress}%`,
              }}
            />

          </div>

        </div>

      </div>

      <Bell className="absolute top-10 right-10 w-16 h-16 text-white animate-bounce" />

    </div>
  );
}

function Info({ titulo, valor }) {
  return (
    <div className="text-center">

      <div className="text-3xl font-bold opacity-80 mb-3">
        {titulo}
      </div>

      <div className="text-5xl font-black">
        {valor || "—"}
      </div>

    </div>
  );
}
import logging
import time

from django.db import connection, transaction

from dashboards.websocket_service import enviar_notificacao

logger = logging.getLogger(__name__)


class NotificationService:

    INTERVALO = 30  # segundos

    def run(self):
        logger.info("Notification Worker iniciado.")

        while True:
            try:
                processadas = self.processar_pendentes()

                if processadas == 0:
                    time.sleep(self.INTERVALO)

            except Exception:
                logger.exception("Erro no Notification Worker.")
                time.sleep(2)

    def processar_pendentes(self):

        processadas = 0

        with transaction.atomic():

            with connection.cursor() as cursor:

                cursor.execute("""
                    SELECT
                        ID,
                        CD_PED_LAB,
                        CD_ATENDIMENTO,
                        PACIENTE,
                        MEDICO,
                        SETOR,
                        TO_CHAR(DT_PEDIDO, 'DD/MM/YYYY HH24:MI:SS') AS DT_PEDIDO
                    FROM LAB_NOTIFICACOES
                    WHERE STATUS = 'PENDENTE'
                    ORDER BY ID
                    FOR UPDATE SKIP LOCKED
                """)

                colunas = [col[0].lower() for col in cursor.description]

                rows = cursor.fetchall()

                for row in rows:

                    dados = dict(zip(colunas, row))

                    print("Notificação encontrada:", dados)

                    enviar_notificacao(dados)

                    cursor.execute("""
                        UPDATE LAB_NOTIFICACOES
                           SET STATUS = :status
                         WHERE ID = :id
                    """, {
                        "status": "EM_EXIBICAO",
                        "id": dados["id"],
                    })

                    processadas += 1

        if processadas > 0:
            logger.info("%d notificações processadas.", processadas)

        return processadas
